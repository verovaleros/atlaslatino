---
title: "RBAC Atlas: Mapping Real-World Kubernetes Permissions and Exposing Risky Projects"
date: "2026-12-09"
people:
  - mx-lenin-alevski
event: blackhat-europe-2026
field: offensive-security
type: arsenal
links:
  - label: View official session (December 9)
    url: https://blackhat.com/europe/arsenal/schedule/#rbac-atlas-mapping-real-world-kubernetes-permissions-and-exposing-risky-projects-56866
  - label: View official session (December 10)
    url: https://blackhat.com/europe/arsenal/schedule/#rbac-atlas-mapping-real-world-kubernetes-permissions-and-exposing-risky-projects-59539
---
RBAC Atlas is a curated database of identities and the Role Based Access Control (RBAC) policies associated with them across popular Kubernetes open-source projects. Each entry includes security annotations that highlight granted permissions, potential risks, and possible abuse scenarios, under the hood it uses rbac-scope, a tool for analyzing RBAC policies used by Kubernetes Operators, helping identify permissions, potential risks, and abuse scenarios.

Why is RBAC important? RBAC is the final layer of defense in Kubernetes security. If workloads are compromised and an identity is stolen, a misconfigured or overly permissive RBAC policy (common with Operators) can enable attackers to move laterally within your cluster, potentially leading to a complete Kubernetes cluster takeover.
