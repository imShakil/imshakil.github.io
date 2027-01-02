---
title: "Kubernetes Networking: Pod-to-Pod and Services"
seoTitle: "Kubernetes Networking Explained: Pod-to-Pod and Services"
description: "How Kubernetes networking works: how pods reach each other across nodes, what veth pairs and CNI plugins do, and how Services route traffic with iptables."
pubDate: 2026-03-05
updatedDate: 2027-01-02
author: "Mobarak Hosen"
category: "Kubernetes & Containers"
tags: ["Kubernetes", "Networking", "CNI", "iptables", "Linux"]
featured: true
accessLevel: "public"
bookSlug: "practical-kubernetes-engineer"
chapterNumber: 3
readingTime: "4 min read"
---

A DNS lookup fails, a connection times out now and then, or packets disappear without an error. Problems like these are hard to fix in Kubernetes until you know which path a packet takes.

This chapter follows that path: inside one node, between two nodes, and through a Service.

## The Rules

Kubernetes leaves the networking to a plugin, called a CNI plugin. Whichever one you use, it has to follow these rules:

1. Every pod has its own IP address.
2. Pods can reach each other without network address translation (NAT).
3. Nodes can reach all pods without NAT, and pods can reach all nodes.
4. A pod sees the same IP address for itself that other pods see.

So you never have to map ports between containers on different nodes. A pod behaves like a machine on a private network.

## 1. How a Pod Gets Its Network

Each pod gets its own Linux **network namespace**, with its own interfaces, routes and firewall rules.

The CNI plugin connects it to the node with a **veth pair**. Think of it as a cable with two ends:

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

One end is `eth0` inside the pod. The other end is on the node, attached to a bridge or handled by eBPF, depending on the plugin.

## 2. Two Pods on the Same Node

With a bridge, a packet from pod A to pod B goes like this:

1. It leaves pod A through `eth0` and comes out at the other end of the veth pair, on the node.
2. The bridge passes it to pod B's veth.
3. Pod B receives it on `eth0`. The source address is still pod A's.

## 3. Two Pods on Different Nodes

Now the packet has to cross the network between the nodes. There are two common ways to do that.

### Overlay networks (VXLAN, Geneve)

The node wraps the packet in a UDP packet addressed to the other node, which unwraps it. Flannel does this by default, and Calico and Cilium can too.

This works on almost any network. The cost is a little CPU and a smaller MTU. VXLAN takes 50 bytes from each packet, and a wrong MTU is worth checking when small requests work but large ones hang.

### Direct routing (BGP or cloud routes)

The network itself knows which node has which pods, so nothing is wrapped. Calico with BGP, the AWS VPC CNI and alias IPs on Google Cloud work this way.

There is no overhead, but your network or cloud provider has to support it.

## 4. Services and ClusterIP

Pods come and go, and their addresses change. A `ClusterIP` Service gives a group of pods one address that stays the same.

That address isn't assigned to any network interface. It exists only as rules on each node, which is why a ping to a ClusterIP often gets no answer even when the Service works. Test the Service's port instead.

### With iptables

`kube-proxy` writes NAT rules on every node. When a packet is addressed to the Service, a rule picks one of its pods at random and changes the destination to that pod's IP address. This is called destination NAT (DNAT).

You can see the rules on a node:

```bash
iptables -t nat -L KUBE-SERVICES -n -v
```

### With IPVS or eBPF

The kernel checks `iptables` rules one after another, so a cluster with thousands of Services can slow down. IPVS and eBPF use hash tables, so the lookup takes about the same time however many Services you have. Cilium uses eBPF and can replace `kube-proxy`.

## When Something Breaks

Follow the same path as the packet:

1. Can the pod reach another pod on the same node, by IP address?
2. Can it reach a pod on a different node?
3. Can it reach the Service's ClusterIP, on the Service's port?
4. Can it reach the Service by name?

The first one that fails tells you where to look: the pod's own network, the network between nodes, the Service rules, or DNS.
