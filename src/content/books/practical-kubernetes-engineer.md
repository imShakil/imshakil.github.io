---
title: "The Practical Kubernetes Engineer"
description: "How to set up, connect, secure and fix a Kubernetes cluster, one chapter at a time."
author: "Mobarak Hosen"
pubDate: 2026-03-01
category: "Kubernetes & Containers"
tags: ["Kubernetes", "DevOps", "Containers", "Networking", "Security", "Production"]
difficulty: "Intermediate"
featured: true
status: "in-progress"
chapters:
  - number: 1
    title: "Understanding Kubernetes Architecture and Control Plane Internals"
    slug: "understanding-kubernetes-architecture"
    accessLevel: "public"
    description: "What kube-apiserver, etcd, the scheduler and the kubelet each do, and how they work together."
  - number: 2
    title: "Building Production-Grade Multi-Node Clusters with kubeadm"
    slug: "building-production-clusters-kubeadm"
    accessLevel: "public"
    description: "Setting up a cluster on Linux servers with kubeadm, containerd and Cilium."
  - number: 3
    title: "Kubernetes Networking: Pod-to-Pod and Services"
    slug: "demystifying-kubernetes-networking"
    accessLevel: "public"
    description: "How a packet gets from one pod to another, and what kube-proxy, iptables and eBPF do along the way."
  - number: 4
    title: "Stateful Workloads, CSI, and Persistent Volumes"
    accessLevel: "free"
    description: "Volumes, claims and snapshots, and how storage drivers fit in."
  - number: 5
    title: "RBAC, Service Accounts, and Pod Security Standards"
    accessLevel: "free"
    description: "Who can do what in the cluster, and what a pod is allowed to do on its node."
  - number: 6
    title: "Production Troubleshooting: Node Pressure, CrashLoopBackOff, and OOMKilled"
    accessLevel: "premium"
    description: "What to check, and in what order, when pods crash, get evicted or run out of memory."
---

## About This Book

This book is about running Kubernetes: what each part does, how it breaks and how to find out why. The official documentation covers every option. I cover the ones you need to run a cluster and fix it.

It's for people who know Linux and containers and are moving their apps to Kubernetes.

### What's Inside

1. **How it works:** The control plane, the nodes and the life of a pod.
2. **Setting it up:** Building a cluster with kubeadm.
3. **Networking:** How pods and Services reach each other.
4. **Keeping it running:** Storage, access control and troubleshooting.

Chapters 1 and 3 are ready to read. I'm still writing the rest.
