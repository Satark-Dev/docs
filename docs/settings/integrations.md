# Integrations Setup

<span class="module-badge">Settings</span>

Connect your security, cloud, and business tools to Satark AI from **Settings → Integrations**.

## Overview

The Integrations page shows all available vendors and your connected integrations. Each integration syncs data from the vendor into your organization automatically.

## Connecting an integration

1. Navigate to **Settings → Integrations**
2. Browse or search for a vendor (e.g. AWS, GitHub, Snyk)
3. Click **Connect** and follow the setup wizard
4. Provide the required credentials or authorize via OAuth
5. Wait for the first sync to complete
6. Verify status shows **Connected** with a recent sync timestamp

## Managing connected integrations

| Action | Purpose |
|--------|---------|
| **View sync status** | See last sync time and health |
| **Re-sync** | Trigger an immediate data refresh |
| **Configure controls** | Enable or disable specific security checks |
| **Enable AI analysis** | Allow AI-powered analysis of integration data |
| **Disconnect** | Revoke credentials and stop syncing |

## Integration health

Each integration shows:

- **Status** — Connected, Syncing, Error, or Disconnected
- **Last sync** — When data was last refreshed
- **Findings count** — How many findings this integration has contributed
- **Sync history** — Log of past sync attempts and results

!!! tip "Start with essentials"
    Connect AWS (or Azure) and GitHub (or GitLab) first. Add vulnerability scanners and endpoint tools as your program matures.

## Related

- [Integrations → Supported Vendors](../integrations/supported-vendors.md)
- [Integrations → Trust & Data Handling](../integrations/trust-and-data.md)
- [Findings](../findings/index.md)
