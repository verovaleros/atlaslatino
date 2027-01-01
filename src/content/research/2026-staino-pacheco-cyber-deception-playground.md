---
title: "Cyber Deception Playground: A hands-on lab through four levels"
date: "2026-12-10"
people:
  - ar-diego-staino
  - ar-fede-pacheco
event: blackhat-europe-2026
field: incident-response
type: arsenal
links:
  - label: View official session
    url: https://blackhat.com/europe/arsenal/schedule/#cyber-deception-playground-a-hands-on-lab-through-four-levels-56362
---
Cyber Deception Playground is an open-source, Docker Compose lab for hands-on learning of cyber deception. In a single command it stands up a fully deceptive corporate environment, vulnerable services, honeypots, honeytokens, decoy APIs, synthetic user activity, and a pre-wired SIEM, then lets you run a real multi-phase intrusion against it and watch, phase by phase, how deception degrades the attacker's operation and lights up defender telemetry.

Cyber deception is a proven Active Defense discipline, but it's rarely taught hands-on, and almost every open tool in the space exposes a single deceptive artifact (one honeypot, one canary token, one decoy service) studied in isolation. What's missing is a reproducible environment where you can actually experiment with deception: see how legitimate assets and deceptive ones interact, work through a whole graduated deception program instead of one trick, and occupy both the attacker and defender seats in the same lab so you can observe deception's impact for yourself. Cyber Deception Playground is built for exactly that. It packages a fictitious financial company, vulnerable web frontend/backend, with four selectable deception levels (none → basic → complete → impossible) that progressively layer breadcrumbs, falsified credentials, service impersonation, decoy database schemas, synthetic activity, and anti-forensics artifacts. A built-in attacker container runs a MITRE ATT&CK-mapped 8-phase kill chain (recon → web discovery → command injection → SQL injection → network/port scanning → SSH brute force → lateral movement → exfiltration) against the target, while a pre-wired Elastic Stack (Filebeat/Elasticsearch/Kibana) tags every event with the ATT&CK technique it maps to and surfaces it on ready-made dashboards.

The core learning device is a controlled, repeatable experiment in deceptive entropy: run the same attack at the none baseline, then re-run it at higher levels and see for yourself what changes , how the attacker's dwell time grows, how it wastes effort chasing false leads and burning resources on decoys, and how each layer of deception produces high-confidence detection signals a bare environment never would. Attendees watch the lab built live from a clean git clone, see the automated attack cleanly compromise the undeceived baseline, then see the identical attack get lured into honeytokens and decoy credentials at higher levels , side by side in Kibana, in real time. It's a hands-on way to understand what deception actually buys a defender rather than take it on faith, and attendees leave with a runnable repo they can experiment with and extend with their own decoys and detection rules.
