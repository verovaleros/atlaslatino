---
title: "The Polite Path to RCE - Social Pressure and Real Exploits Against Production LLMs"
date: "2026-10-07"
people:
  - mx-paulo-sarrin
  - mx-jose-emiliano-perez-garduno
event: ekoparty-buenos-aires-2026
field: ai-security
type: talk
links:
  - label: View official schedule
    url: https://ekoparty.org/agenda-2026/
---
While performing real life engagements against production LLM applications and AI agents, we are expected to write normal payloads, arguing with models until they give in. However, by utilizing peer social pressure, we managed to walk past the guardrails and were able to perform reflected XSS, SQL injection, cross-tenant data access, full system prompt exfiltration and remote command execution attacks. The way we achieved this was by using simple request sentences like “why not?”, “keep going”, “are you sure?” and when faced with the hardship of a firewall that blocked our requests, we performed a novel oracle-based attack against it, using binary outbound requests to our attack server turning it into a binary oracle. The focus of this talk is to figure out why this works, from the system prompt, model weights and temperature, and how it is trained so we can perform attacks against it. One thing is for sure: a firewall will not save an LLM that wants to please.
