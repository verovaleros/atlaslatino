---
title: "Patterns Over Findings: What Large-Scale Code Scanning Reveals About AppSec Debt"
date: "2026-12-10"
people:
  - br-filipi-pires
event: blackhat-europe-2026
field: appsec-supply-chain
type: arsenal
links:
  - label: View official session (on-demand only)
    url: https://blackhat.com/europe/arsenal/schedule/#patterns-over-findings-what-large-scale-code-scanning-reveals-about-appsec-debt-54838
---
DrogonSec is an open source, multi-engine application security scanner written in Go. It combines SAST, SCA, Secret Detection, and IaC analysis across 20+ languages in a single binary. Four engines run concurrently via goroutines. No external process spawning. No pipeline overhead.

This submission focuses on the major update: an AI-powered remediation engine integrated directly into the scan workflow. When DrogonSec finds a vulnerability, it does not just report it. It generates a concrete fix suggestion, context-aware to the language, framework, and finding type. Developers get actionable output, not a ticket to triage.

Coverage is aligned with OWASP Top 10:2025, including A03 Software Supply Chain Failures and A10 Mishandling of Exceptions, both absent from most scanner rule sets. Secret detection runs 50+ patterns with entropy tuning and git history scanning. Every finding ships with CWE mapping and CVSS 3.1 scoring. Output formats include Text, JSON, SARIF 2.1, and HTML, with zero-glue integration into GitHub Advanced Security and Azure DevOps.

Live demonstration covers all four engines plus the AI remediation layer running against a real repository. Real findings. Real fixes. On stage.
