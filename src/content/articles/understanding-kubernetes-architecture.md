---
title: "Understanding Kubernetes Architecture and Control Plane Internals"
seoTitle: "Kubernetes Architecture: The Control Plane Explained"
description: "What each part of the Kubernetes control plane does: kube-apiserver, etcd, the scheduler and kubelet, and what happens when you run kubectl create."
pubDate: 2026-03-01
updatedDate: 2027-01-02
author: "Mobarak Hosen"
category: "Kubernetes & Containers"
tags: ["Kubernetes", "Architecture", "Control Plane", "etcd", "DevOps"]
featured: true
accessLevel: "public"
bookSlug: "practical-kubernetes-engineer"
chapterNumber: 1
readingTime: "4 min read"
---

You hand Kubernetes some YAML, and a little later your app is running. This chapter is about what happens in between: which parts do the work, what each one is responsible for, and where to look when something gets stuck.

## 1. The Control Loop

You tell Kubernetes what you want, and it keeps working until the cluster matches. It does that with a **control loop**.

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

A controller keeps asking three questions:
1. What did the user ask for?
2. What is running right now?
3. What has to change to make them match?

Kubernetes runs many of these loops at once. The Node, ReplicaSet and EndpointSlice controllers each have their own.

## 2. The Control Plane

The control plane makes the decisions for the whole cluster, such as where a pod should run.

### 2.1 kube-apiserver

Everything goes through `kube-apiserver`. It is the only component that talks to `etcd`. The scheduler, the controllers and the kubelet on every node all read and write through its API.

Each request passes three checks:

1. **Authentication:** Who is calling? This can be a client certificate, a bearer token or an OIDC login.
2. **Authorization:** Are they allowed to do this? Usually RBAC decides.
3. **Admission control:** Should the request be changed or refused? This is where sidecars are injected and where quotas and Pod Security Standards are enforced.

### 2.2 etcd

`etcd` is a key-value store that holds the state of the whole cluster. It runs on several nodes, which use the Raft algorithm to agree on every write.

> A write needs more than half of the `etcd` nodes, so run 3 or 5 of them. A fourth node doesn't let you lose any more nodes than three do. Slow disks under `etcd` slow down the whole cluster.

### 2.3 kube-scheduler

The scheduler looks for pods that have no node yet (`spec.nodeName` is empty). It picks one in two steps:

- **Filtering** removes nodes that can't run the pod, for example because they lack memory or have a taint the pod doesn't tolerate.
- **Scoring** ranks the nodes that are left, for example to spread pods across zones.

## 3. The Worker Nodes

Your containers run on the worker nodes.

### 3.1 kubelet

The `kubelet` runs on every node. It gets the list of pods for its node from the API server and keeps their containers running.

It doesn't start containers itself. It asks a container runtime such as `containerd` or `CRI-O`, through the Container Runtime Interface (CRI).

### 3.2 kube-proxy

`kube-proxy` makes Services work. It writes rules into the node's kernel, often with `iptables`, that send Service traffic to the right pods. Some network plugins, such as Cilium, can replace it with eBPF.

## 4. What Happens When You Create a Deployment

Here is what each part does when you run:

```bash
kubectl create deployment web --image=nginx:alpine --replicas=3
```

1. `kubectl` sends the request to `kube-apiserver`.
2. `kube-apiserver` runs its three checks and saves the Deployment in `etcd`.
3. The Deployment controller sees it and creates a ReplicaSet.
4. The ReplicaSet controller sees that 3 pods are wanted and creates them, with no node yet.
5. `kube-scheduler` picks a node for each pod.
6. The `kubelet` on each of those nodes sees that it has a new pod.
7. It has the container runtime pull the image and start the container, and a network plugin gives the pod an IP address.
8. It reports the pod's status back to `kube-apiserver`.

These steps also tell you where to look when a pod is stuck. If it's `Pending` and has no node, the problem is at step 5, so read the scheduler's events with `kubectl describe pod`. If it's in `ImagePullBackOff`, you got as far as step 7.
