---
title: "sotOs: State Of Truth OS"
date: "2026-12-09"
people:
  - ar-lucas-sotomayor
  - ar-diego-staino
event: blackhat-europe-2026
field: incident-response
type: arsenal
links:
  - label: View official session
    url: https://blackhat.com/europe/arsenal/schedule/#sotos-state-of-truth-os-56408
---
Every high-interaction honeypot fights the same losing battle: the more real you make it, the easier it is to fingerprint, and the harder it is to contain. Add fidelity and you leak tells - unsupported syscalls returning ENOSYS, TLS/TCP fingerprints that don't match the box you claim to be. Add containment and you build the very seams that identify you as a decoy.

sotOs decouples the two. Instead of bolting containment onto a high-fidelity Linux, it builds fidelity on top of seL4 - a microkernel whose isolation rests on machine-checked proofs - and runs real, unmodified software (busybox, CPython 3.12, SDL2, GTK3, DOOM, an in-progress Wine bring-up) inside capability-confined sandboxes called sotBoxes. Each guest's Linux syscalls are serviced out-of-process by a user-space ABI layer (lucAs), and the network face speaks TLS 1.3 and SSH-2.0 byte-for-byte identically to a real nginx:alpine (byte-exact JA3S/JA4S). Compatibility becomes the multiplier of deception: what convinces a human also convinces an automated scanner, and a fully compromised decoy holds only the capabilities explicitly delegated to it.

The killer feature is an invisible, instantaneous tier flip. A sotBox can be promoted between three tiers without the guest noticing: Tier 0 (real pass-through), Tier 1 (writes silently rolled back), Tier 2 (reads return operator-planted canary content). The operator sees every tier and every syscall; the process cannot tell which tier it is in.

In the demo, attendees watch one machine present two realities live: an attacker SSHes in, harvests a planted passwd file, and attempts persistence, while the operator console shows the canary fire, the tier flip, and every write silently evaporate. Then we prove it is not a mock-up: real CPython + package install over verified TLS 1.3, GTK3, DOOM, and a Windows PE - all unmodified, zero host faults.
