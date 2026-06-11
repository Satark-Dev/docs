# User Guides

Documentation for Satark AI platform users — organization admins, auditors, and Satark administrators.

!!! info "Coming soon"
    Detailed user guides will be added in upcoming releases. This page outlines the planned structure.

## Getting Started (Users)

1. Sign in via the login flow (email OTP or Google OAuth)
2. Complete profile and organization setup
3. Verify role-specific navigation and permissions
4. Connect initial integrations if required by your compliance program

## Planned Guides

| Guide | Audience | Topics |
|-------|----------|--------|
| **Organization Admin** | Org admins | Findings, integrations, compliance dashboards |
| **Satark Admin** | Platform admins | Frameworks, vendors, CCF, common remediations |
| **Integrations** | Org admins | Connecting AWS, GitHub, GitLab, etc. |
| **AI Workflows** | All users | Chat, officer roles, expert escalation |
| **Troubleshooting** | All users | Common errors and support paths |

## User Roles

| Role | Access |
|------|--------|
| **Satark Admin** | Full platform configuration (`/sa/*`) |
| **Organization Admin** | Org settings, findings, integrations (`/admin/*`) |
| **Auditor** | Read-only compliance and audit views |
| **Partner** | Partner-managed customer organizations |

## Validation Checklist

After onboarding, confirm:

- [ ] Authorized menus are visible for your role
- [ ] Dashboard loads without permission errors
- [ ] Integrations connect successfully (if applicable)
- [ ] Findings appear after a test scan

## Related

- [Product overview](../product/index.md)
- [Integrations catalog](../product/integrations.md)
