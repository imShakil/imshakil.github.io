---
title: "Enterprise SAML 2.0 and OIDC Integration: A Practical Guide"
seoTitle: "SAML vs OIDC: A Practical SSO Integration Guide"
description: "How to add enterprise SSO to a SaaS app: the SAML 2.0 login flow, the security checks you can’t skip, SAML vs OIDC, and when to use Keycloak as a broker."
pubDate: 2026-03-10
updatedDate: 2027-01-02
author: "Mobarak Hosen"
category: "IAM & Identity Management"
tags: ["IAM", "SAML", "SSO", "OIDC", "Security", "Keycloak"]
featured: true
accessLevel: "public"
readingTime: "3 min read"
---

Sell a SaaS app to large companies and one of them will soon ask for **single sign-on (SSO)**. They want their staff to log in with the account they already have in Okta, Microsoft Entra ID (formerly Azure AD), Ping Identity or Google Workspace.

This guide covers how a SAML login works, what your app has to check, how SAML compares with OpenID Connect (OIDC), and when to put Keycloak in the middle.

## IdP and SP

Two names come up in every SAML document:

- The **identity provider (IdP)** holds the staff accounts and checks passwords and MFA. Okta, Entra ID and Keycloak are IdPs.
- The **service provider (SP)** is the app people want to use. That's your app.

## 1. How a SAML login works

Most logins start at your app. This is called **SP-initiated** login:

```
Browser                        Your app (SP)                         Okta
   │                                 │                                 │
   │── 1. Open a protected page ────▶│                                 │
   │◀─ 2. Redirect + AuthnRequest ───│                                 │
   │                                 │                                 │
   │── 3. Deliver the AuthnRequest ───────────────────────────────────▶│
   │                                 │   Okta signs the user in        │
   │◀─ 4. HTML form with the signed SAMLResponse ──────────────────────│
   │                                 │                                 │
   │── 5. POST the SAMLResponse ────▶│                                 │
   │                                 │ Checks it, starts session       │
   │◀─ 6. Redirect into the app ─────│                                 │
```

Your app and Okta never talk to each other directly here. The browser carries every message, which is why your app can't trust the response until it has checked it.

### What your app must check

The `SAMLResponse` arrives through the user's browser, so treat it like any other user input. Before you create a session, check:

1. **The signature.** Use the certificate you saved when you set up this IdP, not one that arrives inside the message. Reject SHA-1.
2. **The audience.** `AudienceRestriction` must match your Entity ID exactly.
3. **The times.** Now must fall between `NotBefore` and `NotOnOrAfter`. Allow about 60 seconds for clocks that disagree.
4. **The assertion ID.** Remember each ID until it expires, and refuse it if it comes back. This stops replay attacks.
5. **The recipient.** `Recipient` must match your Assertion Consumer Service (ACS) URL.

Use a maintained SAML library for this. XML signatures are easy to get wrong.

## 2. SAML or OpenID Connect?

| | SAML 2.0 | OpenID Connect |
| :--- | :--- | :--- |
| Data format | Signed XML | JSON and JWTs |
| Work to add | More, mostly because of the XML | Less |
| Mobile and single-page apps | Awkward | Good, using PKCE |
| Who asks for it | Large and older companies | Newer products |
| Published | 2005 | 2014 |

If you can choose, pick OpenID Connect. Often the customer chooses for you, and then you need SAML too.

## 3. Put a broker in between

You can add SAML support to the app itself. With several customers, I'd put an identity broker such as Keycloak in front of it:

```
[ Customer's IdP (Okta, Entra ID) ]
                 ▲
                 │  SAML or OIDC
                 ▼
     [ Broker (Keycloak) ]
                 ▲
                 │  OIDC
                 ▼
           [ Your app ]
```

- Your app only has to understand OpenID Connect, whatever the customer uses.
- A new customer is a change in Keycloak, not in your code.
- Certificates and SAML security fixes are handled in one place.

The cost is one more service to run, and nobody can log in while it's down. If you have one customer and no sign of a second, connecting them directly is fine.
