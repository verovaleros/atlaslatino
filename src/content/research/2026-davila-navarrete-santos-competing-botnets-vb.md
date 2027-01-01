---
title: "The invisible warzone: competing botnets fighting over your smart TV"
date: "2026-10-14"
people:
  - mx-asher-davila
  - pr-doel-santos
externalPeople:
  - name: Chris Navarrete
    affiliation: Palo Alto Networks
event: virus-bulletin-2026
field: malware-reversing
type: talk
links:
  - label: View official session
    url: https://virusbulletin.com/conference/vb2026/abstracts/invisible-warzone-competing-botnets-fighting-over-your-smart-tv/
  - label: View official schedule
    url: https://virusbulletin.com/conference/vb2026/programme/
---
Smart TVs and set-top boxes have emerged as contested ground for botnet operators. Over recent months, we have tracked an ongoing conflict involving multiple botnet operations, each competing to compromise a similar pool of Android TV and set-top box (STB) devices through a shared vector, exposed Android Debug Bridge (ADB) ports.

The investigation began with recovered source code of the complete framework for TuxBot, a previously undocumented modular IoT botnet framework that compiles for 17 architectures. Its source code contains direct evidence of LLM-assisted development, such as raw chain-of-thought reasoning left in comments, a hallucinated Argon2id cryptographic implementation, and bugs that trace to LLM-generated code.

Following TuxBot's infrastructure to the AISURU/Kimwolf operation revealed how the ecosystem responded to takedown pressure. Kimwolf v7, a major update linked to DDoS attacks, introduces HTTP/2 floods that construct full browser fingerprints, a Tor hidden service as a backup C2, and five Ethereum RPC endpoints for decentralized C2 resolution via ENS. Each upgrade was a direct response to the previous takedown.

Monitoring Kimwolf's target devices led us to Lorikazz, a previously unreported Android botnet we discovered and named from our own telemetry. Lorikazz targets the same devices through the same vector, but instead of DDoS it turns compromised set-top boxes into residential proxies. It reuses Kimwolf's C2 architecture, though we cannot determine whether this is the same operator diversifying revenue or a separate group that obtained the codebase.

These botnets, among others, are actively competing with each other, their dropper scripts include explicit uninstall routines that target rival packages. Several samples were observed exclusively in our telemetry and were not present on VirusTotal at the time of analysis. This presentation will detail the technical capabilities of each operation, examine how the competition plays out on actual devices, and trace the evolution from basic ADB scanning to blockchain-based command and control (C2) and onion routing.
