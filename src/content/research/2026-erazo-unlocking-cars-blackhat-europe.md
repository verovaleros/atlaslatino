---
title: "Unlocking Cars in 2026: Reconstructing Firmwares Through RF Reverse Engineering"
date: "2026-12-09"
people:
  - ec-danilo-erazo
event: blackhat-europe-2026
field: malware-reversing
type: talk
links:
  - label: View official session
    url: https://blackhat.com/europe/briefings/schedule/#unlocking-cars-in-2026-reconstructing-firmwares-through-rf-reverse-engineering-57211
---
Modern Remote Keyless Entry Systems (RKES) continue to rely on proprietary RF protocols and third party components that are often treated as black boxes. Following my 2024 - 2025 research, which resulted in two CVEs (CVSS 9.4) affecting KIA vehicles in Ecuador (2022–2025) and enabled vehicle unlocking without user interaction, KIA's Tier 1 supplier commissioned a security assessment of its next generation RKES intended to replace the vulnerable design.

During this assessment, I discovered a novel firmware extraction technique that requires no physical access to the ECU, no chip off, and no hardware probing. By combining RF protocol reversing with systematic brute forcing of receiver state transitions, I reconstructed the receiver's decision logic and effectively dumped the firmware through RF interactions alone. Using this approach, I developed a working exploit that successfully unlocked target vehicles and identified vulnerabilities beyond KIA, including a zero day affecting Suzuki. The research ultimately resulted in four new CVEs in 2026, which allow me to unlock cars in the streets. I also applied the same RF reversing methodology to analyze the security of RKES implementations used by Audi, Alfa Romeo, Toyota, and other manufacturers.

This Briefing introduces the RF reversing methodology, explains why these vulnerabilities exist, and demonstrates that the root cause is often the widespread use of aftermarket or third party RKES components in official vehicles. The findings show that this is not an isolated vendor issue but a systemic weakness affecting vehicles worldwide. Finally, I discuss the coordinated disclosure process with KIA's Tier 1 supplier, whose decision not to deploy the vulnerable RKES demonstrates the real world security impact of this research.

Key Takeaways

- Challenge the assumption that rolling codes guarantee security. Attendees will learn why modern rolling code implementations can still be vulnerable due to design and implementation flaws, and how to identify weaknesses in these systems.
- Attendees will learn a practical methodology for evaluating Remote Keyless Entry Systems using AutoRFKiller, a tool introduced in this presentation. They will see how to execute attacks and determine whether an RKES is vulnerable or not.
- Attendees will learn a new technique for reconstructing the internal logic of an RKES receiver exclusively through RF interactions, enabling firmware level analysis, vulnerability discovery, and security validation without physically accessing the ECU.
