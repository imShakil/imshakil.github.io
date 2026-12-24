---
title: "Demystifying Kubernetes Networking: Pod-to-Pod and Services"
seoTitle: "Kubernetes Networking Explained: Pod-to-Pod and Services"
description: "How Kubernetes networking works: how pods reach each other across nodes, what veth pairs and CNI plugins do, and how Services route traffic with iptables."
pubDate: 2026-03-05
author: "Mobarak Hosen"
category: "Kubernetes & Containers"
tags: ["Kubernetes", "Networking", "CNI", "iptables", "Linux"]
featured: true
accessLevel: "public"
bookSlug: "practical-kubernetes-engineer"
chapterNumber: 3
readingTime: "10 min read"
---

Networking is often considered the most intimidating part of Kubernetes. When things break—DNS lookup failures, intermittent connection timeouts, or silent packet drops—a shallow understanding makes troubleshooting nearly impossible.

In this chapter, we unpack the fundamental rules of Kubernetes networking from the Linux kernel level up to Services and Ingress.

## The Core Invariants of Kubernetes Networking

Kubernetes imposes four fundamental networking requirements on any Container Network Interface (CNI) implementation:

1. **Every Pod has a unique IP address within the cluster.**
2. **All Pods can communicate with all other Pods without Network Address Translation (NAT).**
3. **All Nodes can communicate with all Pods (and vice-versa) without NAT.**
4. **The IP that a Pod sees itself as is the same IP that that other Pods see it as.**

These requirements eliminate the need for port mapping between containers on different hosts and treat Pods like first-class citizens on a private network.

---

## 1. Under the Hood: Linux Network Namespaces & veth Pairs

When a Pod is scheduled on a worker node, the container runtime creates a Linux **network namespace** (`netns`). A network namespace provides an isolated copy of the network stack, complete with its own routing table, firewall rules, and network devices.

To connect this isolated namespace to the host's root network namespace, the CNI creates a **veth pair** (virtual Ethernet pair):

```
+------------------------------------+
| Pod Network Namespace              |
| eth0: 10.244.1.15                  |
+------------------+-----------------+
                   | (veth pair)
+------------------+-----------------+
| Host Root Network Namespace        |
| vethabc123 ──▶ cbr0 (bridge) / CNI |
+------------------------------------+
```

One end of the pair (`eth0`) sits inside the Pod's namespace, while the peer end (`veth*`) lives in the host root namespace connected to a virtual bridge or eBPF datapath.

---

## 2. Pod-to-Pod Communication on the Same Node

When `Pod A` sends a packet to `Pod B` on the same worker node:

1. `Pod A` determines that the destination IP belongs to the local cluster subnet.
2. The packet leaves through `eth0` inside the Pod namespace and instantly arrives at the peer `veth` interface in the host namespace.
3. The host bridge forwards the Ethernet frame directly to the `veth` endpoint connected to `Pod B`.
4. `Pod B` receives the packet on its `eth0` interface with the original source IP of `Pod A` completely intact.

---

## 3. Pod-to-Pod Across Different Nodes (Overlay vs. Direct Routing)

When the destination Pod is located on a different physical or virtual node, the packet must traverse the underlying underlay network. There are two primary mechanisms:

### A. Overlay Networks (VXLAN / Geneve)
Used by CNIs like Flannel or Calico (default mode). The original packet is encapsulated inside an outer UDP packet by the host kernel.
- **Advantage**: Works on virtually any network topology, cloud VPC, or cross-datacenter connection.
- **Tradeoff**: Slight encapsulation CPU overhead and reduced MTU (typically 50 bytes smaller).

### B. Direct Routing (BGP / Cloud VPC Native)
Used by Calico (BGP mode), Cilium, or AWS-VPC CNI / GCP alias IPs.
- **Advantage**: Zero encapsulation overhead; packets travel natively with standard MTU.
- **Tradeoff**: Requires network hardware or cloud provider support for route propagation.

---

## 4. Kubernetes Services and ClusterIP Mechanics

A `ClusterIP` Service provides a stable, virtual IP that load balances traffic across ephemeral Pod endpoints.

Surprisingly, **a ClusterIP does not exist on any physical or virtual network interface in the cluster**. You cannot ping a ClusterIP because no interface responds to ICMP echo requests for it.

Instead, when a process sends TCP traffic to a Service IP (e.g., `10.96.0.10:80`), `kube-proxy` leverages kernel packet manipulation:

### iptables Mode
`kube-proxy` configures Linux `iptables` NAT tables. When a packet enters the node, the `PREROUTING` chain matches the destination ClusterIP and randomly substitutes the destination IP with one of the active Pod IPs (`DNAT` - Destination NAT).

```bash
# Inspecting active Service NAT rules
iptables -t nat -L KUBE-SERVICES -n -v
```

### IPVS and eBPF (Cilium)
Modern high-scale clusters replace `iptables` (which has O(n) rule evaluation latency) with IPVS (O(1) hash tables) or eBPF programs attached directly to network sockets (`tc` / `xdp`), providing microsecond connection handling even with tens of thousands of services.

---

## Key Takeaway

Kubernetes networking becomes predictable once you recognize that every layer simply builds upon standard Linux kernel primitives: namespaces, virtual interfaces, routing tables, and packet filter translation chains.

