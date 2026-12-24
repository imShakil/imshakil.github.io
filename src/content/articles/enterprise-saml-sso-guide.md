---
title: "Enterprise SAML 2.0 and OIDC Integration: A Practical Guide"
seoTitle: "SAML vs OIDC: A Practical SSO Integration Guide"
description: "How to add enterprise SSO to a SaaS app: the SAML 2.0 login flow, the security checks you can’t skip, SAML vs OIDC, and when to use Keycloak as a broker."
pubDate: 2026-03-10
author: "Mobarak Hosen"
category: "IAM & Identity Management"
tags: ["IAM", "SAML", "SSO", "OIDC", "Security", "Keycloak"]
featured: true
accessLevel: "public"
readingTime: "7 min read"
---

When modern B2B SaaS applications attempt to close enterprise customers, security questionnaires invariably arrive with a non-negotiable requirement: **Single Sign-On (SSO)** supporting enterprise identity providers such as Okta, Microsoft Entra ID (Azure AD), Ping Identity, or Google Workspace.

Implementing identity federation correctly requires understanding the cryptographic handshakes and message exchanges that underpin SAML 2.0 and OpenID Connect.

## Core Terminology: IdP vs. SP

In identity federation, two distinct entities collaborate:

1. **Identity Provider (IdP)**: The authoritative entity maintaining employee identities, passwords, and multi-factor authentication (e.g., Okta, Entra ID, Keycloak).
2. **Service Provider (SP)**: The downstream application granting access based on identity assertions issued by the IdP (e.g., your SaaS platform).

---

## 1. The SAML 2.0 Web Browser SSO Flow (SP-Initiated)

The most common enterprise SSO flow is **SP-initiated**:

```
[ User Browser ]         [ Service Provider (Your App) ]         [ Identity Provider (Okta) ]
       │                                │                                      │
       │─── 1. Access Protected Page ──▶│                                      │
       │◀── 2. SAMLAuthnRequest (HTTP 302 Redirect) ───────────────────────────│
       │                                                                       │
       │─── 3. Present AuthnRequest to IdP ───────────────────────────────────▶│
       │                                                                       │
       │    [ IdP Authenticates User & Enforces MFA ]                          │
       │                                                                       │
       │◀── 4. Signed SAMLResponse (HTML POST Form) ───────────────────────────│
       │                                                                       │
       │─── 5. POST SAMLResponse Assertion ───────────────────────────────────▶│
       │                                │                                      │
       │                                │ [ SP Validates x509 Signature ]      │
       │                                │ [ SP Establishes Local App Session ] │
       │◀── 6. Redirect to App Home ────│                                      │
```

### Critical Security Validation Steps for the Service Provider

When receiving the `SAMLResponse` via HTTP POST, the application **must** perform strict verification before trusting the assertion:

1. **Verify Digital Signature**: Validate that the assertion was signed using the IdP's public x509 certificate and an approved digest algorithm (e.g., SHA-256; reject SHA-1).
2. **Check Audience Restriction**: Ensure `AudienceRestriction` matches your configured Entity ID exactly.
3. **Validate Timestamps**: Verify `NotBefore` and `NotOnOrAfter` within a small clock-skew tolerance (typically ±60 seconds).
4. **Prevent Replay Attacks**: Cache the assertion `ID` attribute until expiration to prevent replay attacks.
5. **Enforce Recipient Matching**: Ensure the `Recipient` attribute strictly matches your Assertion Consumer Service (ACS) URL.

---

## 2. SAML vs. OpenID Connect (OIDC): Choosing the Right Protocol

| Criterion | SAML 2.0 | OpenID Connect (OIDC) |
| :--- | :--- | :--- |
| **Data Format** | XML with XML-DSig | JSON / JSON Web Token (JWT) |
| **Complexity** | High (verbose XML parsing) | Low (native JSON processing) |
| **Mobile & SPA Support** | Awkward (requires webview redirects) | Excellent (OAuth 2.0 PKCE flow) |
| **Enterprise Adoption** | Ubiquitous across legacy enterprises | Dominant in modern cloud products |
| **Specification Age** | 2005 (OASIS standard) | 2014 (OpenID Foundation) |

---

## 3. Practical Architecture: Dedicated Identity Broker vs. In-App Parsing

Rather than implementing low-level XML parsing and signature validation inside your core web application, the recommended architecture is to utilize an **Identity Broker** (such as Keycloak, Ory, or a lightweight proxy):

```
[ Enterprise IdP (Okta / Entra) ]
                 ▲
                 │ (SAML 2.0 / WS-Fed)
                 ▼
     [ Identity Broker (Keycloak) ]
                 ▲
                 │ (Standard OIDC / JWT)
                 ▼
[ Your Application Services ]
```

### Key Advantages of Identity Brokerage:
- **Protocol Isolation**: Your backend services only ever speak standard OIDC / JWT, regardless of whether a customer uses SAML 2.0, LDAP, or social sign-in.
- **Tenant Isolation**: Add or reconfigure customer IdPs dynamically without code changes or restarts.
- **Centralized Security Updates**: Cryptographic vulnerabilities or certificate rotations are handled in a single place.

Establishing this decoupled identity boundary ensures that enterprise security reviews become an asset rather than a blocker.

