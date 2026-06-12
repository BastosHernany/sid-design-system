# Pipeline — Afastamentos-PMP-118

## Registrar

1. Azure DevOps → projeto **FRONT-END - COMPOSABLES** → **Afastamentos-PMP-118**
2. Pipelines → New → `/azure-pipelines.yml`
3. Pool: **DP-POOL-LINUX**
4. Service connection: **harborCorpInfra** (criar/autorizar no projeto)

## Build

- `npm run build:k8s` dentro do Docker
- Imagem: `harbor.../sgp/afastamentos_pmp_118:<BuildId>`

## Deploy

- Namespace: `frontend-afastamentos`
- URL: `https://afastamentos.intranet.policiamilitar.sp.gov.br`
- Secrets: `registrydp-creds`, `afastamentos-tls`

## Chart central

Espelho em `configs/afastamentos-pmp-118/` (repo helm-charts).

## Pré-requisitos no cluster

Ver [CLUSTER-FRONTENDS-ANGULAR.md](https://devops.policiamilitar.sp.gov.br/DP/INFRAESTRUTURA/_git/helm-charts?path=/CLUSTER-FRONTENDS-ANGULAR.md) no repo helm-charts.

Resumo:

```powershell
kubectl create namespace frontend-afastamentos
.\scripts\copy-registry-secret.ps1 -ToNamespace frontend-afastamentos
kubectl create secret tls afastamentos-tls -n frontend-afastamentos --cert=... --key=...
```

DNS: `afastamentos.intranet.policiamilitar.sp.gov.br`
