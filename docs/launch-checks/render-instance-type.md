# Render instance type (free plan)

Status: **a decision was made, and the risk is open.** Staging and production run on Render's free plan. The deploy workflow
used to refuse a free instance; the owner chose to allow it, so a free plan now deploys with a warning on every run. The
workflow still refuses a service whose plan it cannot read.

## What the free plan costs you

Each of these is a property of the free plan as Render describes it; check the current terms in the Render dashboard, since
plans change.

- **Sleeps when idle.** A free web service stops after about 15 minutes with no traffic and takes tens of seconds to wake. The
  uptime monitor on production pings it so it normally stays awake. A monitor outage, a deploy or a Render restart still
  gives a cold start.
- **Shared monthly hours.** Free instance hours are shared across the workspace (about 750 a month). One service kept awake
  all month is about 744 hours. Any time staging also runs, the total can pass the limit, and Render then **suspends free
  services until the next month, production included.** Check usage in the Render dashboard (Billing or Usage), and keep
  staging off between runs.
- **Small CPU and memory.** The speed numbers in [performance.md](../performance.md) come from a laptop talking to a fast local
  server. Server response time on a free instance has not been measured.
- **Payment callbacks.** The gateway calls the server after a payment. If the service is asleep or restarting, the callback
  can be slow or fail. The nightly reconciliation is the safety net; how the gateway retries has not been checked.

## It happened: suspension from 28 Nov to 1 Dec 2026

Render's event log for the production service shows it **suspended at 03:41 UTC on 28 Nov 2026, reason "Free Tier Usage
Exceeded"**, and resumed at 01:23 UTC on 1 Dec when the monthly hours reset. For those three days every request got HTTP 503:
the scheduled jobs, the nightly reconciliation and the schema watch all failed, and the storefront was down. The workspace runs
six free web services, four of them other projects, so the shared hours ran out with days of the month left. It will happen
again each month until production moves to a paid instance or the other free services are suspended.

**It happened again on 12 Dec 2026.** All six free services in the workspace were suspended at 22:30 UTC, for the same reason, only
12 days into the month, and were still suspended on 30 Dec. Six services sharing one allowance can spend it much faster than one
kept awake.

## What to do about it

- Before the first live payment ([first live payment](first-live-payment.md)), either move production to the cheapest paid
  instance, or accept the risks above on purpose and do the first live test with a deliberately cold service to see what
  the gateway does.
- Look at free instance hours each month while on the free plan.
- To require a paid plan again, restore the check in `.github/workflows/deploy-render.yml` that refuses `free`.

## Record

| Field | Value |
| --- | --- |
| Date decided | 15 Nov 2026 |
| Decided by | The owner |
| Plan for staging / production | free / free |
| Free instance hours used this month (read from Render) | November: exhausted on 28 Nov; production suspended until 1 Dec. December: exhausted on 12 Dec |
| Cold-start time of production after an idle gap (measured) | |
| Moved to a paid instance on | |
