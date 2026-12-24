---
title: "Understanding Kubernetes Architecture and Control Plane Internals"
seoTitle: "Kubernetes Architecture: The Control Plane Explained"
description: "What each part of the Kubernetes control plane does: kube-apiserver, etcd, the scheduler and kubelet, and what happens when you run kubectl create."
pubDate: 2026-03-01
author: "Mobarak Hosen"
category: "Kubernetes & Containers"
tags: ["Kubernetes", "Architecture", "Control Plane", "etcd", "DevOps"]
featured: true
accessLevel: "public"
bookSlug: "practical-kubernetes-engineer"
chapterNumber: 1
readingTime: "8 min read"
---

When engineers first encounter Kubernetes, it is often viewed as a black box of YAML files and magical reconciliation. However, under the hood, Kubernetes is an elegant distributed system built on declarative state management and decoupled control loops.

In this chapter, we will dissect the control plane and worker node components to build a robust mental model of how the system functions during everyday operations and failure scenarios.

## 1. The Declarative Model and the Reconciliation Loop

At the core of Kubernetes is a single fundamental idea: **the control loop**.

<figure class="bg-mist rounded-[28px] p-5 my-7">
  <svg viewBox="0 0 380 240" role="img" aria-label="The control loop: observe the current state, compare it with the desired state, take corrective action, then observe again" class="w-full max-w-[460px] mx-auto text-[15px] font-semibold">
    <g fill="none" class="stroke-ink" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M152 50H222M213 42l10 8-10 8" />
      <path d="M302 90V194H272M281 186l-10 8 10 8" />
      <path d="M110 194H78V96M70 105l8-10 8 10" />
    </g>
    <rect x="6" y="12" width="144" height="76" rx="20" class="fill-white stroke-ink" stroke-width="2" />
    <rect x="230" y="12" width="144" height="76" rx="20" class="fill-mint stroke-ink" stroke-width="2" />
    <rect x="114" y="158" width="152" height="72" rx="20" class="fill-ember stroke-ink" stroke-width="2" />
    <g class="fill-ink" text-anchor="middle">
      <text x="78" y="46">Observe the<tspan x="78" dy="20">current state</tspan></text>
      <text x="302" y="46">Compare with<tspan x="302" dy="20">desired state</tspan></text>
      <text x="190" y="190">Take corrective<tspan x="190" dy="20">action</tspan></text>
    </g>
  </svg>
  <figcaption class="mt-2 text-center text-[15px] text-ink-soft">The loop never stops: every action leads back to another look.</figcaption>
</figure>

A controller continuously asks:
1. What is the desired state described in `etcd`?
2. What is the actual state of the cluster right now?
3. What changes are necessary to make reality match the declared desire?

This loop runs thousands of times across various subsystem controllers (Node Controller, ReplicaSet Controller, EndpointSlice Controller).

---

## 2. Control Plane Anatomy

The control plane makes global decisions about the cluster (e.g., scheduling workloads) and detects and responds to cluster events.

### 2.1 kube-apiserver: The Central Nervous System

The `kube-apiserver` is the only component in the entire cluster that communicates directly with `etcd`. All other components—the scheduler, controller manager, and worker node kubelets—must interact through the API server via structured REST calls.

When an API request arrives, it undergoes three sequential phases:

1. **Authentication**: Identifies the caller (via x509 client certificates, bearer tokens, or OIDC identity providers).
2. **Authorization**: Checks whether the authenticated caller has permission (RBAC `ClusterRole` / `RoleBindings`).
3. **Admission Control**: Mutates or validates the payload before persistence (e.g., injecting sidecars, enforcing resource quotas, or validating Pod Security Standards).

### 2.2 etcd: Distributed Consensus

`etcd` is a strongly consistent, distributed key-value store implementing the Raft consensus algorithm. It holds the complete cluster state.

> **Operational Insight**: Because `etcd` requires a quorum (more than half the nodes) for write operations, always deploy odd numbers of control plane nodes (3 or 5). Write latency in `etcd` directly impacts the responsiveness of the entire cluster.

### 2.3 kube-scheduler: Workload Placement

The scheduler watches for newly created Pods that have no assigned node (`spec.nodeName` is empty). For every unassigned Pod, the scheduler evaluates two phases:

- **Filtering (Predicates)**: Discards nodes that cannot satisfy Pod constraints (e.g., insufficient CPU/RAM, taints/tolerations, node selector mismatch).
- **Scoring (Priorities)**: Ranks surviving candidate nodes based on configured scoring plugins (e.g., spreading pods across availability zones).

---

## 3. Worker Node Architecture

Worker nodes host the actual containers that comprise your application workloads.

### 3.1 kubelet: The Node Supervisor

The `kubelet` is an agent that runs on each node in the cluster. It receives Pod specifications (`PodSpecs`) through the API server and ensures that the containers described in those PodSpecs are running and healthy.

The kubelet does not run containers directly; instead, it delegates container execution to the Container Runtime Interface (CRI) such as `containerd` or `CRI-O`.

### 3.2 kube-proxy: Service Routing

`kube-proxy` maintains network rules on nodes. These rules allow network communication to Pods from inside or outside of the cluster by programming the Linux kernel's packet filtering subsystems (`iptables`, `IPVS`, or eBPF via modern CNIs like Cilium).

---

## 4. Lifecycle of a `kubectl run` Command

To see all these pieces work in concert, let's trace what happens when you run:

```bash
kubectl create deployment web --image=nginx:alpine --replicas=3
```

1. **kubectl** issues an HTTP POST to `kube-apiserver`.
2. **kube-apiserver** authenticates the user, validates RBAC, applies admission plugins, and writes the `Deployment` record to `etcd`.
3. The **Deployment Controller** detects the new deployment and creates a `ReplicaSet`.
4. The **ReplicaSet Controller** notices the desired replica count (3) and creates 3 unbound Pod objects.
5. The **kube-scheduler** notices the 3 unscheduled Pods, runs filtering and scoring algorithms, and assigns each Pod to an appropriate node by patching `spec.nodeName`.
6. The **kubelet** on each targeted node detects assigned Pods via its watch connection to `kube-apiserver`.
7. The **kubelet** calls the container runtime (CRI) to pull the image and create the containers, and invokes the CNI plugin to configure networking and allocate an IP.
8. The **kubelet** reports the Pod status back to `kube-apiserver`.

Understanding this pipeline is what separates engineers who blindly copy YAML from engineers who can reliably diagnose production outages.

