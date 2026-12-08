---
title: "A document assistant on Amazon Bedrock"
date: "2026-10-03"
summary: "How a retrieval assistant answers questions inside the container management platform."
---

The container platform already had Spring Boot APIs and a React UI for pickup and payments. People still asked the same questions about which container they could book and what a status meant. We added a retrieval assistant instead of another help page.

LangChain and LangGraph pull the relevant chunks, and Amazon Bedrock writes the answer from that context. The assistant is only as good as the documents behind it, so the first job was deciding what is allowed into the index.

A few choices kept the answers usable:

- The model only sees retrieved text, not the whole knowledge base.
- If nothing relevant comes back, it says so instead of guessing.
- The same JWT that protects the APIs protects the assistant.

It lives next to the product, not as a separate demo. A dispatcher can ask a question without leaving the workflow they were already in.
