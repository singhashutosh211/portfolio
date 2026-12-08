---
title: "Moving driver planning onto Lambda"
date: "2026-11-12"
summary: "What changed when a legacy scheduling app stopped running on always-on servers."
---

The driver planning app used to sit on servers that stayed up whether anyone was scheduling a shift or not. We rebuilt the request path on AWS Lambda, API Gateway, and DynamoDB so compute ran only when a planner asked for a schedule.

GraphQL still covers the daily and weekly views: shifts, vehicles, and which site a driver belongs to. Redis sits in front of the reads that were getting hit on every screen. JWT stays on the API.

The useful result was cost. On-demand execution cut infrastructure spend by about 40 percent, because quiet hours no longer paid for idle capacity.

A few rules had to move with the data, not stay buried in the old service:

- A cloned schedule cannot overlap an existing one.
- A driver has to be eligible for the vehicle and the site.
- The cache has to drop when a shift changes, or the next planner sees yesterday.

That is the part worth keeping when the next legacy app shows up. The platform change is small next to making the business rules explicit.
