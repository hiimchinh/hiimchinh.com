---
title: "ERP for the Hảo Đạt tea cooperative"
navTitle: "Hảo Đạt tea ERP"
summary: "The Hảo Đạt cooperative in Tân Cương, Thái Nguyên buys fresh leaves from farm households, makes tea, and sells it at its counter and by post. Its orders, stock, deliveries and incoming payments run in one system built by HC Labs, my company."
short: "Orders, stock, delivery and payments for a tea cooperative"
role: "Founder and engineer"
period: "Live since July 2026"
status: "active"
url: "https://hclabs.co/en/work/hao-dat-erp/"
stack: ["Go", "PostgreSQL", "React", "TypeScript"]
cover:
  src: "/projects/hao-dat-erp.webp"
  alt: "Overview screen of the Hảo Đạt ERP: sales, orders, customers and unpaid orders"
points:
  - "Eight steps, from the farm household to the money received"
  - "Connected to SePay, Viettel Post and MISA meInvoice"
  - "Runs on the cooperative's own server"
order: 1
---

## From the leaf to the payment

The system records eight steps: farm households, buying, stock, packaging, sales, packing, delivery and incoming payments. In May 2026, before the contract was signed, we wrote down each step with the cooperative.

## Payments and parcels in one place

A bank transfer shows up the moment it arrives, and the accountant assigns it to an order on the same screen. Viettel Post waybills are created in the system, and an order updates when it is delivered. Overdue parcels have their own screen.

![Overdue Viettel Post parcels, one card per order. Simulated data.](/projects/hao-dat-erp-overdue.webp)

## Fixes go to a test copy first

A reported bug is fixed on a test copy. Only a fix that works there goes to the live system.
