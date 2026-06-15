# Zones & Products

<span class="module-badge">Settings</span>

Define the **scope** of your security and compliance program with zones and products.

## Zones

**Settings → Zones** lets you create organizational zones that scope audits, findings, and compliance assessments.

### Why zones matter

Large organizations often need to assess security posture **per business unit, region, or environment** — not just org-wide. Zones let you:

- Scope findings and compliance to specific areas
- Assign products and integrations to zones
- Report on posture per zone for targeted remediation

### Creating a zone

1. Go to **Settings → Zones**
2. Click **Create Zone**
3. Provide a name and description
4. Assign products and integrations to the zone

## Products

**Settings → Products** registers products (applications, services, systems) that are in scope for audits and compliance.

### Why products matter

Auditors ask: *"What systems are in scope?"* Products define that scope explicitly.

| Field | Purpose |
|-------|---------|
| **Product name** | e.g. "Customer Portal", "Payment API" |
| **URL / identifier** | Where the product lives |
| **Zone** | Which organizational zone it belongs to |
| **Compliance frameworks** | Which frameworks apply to this product |

### Product-detail view

Each product has a detail page showing linked findings, compliance status, and integration coverage — scoped to that product.

## Related

- [Compliance](../compliance/index.md)
- [Members & Organizations](members-and-organizations.md)
