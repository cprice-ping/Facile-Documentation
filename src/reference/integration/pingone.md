---
layout: layouts/facile.njk
title: PingOne Integration
eleventyNavigation:
  key: PingOne
  parent: Integration
  order: 1
---

# Integration - PingOne

Identity is a critical function of any application - **but** it's not the _reason_ the application exists.

It should be seamlessly woven into the broader functionality and be consumed **quickly** so that the focus
is the **business value**  of the application.

We should be enabling *anyone* to do this as quickly as we possibly can. 

Pointing to generic libraries like AppAuth isn't good enough -- we shouldn't be putting our faith that the guidance for non-Ping integration is sufficient for
Customers to do this integration (for example - ForgeRock has an SDK that's a wrapper to AppAuth because the native
integration of that library is not trivial)


* [Challenges](challenges)
* [Technical](tech)
* [Non-Technical](non-tech)

![PingOne integration progression: from a customer-hosted application through development stages from Simple to Complex, with UX presentation options per stage above a shared base of OIDC, token handling, session management, and custom domain/CORS functions](/public/pingone-integration.png)