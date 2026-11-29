# Jira Comment Counter – Atlassian Forge App

Eine Custom-UI-App für **Jira Cloud**, entwickelt mit **Atlassian Forge, TypeScript und React**.

## Funktionen
- Integriert sich direkt als Panel (`jira:issuePanel`) in die Jira-Vorgangsansicht.
- Liest über einen serverseitigen **Forge Resolver** und die **Jira Cloud REST API v3** (`@forge/api`) die aktuelle Anzahl der Kommentare des jeweiligen Vorgangs aus.
- Kommunikation zwischen React-Frontend (`Custom UI`) und Serverless-Backend über `@forge/bridge`.

## Tech Stack
- **Plattform:** Atlassian Forge (Cloud / Serverless)
- **Frontend:** React, TypeScript (`@forge/bridge`)
- **Backend:** Node.js, TypeScript (`@forge/resolver`, `@forge/api`)
