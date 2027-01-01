---
title: "Quantum Gadgets: Finding Optimal ROP Chains on Real Quantum Computer Hardware"
date: "2026-10-07"
people:
  - ar-carlos-benitez
event: ekoparty-buenos-aires-2026
field: offensive-security
type: talk
links:
  - label: View official schedule
    url: https://ekoparty.org/agenda-2026/
---
In this Ekoparty session on quantum computing security, we explore how quantum computers can be applied to practical cybersecurity problems beyond Shor's algorithm and cryptographic attacks. The focus is Return-Oriented Programming (ROP), where building an effective exploit chain requires selecting and combining gadgets from a potentially enormous search space while satisfying multiple execution constraints. ROP chain construction is, at its core, an optimization problem over an enormous search space. Quantum computers are built exactly for that.

The talk presents an experimental research project that reformulates ROP chain construction as a large combinatorial optimization problem. As the number of gadgets and candidate positions grows, the search space expands combinatorially — turning exploit construction into a natural fit for quantum optimization. We successfully ran the optimization algorithms on real quantum hardware, despite the fact that, given the current state of the technology, it is still noisy and intermediate-scale (i.e.: NISQ).

We follow the complete pipeline: gadget extraction and filtering, encoding of register constraints into an optimization objective, and the application of statistical optimization techniques to identify high-quality candidate chains. We then compare quantum execution against classical optimization baselines and analyze how search space size affects problem difficulty.

This talk targets cybersecurity professionals, exploit developers, and researchers interested in the practical intersection of quantum computing and offensive security. It assumes familiarity with binary exploitation and ROP chains; quantum concepts are introduced from a hands-on perspective.
