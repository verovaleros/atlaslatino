---
title: "AIMARU C2: MCP-Driven C2 and the Automation of the new era of LotL Attack Chains"
date: "2026-12-09"
people:
  - co-mario-lobo
event: blackhat-europe-2026
field: ai-security
type: arsenal
links:
  - label: View official session
    url: https://blackhat.com/europe/arsenal/schedule/#aimaru-c2-mcp-driven-c2-and-the-automation-of-the-new-era-of-lotl-attack-chains-55723
---
AIMARU-C2 is a robust autonomous Red Team framework designed to operationalize the Model-Context Protocol (MCP), evolving the foundational concepts of AI-driven C2 into a self-healing, agentic ecosystem. By leveraging the official Anthropic MCP library (or any MCP library), the tool establishes a bidirectional link that transforms standard PowerShell implants into a fundamentally new class of Remote Access Trojan (RAT). In this architecture, the MCP client serves as a universal translator and execution engine; rather than relying on a static library of malicious functions, it provides real-time system context—such as process trees and file structures—allowing an LLM to generate and execute polymorphic code tailored to the specific target environment.

The framework is built to abstract all technical complexity, enabling an operator to function as a strategic commander by issuing high-level intent in natural language while the AI autonomously manages the underlying execution. Central to AIMARU is its Multi-Step Auto-Iteration Engine, which utilizes session-scoped memory to learn from environmental failures and independently escalate through a five-level complexity ladder—pivoting from standard cmdlets to advanced LOLBins without human intervention. By operating entirely filelessly and dynamically suppressing defenses through AMSI patching and ETW unhooking, AIMARU provides a scalable, unpredictable platform that renders traditional, pattern-based endpoint security measures obsolete.
