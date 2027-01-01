---
title: "Trusted and Compromised: Inside Brazils 800M BRL Payment System Breach"
date: "2026-10-30"
people:
  - br-filipi-pires
event: blackhat-india-2026
field: incident-response
type: talk
links:
  - label: View official schedule
    url: https://www.blackhat-india.com/briefings-schedule?day=friday
---
Brazils real-time payment infrastructure, PIX, processes over 60 billion transactions per year across hundreds of financial institutions. In June 2025, attackers extracted more than 800 million BRL from that infrastructure without using a single exploit. No zero-day. No perimeter breach. The entry point was a trusted third-party technology provider, and the weapon was a valid digital certificate. This session presents a complete technical dissection of the attack on C&M Software, a critical Information Technology Services Provider (PSTI) for Brazils Payment System (SPB). An insider at C&M, recruited by a cybercriminal group, handed over administrative credentials and cryptographic certificates belonging to client financial institutions, including BMP Money Plus. Attackers used those certificates to fabricate PIX payment orders that were cryptographically valid. The Central Banks settlement infrastructure processed every transaction as legitimate. Funds moved in real time, instantly and irreversibly, straight to mule accounts and cryptocurrency exchanges. The attack chain maps cleanly to MITRE ATT&CK: insider-enabled initial access (T1078), credential and certificate theft (T1552.004), supply chain compromise (T1195), automated transaction injection, and rapid fund dispersion through layered conversion to Bitcoin and USDT. The SPI system, designed for speed and finality, became the mechanism of loss. This session walks through the full attack timeline from the 12:18 AM exchange alerts to the Central Banks emergency disconnection of C&M from the SPB, covering how each phase succeeded, where detection failed, and which controls directly address third-party privileged access risk in financial environments. The analysis is grounded entirely in the verified public incident record. No vendor products are referenced or promoted. Attendees leave with a structured framework for assessing third-party access exposure, identifying behavioral detection gaps at the transaction layer, and applying mitigations relevant to financial institutions, payment processors, and any organization with privileged third-party dependencies.
