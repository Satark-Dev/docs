# Integrations

Satark AI connects to external security, cloud, and business tools. Credentials are stored in **HashiCorp Vault**; scan results are normalized via **OCSF** and processed by **ACE**.

## Cloud & Infrastructure

| Vendor | Capability |
|--------|------------|
| **AWS** | Security scanning via Prowler, knowledge graph |
| **Azure** | Cloud security assessment |
| **Kubernetes** | Cluster security checks |
| **MongoDB Atlas** | Database security posture |
| **Cloudflare** | Asset graph ingestion |

## Version Control

| Vendor | Checks include |
|--------|----------------|
| **GitHub** | Branch protection, MFA, code review policies |
| **GitLab** | Repository security configuration |
| **Bitbucket** | VCS security posture |

## Identity & SSO

| Vendor | Capability |
|--------|------------|
| **Okta** | Identity graph, SSO integration |
| **BoxyHQ Jackson** | SAML/OIDC enterprise SSO |

## Application Security

| Vendor | Capability |
|--------|------------|
| **Snyk** | Dependency and code vulnerability findings |
| **Checkmarx** | SAST findings ingestion |
| **SonarQube / SonarCloud** | Code quality and security |

## Vulnerability Management

| Vendor | Capability |
|--------|------------|
| **Qualys** | Vulnerability scan results |
| **Nessus** | Vulnerability assessment data |

## Endpoint & Network

| Vendor | Capability |
|--------|------------|
| **Zscaler** | Security event ingestion |
| **Trend Micro** | Threat and endpoint data |
| **CyberArk** | Privileged access (mock-server for dev) |
| **Jamf** | Device management (mock-server for dev) |

## Threat Feeds

- CISA advisories
- NIST NVD
- AlienVault OTX

## Scanning Engine

| Tool | Role |
|------|------|
| **Prowler** | Primary cloud security scanner; CLI wrapper in `apps/prowler` |

## Business Integrations

| Vendor | Purpose |
|--------|---------|
| **HubSpot** | CRM data |
| **Zoho Books** | Billing / finance sync |

## Development Mocks

The `mock-server` app simulates Checkmarx, CyberArk, Jamf, Snyk, Zscaler, and Trend Micro for local development without live credentials.

## Related

- [ACE application](../apps/ace.md)
- [Prowler application](../apps/prowler.md)
- [Architecture — Data & Messaging](../architecture/data-and-messaging.md)
