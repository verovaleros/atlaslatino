---
title: "Hacking the KIA Real Time Operative System"
date: "2026-10-08"
people:
  - ec-danilo-erazo
event: ekoparty-buenos-aires-2026
field: malware-reversing
type: talk
links:
  - label: View official schedule
    url: https://ekoparty.org/agenda-2026/
---
This is Part 3 of my research journey into hacking my own KIA head unit for fun and research purposes. In 2025, I discovered a vulnerability in the bootloader process of the proprietary RTOS (Real Time Operating System) used by KIA. The vulnerability allowed me to inject arbitrary PNG files into the bootloader process, making it possible to deface the KIA infotainment system. I developed a tool that automatize the exploitation of the defacement, from the firmware infection until get a shell in the car driver cellphone, a mix of hardware hacking, malware development, social engineering and reversing was applied in this crazy research.

During 2026, I began analyzing this proprietary RTOS in greater depth through reverse engineering, eventually uncovering many of the details of this complex system.

Later in 2026, vulnerabilities were disclosed in the libpng library. After analyzing the RTOS, I determined that one of these vulnerabilities also affected KIA's implementation. I reported the issue to KIA. The vulnerability also affects many other embedded devices and head units. This vulnerability was analyzed in greater depth because the previously discovered bootloader issue makes it possible to inject arbitrary PNG files.
