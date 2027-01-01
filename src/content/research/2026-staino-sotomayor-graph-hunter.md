---
title: "Graph Hunter: Chasing Attack Chains"
date: "2026-12-10"
people:
  - ar-diego-staino
  - ar-lucas-sotomayor
event: blackhat-europe-2026
field: incident-response
type: arsenal
links:
  - label: View official session
    url: https://blackhat.com/europe/arsenal/schedule/#graph-hunter-chasing-attack-chains-56415
---
Reconstructing an attack chain in a SIEM is death by a thousand pivots. An analyst finds a suspicious login, copies the username into a new query to find the process it spawned, copies the PID to find its network connections, and repeats one manual query per hop, 8–20 minutes for a 4-step chain, holding the whole causal graph in their head the entire time. SIEMs store telemetry as rows; attackers operate as chains. Graph Hunter closes that gap.

Graph Hunter is an open-source (GPLv3) desktop threat-hunting engine that ingests heterogeneous security telemetry across endpoint, network, and cloud, Sysmon/EVTX, Microsoft Sentinel, PCAP, Zeek, Suricata, NetFlow, generic JSON, CSV, FortiGate/FortiAnalyzer, IIS, Azure/AWS identity logs, and materializes it as a single temporal knowledge graph of typed entities (User, Host, Process, IP, File, Domain, …) and typed, timestamped relations (Auth, Execute, Spawn, Connect, DNS, Write, …). Instead of writing field queries, the analyst states a hypothesis as a typed chain e.g. `User -[Auth]-> Host -[Execute]-> Process -[Connect]-> IP` and the engine returns every temporally valid path that matches, in sub-millisecond time, enforcing causal ordering (a process can't call home before it runs). A built-in ATT&CK catalog ships ready-made hypotheses; an endogenous anomaly scorer (entity/edge rarity, neighborhood entropy, temporal novelty, and an optional ONNX GNN classifier) ranks the most suspicious paths first.

Attendees will watch a full lateral-movement / cloud-to-on-prem investigation go from raw logs to a highlighted attack path in seconds, including driving the hunt hands-free through the built-in MCP server, so an AI assistant runs the hypotheses over the live graph while the analyst stays in the loop.
