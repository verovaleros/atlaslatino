---
title: "Practical AWS Antiforensics"
date: "2026-06-19"
people:
  - ar-santiago-abastante
event: first-2026
field: incident-response
type: talk
links:
  - label: View official schedule
    url: https://www.first.org/conference/2026/program
---
What’s more frightening than a 0‑day? A series of false negatives combined with a false sense of security in an unprepared Security Operations Team. Today, most AWS detection and response strategies rely on CloudTrail and GuardDuty, with logs shipped to a SIEM — the heart of security monitoring. But few teams account for the complexity of this supply chain: multiple moving parts, permissions, policies, and inevitable delays. These blind spots create opportunities for attackers to quietly dismantle detection controls.

In this demo‑driven talk, I’ll explore the concept of Cloud Antiforensics. Using a real scenario with AWS API calls shipped to Datadog and a decoupled GuardDuty instance reporting to Discord, I’ll show how an attacker can disrupt log collection and evade detection within the delay window. The goal is not just to demonstrate attacks, but to raise awareness: centralizing everything in a SIEM is not enough. We must design anti‑antiforensics mechanisms that operate independently, ensuring resilience even when attackers target the detection pipeline itself.
