# Deploying HCL Digital Experience (DX) and OpenSearch Using GitOps

## Overview

GitOps manages Kubernetes applications by storing the desired state in version control as the single source of truth and using a controller—such as **Argo CD**, **Flux**, or a CI/CD pipeline—to reconcile the cluster with that declared state.

Most GitOps controllers render Helm charts offline using `helm template` rather than running `helm install` or `helm upgrade` against a live Kubernetes cluster. Because `helm template` has no live cluster access, Helm `lookup` calls return empty results. In standard chart execution, this causes render-time validation failures, overwrites externally managed Secrets with empty values, and triggers non-deterministic certificate regeneration in OpenSearch.

To support GitOps and offline Helm rendering workflows, both the `hcl-dx-deployment` (HCL DX) and `hcl-dx-search` (OpenSearch and Search Middleware) Helm charts provide the `global.disableHelmLookupFunctions` flag:

```yaml
global:
  # Set to true when rendering without a live Kubernetes cluster (for example, Argo CD or Flux).
  # Disables Helm lookup calls, live-cluster validations, and lookup-dependent
  # resource generation. Prerequisite Secrets and certificates must be managed externally.
  disableHelmLookupFunctions: false
```

### Important Considerations

* **Backward Compatibility:** `global.disableHelmLookupFunctions` defaults to `false`, preserving existing behavior for standard `helm install` and `helm upgrade` deployments.
* **External Secret and Certificate Management:** When set to `true`, the charts skip rendering lookup-dependent Secrets and auto-generated OpenSearch TLS certificates. This prevents GitOps controllers from overwriting externally managed credentials or causing reconciliation drift. You must provision and manage these Secrets externally before syncing.
* **Runtime Validation Visibility:** Because live-cluster checks are bypassed during offline rendering, manifest rendering and synchronization can succeed even if a required Secret is missing or misconfigured. Missing prerequisites surface at runtime (for example, pods entering `CreateContainerConfigError` or `CrashLoopBackOff`). To catch missing Secrets earlier, consider adding pre-flight checks in your CI/CD pipeline, controller pre-sync hooks, or policy engines (such as OPA Gatekeeper or Kyverno).

---

## Prerequisites

Before deploying HCL DX and OpenSearch with `global.disableHelmLookupFunctions: true`, complete the following prerequisites:

1. **Create the target namespace** where HCL DX and OpenSearch will be deployed (replace `dxns` with your chosen namespace throughout this guide):

   ```bash
   kubectl create namespace dxns
   ```

2. **Provision all required prerequisite Secrets** in the target namespace before your GitOps controller syncs the deployment.

> **Security Note:** Do not commit plaintext credentials, API keys, or private TLS keys to Git. Use a Kubernetes-native secrets manager (such as External Secrets Operator, Sealed Secrets, or HashiCorp Vault) or create the Secrets directly in the cluster using `kubectl`.

> **Important:** Workloads mount and reference Secrets using the chart's standard naming conventions. Setting a `custom*Secret` field in your Helm values does **not** change the Secret name expected by the pod; the externally managed Secret in your namespace **must** match the exact Secret name, type, encoding, and data keys listed in the tables below.

### HCL DX (`hcl-dx-deployment`) Prerequisite Secrets

Create only the Secrets whose **Required When / Exact Values Condition** applies to your deployment. Replace `<release>` with your Helm release name (for example, `dx-deployment`).

| Expected Secret Name | Secret Type | Data Keys with Description | Required When / Exact Values Condition | Special Notes |
| :--- | :--- | :--- | :--- | :--- |
| `<release>-core-was` | `Opaque` | `username`: WebSphere administrator; `password`: administrator password | `applications.core = true` | Both values require **double base64 encoding** in `data`. If WAS and WPS use the same user, their passwords must match. |
| `<release>-core-wps` | `Opaque` | `username`: Portal administrator; `password`: administrator password | `applications.core = true` OR `applications.digitalAssetManagement = true` | Both values require **double base64 encoding** in `data`. |
| `<release>-core-was-previous-value` | `Opaque` | `username`, `password`: previous WebSphere administrator credentials | `applications.core = true` | **Double base64 encoding** in `data`; tracks password-change state, not the new desired credentials. Initializes to `wpsadmin` on fresh startup. |
| `<release>-core-configwizard` | `Opaque` | `username`: Configuration Wizard user; `password`: user password | `applications.core = true` AND `configuration.core.tuning.configWizard = true` | Both values require **double base64 encoding** in `data`. |
| `<release>-core-configwizard-previous-value` | `Opaque` | `username`, `password`: previous Configuration Wizard credentials | `applications.core = true` AND `configuration.core.tuning.configWizard = true` | **Double base64 encoding** in `data`; tracks password-change state. Initializes to `wpsadmin` on fresh startup. |
| `<release>-core-ldap` | `Opaque` | `bindUser`: LDAP bind identity/DN; `bindPassword`: bind password | Core enabled AND `configuration.core.ldap.type` is `dx` or `other` | For `dx`, coordinate with the OpenLDAP credentials and directory suffix. |
| `<release>-core-ltpa` | `Opaque` | `ltpa.version`: format version; `ltpa.realm`: SSO realm; `ltpa.desKey`: DES key; `ltpa.privateKey`, `ltpa.publicKey`: key pair; `ltpa.password`: key-protection password | `applications.core = true` AND `configuration.core.ltpa.enabled = true` | `ltpa.password` requires **double base64 encoding** in `data`; other keys use standard encoding. Rotate the key material and password together. |
| `<release>-core-content-ai` | `Opaque` | `apiKey`: content AI provider API key | `applications.core = true` | Replace when the provider key changes. |
| `<release>-web-engine-wps` | `Opaque` | `username`: DX administrator; `password`: administrator password | `applications.webEngine = true` | Standard encoding. An LDAP DN cannot be used when `security.webEngine.basicRegistry.enabled = true`. |
| `<release>-web-engine-ldap` | `Opaque` | `bindUser`: LDAP bind identity/DN; `bindPassword`: bind password | WebEngine enabled AND (`configuration.webEngine.ldap.type` is `dx` or `other`, OR `applications.openLdap = true`) | For `dx`, coordinate with OpenLDAP credentials and directory suffix. |
| `<release>-web-engine-content-ai` | `Opaque` | `apiKey`: content AI provider API key | `applications.webEngine = true` | Replace when the provider key changes. |
| `<release>-remote-search-was` | `Opaque` | `username`: WebSphere administrator; `password`: administrator password | `applications.remoteSearch = true` *(WebEngine disables Remote Search)* | Both values require **double base64 encoding** in `data`. |
| `<release>-remote-search-was-previous-value` | `Opaque` | `username`, `password`: previous WebSphere administrator credentials | `applications.remoteSearch = true` *(WebEngine disables Remote Search)* | **Double base64 encoding** in `data`; tracks password-change state. Initializes to `wpsadmin` on fresh startup. |
| `<release>-open-ldap-admin` | `Opaque` | `username`: OpenLDAP administrator; `password`: administrator password | `applications.openLdap = true` OR Core LDAP type is `dx` OR WebEngine LDAP type is `dx` | Preserve existing directory credentials and coordinate with all LDAP clients. |
| `<release>-image-processor-authentication` | `Opaque` | `authenticationKey`: key authenticating calls to the Image Processor API | `applications.imageProcessor = true` OR `applications.digitalAssetManagement = true` | Rotate together with callers. |
| `<release>-dam-plugin-google-vision-authentication` | `Opaque` | `authenticationKey`: plugin API key; `apiKey`: Google Vision API key | `applications.damPluginGoogleVision = true` | Keep plugin API and Google credentials distinct; rotate each with its respective caller/provider. |
| `<release>-dam-plugin-kaltura-authentication` | `Opaque` | `authenticationKey`: plugin API key; `secretKey`: external Kaltura service key | `applications.damPluginKaltura = true` | Keep plugin API and Kaltura credentials distinct; rotate each with its respective caller/provider. |
| `<release>-dam-search-middleware-push-admin` | `Opaque` | `username`, `password`: content push/indexing administrator credentials | `configuration.searchMiddleware.enabled = true` AND `configuration.searchMiddleware.damIndexing = true` | Must match the DX Search push-admin credentials. |
| `<release>-persistence-user` | `Opaque` | `username`, `password`: database access credentials used by DAM | Persistence enabled OR `configuration.persistence.host` is nonempty | Coordinate with the database role. |
| `<release>-persistence-user-previous-value` | `Opaque` | `username`, `password`: previous database access credentials | Persistence enabled | Password-change state; preserve existing values when migrating an installation. |
| `<release>-persistence-dam-user` | `Opaque` | `username`, `password`: DAM release-to-release migration credentials | Persistence enabled OR `configuration.persistence.host` is nonempty | Coordinate with the database migration role. |
| `<release>-persistence-dam-user-previous-value` | `Opaque` | `username`, `password`: previous DAM migration credentials | Persistence enabled OR `configuration.persistence.host` is nonempty | Password-change state; preserve existing values when migrating an installation. |
| `<release>-persistence-replication` | `Opaque` | `username`, `password`: database replication credentials | Persistence enabled | Coordinate rotation across database nodes. |
| `<release>-persistence-replication-previous-value` | `Opaque` | `username`, `password`: previous replication credentials | Persistence enabled | Password-change state; preserve existing values when migrating an installation. |
| `<release>-persistence-connection-pool-admin` | `Opaque` | `username`, `password`: connection pool administrator credentials | Persistence enabled | Coordinate changes with the connection pool. |
| `custom-credentials-iq-db` | `Opaque` | `username`, `password`: IQ database credentials | Persistence enabled AND `networking.dxIqService` nonempty AND `security.iq.customDbSecret` empty | Fixed name (not release-prefixed). If using a custom DB Secret, manage that configured Secret instead. |
| `<release>-core-wps-sofy` | `Opaque` | `username`, `password`: Portal administrator credentials displayed in the SoFy console | Core or DAM enabled AND `global.sofySandboxContext` set | Standard encoding; values correspond to `<release>-core-wps` decoded once. |
| `<release>-core-configwizard-sofy` | `Opaque` | `username`, `password`: Configuration Wizard credentials displayed in the SoFy console | Core enabled AND Configuration Wizard enabled AND `global.sofySandboxContext` set | Standard encoding; values correspond to `<release>-core-configwizard` decoded once. |
| `dx-shared-config-v1` *(Core)* | `Opaque` | With LTPA enabled: `ltpa.version`, `ltpa.realm`, `ltpa.desKey`, `ltpa.privateKey`, `ltpa.publicKey`, `ltpa.password` (shared SSO configuration) | Core enabled AND `incubator.enableConfigurationSharing = true` | Core and WebEngine templates use this same fixed name but are mutually exclusive. Uses `stringData`; supply values directly. |
| `dx-shared-config-v1` *(WebEngine)* | `Opaque` | `ltpa.keys`: LTPA key-file content; `ltpa.keys.password`: key-file password | WebEngine enabled AND `incubator.enableConfigurationSharing = true` AND configured custom LTPA Secret contains nonempty `ltpa.keys` and `password` | Core and WebEngine templates use this same fixed name but are mutually exclusive. Uses `stringData`; source `password` becomes `ltpa.keys.password`. |
| `dx-tls-cert` | `kubernetes.io/tls` | `tls.crt`: TLS certificate chain; `tls.key`: TLS private key | `networking.haproxy.ssl = true` (or Ingress TLS enabled) | Standard Kubernetes TLS Secret for HAProxy/Ingress termination. |

> **Note:** Two DX WebEngine Secrets—`<release>-web-engine-dbdomain` and `<release>-web-engine-dbtype`—do not use Helm `lookup` calls and continue to be rendered by the chart automatically.

#### Creating HCL DX Prerequisite Secrets

Use `kubectl create secret` to provision the required Secrets in your target namespace:

* **Standard-encoded Secret example** (for example, WebEngine admin credentials):

  ```bash
  kubectl create secret generic dx-deployment-web-engine-wps -n dxns \
    --from-literal=username='<webengine-user>' \
    --from-literal=password='<webengine-password>'
  ```

* **Double base64-encoded Secret example** (required for Core WAS, WPS, Config Wizard, and Remote Search Secrets—encode the plaintext value once with `base64` before passing it to `--from-literal`, which Kubernetes base64-encodes a second time in `data`):

  ```bash
  kubectl create secret generic dx-deployment-core-was -n dxns \
    --from-literal=username="$(printf '%s' '<was-user>' | base64 | tr -d '\n')" \
    --from-literal=password="$(printf '%s' '<was-password>' | base64 | tr -d '\n')"
  ```

* **HAProxy / Ingress TLS Secret:**

  ```bash
  kubectl create secret tls dx-tls-cert -n dxns \
    --cert=/path/to/tls.crt \
    --key=/path/to/tls.key
  ```

Repeat the `kubectl create secret generic` command for every applicable Secret listed in the HCL DX table above.

---

### OpenSearch (`hcl-dx-search`) Prerequisite Secrets

OpenSearch must be deployed **after** HCL DX is running and healthy in the target namespace. Replace `<release>` with your OpenSearch Helm release name (for example, `dx-search`).

| Expected Secret Name | Secret Type | Data Keys with Description | Required When / Exact Values Condition | Special Notes |
| :--- | :--- | :--- | :--- | :--- |
| `<release>-search-middleware-admin` | `Opaque` | `username`, `password`: Search administration / OpenSearch administrator credentials *(plus `admin.pem`, `admin-key.pem`, `root-ca.pem` if mounted by middleware)* | `applications.searchMiddleware = true` in the DX Search chart | Coordinate rotation with OpenSearch security configuration. |
| `<release>-search-middleware-push-admin` | `Opaque` | `username`, `password`: content push/indexing credentials *(plus `admin.pem`, `admin-key.pem`, `root-ca.pem` if mounted by middleware)* | `applications.searchMiddleware = true` in the DX Search chart | Must match the DX Deployment DAM push-admin credentials (`<dx-release>-dam-search-middleware-push-admin`). |
| Value of `security.openSearch.adminCertSecret` *(default `search-admin-cert`)* | `Opaque` | `admin.pem`: administrator certificate; `admin-key.pem`: private key; `root-ca.pem`: CA certificate | `applications.openSearch = true` (required externally when GitOps mode skips certificate generation) | PEM data; private key must match certificate. Renew before expiry. |
| Value of `security.openSearch.nodeCertSecret` *(default `search-node-cert`)* | `Opaque` | `node.pem`: node certificate; `node-key.pem`: private key; `root-ca.pem`: CA certificate | `applications.openSearch = true` (required externally when GitOps mode skips certificate generation) | PEM data; private key must match certificate. Include SANs for `*.<namespace>.svc.cluster.local` and `*.<release>-open-search-manager-headless.<namespace>.svc.cluster.local`. |
| Value of `security.openSearch.clientCertSecret` *(default `search-client-cert`)* | `Opaque` | `client.pem`: client certificate; `client-key.pem`: private key; `root-ca.pem`: CA certificate | `applications.openSearch = true` (required externally when GitOps mode skips certificate generation) | PEM data; private key must match certificate. Coordinate trust and renewal with clients. |

#### Creating OpenSearch Prerequisite Secrets

Ensure you have issued valid CA (`ca.crt`), admin (`admin.crt`, `admin.key`), node (`node.crt`, `node.key`), and client certificates whose subjects match your `configuration.openSearch.security.adminDN` setting, then create the five `Opaque` Secrets in your target namespace:

1. **Create the OpenSearch TLS certificate Secrets:**

   ```bash
   kubectl create secret generic search-admin-cert -n dxns \
     --from-file=admin.pem=/path/to/admin.crt \
     --from-file=admin-key.pem=/path/to/admin.key \
     --from-file=root-ca.pem=/path/to/ca.crt

   kubectl create secret generic search-node-cert -n dxns \
     --from-file=node.pem=/path/to/node.crt \
     --from-file=node-key.pem=/path/to/node.key \
     --from-file=root-ca.pem=/path/to/ca.crt

   kubectl create secret generic search-client-cert -n dxns \
     --from-file=client.pem=/path/to/client.crt \
     --from-file=client-key.pem=/path/to/client.key \
     --from-file=root-ca.pem=/path/to/ca.crt
   ```

2. **Create the Search Middleware credential Secrets:**

   ```bash
   kubectl create secret generic dx-search-search-middleware-admin -n dxns \
     --from-file=admin.pem=/path/to/admin.crt \
     --from-file=admin-key.pem=/path/to/admin.key \
     --from-file=root-ca.pem=/path/to/ca.crt \
     --from-literal=username='<search-admin-user>' \
     --from-literal=password='<search-admin-password>'

   kubectl create secret generic dx-search-search-middleware-push-admin -n dxns \
     --from-file=admin.pem=/path/to/admin.crt \
     --from-file=admin-key.pem=/path/to/admin.key \
     --from-file=root-ca.pem=/path/to/ca.crt \
     --from-literal=username='<push-admin-user>' \
     --from-literal=password='<push-admin-password>'
   ```

3. **Verify that all five Secrets exist and have type `Opaque`:**

   ```bash
   kubectl get secret search-admin-cert search-node-cert search-client-cert \
     dx-search-search-middleware-admin dx-search-search-middleware-push-admin -n dxns \
     -o custom-columns=NAME:.metadata.name,TYPE:.type
   ```

---

## Configuration

### Required Helm Values for Offline Rendering

Regardless of which GitOps controller or CI/CD pipeline you use, set the following values in your Helm configuration when rendering offline:

1. **Enable the offline rendering flag** in both `hcl-dx-deployment` and `hcl-dx-search`:
   ```yaml
   global:
     disableHelmLookupFunctions: true
   ```
2. **Explicitly specify container image coordinates:** Define `images.repository`, `images.names`, and `images.tags` for all enabled components.
3. **Explicitly specify networking and protocol settings:** Because HAProxy Service lookups are skipped, explicitly set `networking.core.host` / `networking.webEngine.host` / `networking.addon.host` in `hcl-dx-deployment` and `configuration.searchMiddleware.automatedSetup.haproxyProtocol` (for example, `https`) in `hcl-dx-search`.
4. **Reference external Secrets with empty inline credentials:** Specify the `custom*Secret` fields (such as `security.administration.customSearchAdminSecret` and `security.pushAdministration.customPushAdminSecret` in `hcl-dx-search`) and leave the corresponding inline username/password values as empty strings (`""`).

---

### Example: Deploying HCL DX and OpenSearch with Argo CD

The following steps use **Argo CD** as a reference example. The same Helm values and deployment order apply to other GitOps controllers (such as Flux) or CI/CD pipelines using `helm template` and `kubectl apply`.

#### Step 1: Install and Access Argo CD

1. If Argo CD is not already installed in your cluster, install it in the `argocd` namespace:

   ```bash
   kubectl create namespace argocd
   helm repo add argo https://argoproj.github.io/argo-helm
   helm repo update
   helm install -n argocd argo-cd argo/argo-cd
   ```

2. Confirm Argo CD pods are running, then start a local port-forward to access the UI:

   ```bash
   kubectl -n argocd port-forward svc/argo-cd-argocd-server 8080:80
   ```

3. Retrieve the initial `admin` password:

   ```bash
   kubectl -n argocd get secret argocd-initial-admin-secret \
     -o jsonpath="{.data.password}" | base64 -d; echo
   ```

4. Open `http://localhost:8080` in your browser and sign in with username `admin` and the retrieved password.
5. If your Helm charts are hosted in a private Git repository, add your Git host key under **Settings > Repository Certificates and Known Hosts** and connect the repository under **Settings > Repositories > Connect Repo**.

#### Step 2: Deploy HCL DX (`hcl-dx-deployment`)

1. Create an Argo CD `Application` manifest named `dx-application.yaml` with `global.disableHelmLookupFunctions: true` and your environment's values:

   ```yaml
   apiVersion: argoproj.io/v1alpha1
   kind: Application
   metadata:
     name: dx-deployment
     namespace: argocd
   spec:
     project: default
     destination:
       server: https://kubernetes.default.svc
       namespace: dxns
     source:
       repoURL: <your-git-repo-or-helm-registry-url>
       targetRevision: <your-chart-branch-or-version>
       path: charts/hcl-dx-deployment
       helm:
         valuesObject:
           global:
             disableHelmLookupFunctions: true
           applications:
             core: true       # Set core: false and webEngine: true for DX WebEngine
             webEngine: false
             contentComposer: true
             digitalAssetManagement: true
             haproxy: true
             imageProcessor: true
             licenseManager: true
             openLdap: true
             persistence: true
             remoteSearch: true
             ringApi: true
             runtimeController: true
           images:
             repository: "<your-container-registry>"
             names:
               core: "<core-image-path>"
               webEngine: "<webengine-image-path>"
               # Specify all enabled component image names
             tags:
               core: "<core-image-tag>"
               webEngine: "<webengine-image-tag>"
               # Specify all enabled component image tags
           networking:
             addon:
               host: "<your-dx-hostname>"
               port: 443
               ssl: true
             core:
               host: "<your-dx-hostname>"
               port: 443
               ssl: "true"
             webEngine:
               host: "<your-dx-hostname>"
               port: 443
               ssl: "true"
             haproxy:
               serviceType: LoadBalancer
               ssl: true
             searchMiddlewareService: dx-search-search-middleware-query
           security:
             core:
               customWasSecret: "dx-deployment-core-was"
               customWpsSecret: "dx-deployment-core-wps"
               customConfigWizardSecret: "dx-deployment-core-configwizard"
               wasUser: ""
               wasPassword: ""
               wpsUser: ""
               wpsPassword: ""
               configWizardUser: ""
               configWizardPassword: ""
             webEngine:
               customWebEngineSecret: "dx-deployment-web-engine-wps"
               webEngineUser: ""
               webEnginePassword: ""
             # Configure remaining security.* and volumes.* sections for your environment
   ```

2. Apply the `Application` manifest to the `argocd` namespace:

   ```bash
   kubectl apply -f dx-application.yaml -n argocd
   ```

3. In the Argo CD UI, open `dx-deployment` and click **Sync > Synchronize**.
4. Wait for the application to reach **Synced** and **Healthy** status, and confirm all DX pods are running:

   ```bash
   kubectl get pods -n dxns -l app=dx-deployment
   ```

> **Troubleshooting (DX Core Config Wizard Credentials):** If a re-deployment against a reused PersistentVolume reports *"Neither the new nor previous Config Wizard Admin credentials in the Kubernetes secrets are valid"*, scale down Core, remove the stale profile PVC/PV, and resync:
>
> ```bash
> NS=dxns
> PV=$(kubectl get pvc dx-deployment-core-profile -n "$NS" -o jsonpath='{.spec.volumeName}')
> [ -n "$PV" ] && kubectl scale statefulset/dx-deployment-core -n "$NS" --replicas=0 \
>   && kubectl delete pvc dx-deployment-core-profile -n "$NS" --wait=true \
>   && kubectl delete pv "$PV" --ignore-not-found
> ```

#### Step 3: Deploy OpenSearch (`hcl-dx-search`)

Deploy OpenSearch as a separate `Application` after HCL DX is running and healthy.

1. Create `dx-search-application.yaml`. For `aclLookupHost`, use `http://dx-deployment-core:10039` for **DX Core** or `http://dx-deployment-web-engine:9080` for **DX WebEngine**:

   ```yaml
   apiVersion: argoproj.io/v1alpha1
   kind: Application
   metadata:
     name: dx-search
     namespace: argocd
   spec:
     project: default
     destination:
       server: https://kubernetes.default.svc
       namespace: dxns
     syncPolicy:
       syncOptions:
         - CreateNamespace=true
     source:
       repoURL: <your-git-repo-or-helm-registry-url>
       targetRevision: <your-chart-branch-or-version>
       path: charts/hcl-dx-search
       helm:
         releaseName: dx-search
         values: |
           global:
             disableHelmLookupFunctions: true
           deploymentReleaseName: "dx-deployment"
           applications:
             openSearch: true
             searchMiddleware: true
             fileProcessor: true
           images:
             repository: "<your-container-registry>"
             pullPolicy: "IfNotPresent"
             names:
               openSearch: "<opensearch-image-name>"
               searchMiddleware: "<search-middleware-image-name>"
               fileProcessor: "<file-processor-image-name>"
             tags:
               openSearch: "<opensearch-image-tag>"
               searchMiddleware: "<search-middleware-image-tag>"
               fileProcessor: "<file-processor-image-tag>"
           security:
             administration:
               customSearchAdminSecret: "dx-search-search-middleware-admin"
               username: ""
               password: ""
             pushAdministration:
               customPushAdminSecret: "dx-search-search-middleware-push-admin"
               username: ""
               password: ""
           configuration:
             openSearch:
               jvmOptionsManager: "-Xmx2048M -Xms2048M"
               security:
                 adminDN: "CN=admin,OU=DX,O=HCL,C=US;CN=opensearch-client,OU=DX,O=HCL,C=US"
             searchMiddleware:
               host: "<your-dx-hostname>"
               port: 443
               ssl: true
               version: v2
               automatedSetup:
                 haproxyProtocol: https
                 dxDeploymentName: "dx-deployment"
                 # For DX Core use http://dx-deployment-core:10039
                 # For DX WebEngine use http://dx-deployment-web-engine:9080
                 digitalAssetManagement:
                   aclLookupHost: "http://dx-deployment-core:10039"
                   enabled: true
                 wcm:
                   aclLookupHost: "http://dx-deployment-core:10039"
                   enabled: true
                 jcr:
                   aclLookupHost: "http://dx-deployment-core:10039"
                   enabled: true
                 portal:
                   aclLookupHost: "http://dx-deployment-core:10039"
                   enabled: true
           volumes:
             openSearchManager:
               data:
                 requests:
                   storage: 1Gi
                 storageClassName: "<your-storage-class>"
   ```

2. Apply the `Application` manifest and sync `dx-search` in the Argo CD UI:

   ```bash
   kubectl apply -f dx-search-application.yaml -n argocd
   ```

3. Verify that all OpenSearch pods are running and Search Middleware is connected to OpenSearch Manager:

   ```bash
   kubectl get pods -n dxns -l app=dx-search
   kubectl logs -n dxns -l app=dx-search,component=search-middleware -f | grep -i "connected\|listening"
   ```

---

### Verifying Your GitOps Deployment

After syncing both applications, run the following checks to confirm offline rendering and Secret preservation:

1. **Verify externally managed Secrets are not overwritten:** Record the SHA-256 hash of each externally managed Secret's `.data` field before and after syncing (without exposing secret values):

   ```bash
   kubectl get secret <secret-name> -n dxns -o json | jq -S '.data' | sha256sum
   ```

   Identical hashes before and after sync confirm your GitOps controller did not overwrite externally managed Secret data.
2. **Verify reconciliation stability:** Trigger consecutive refreshes or syncs in your GitOps controller and confirm both applications remain **Synced** and **Healthy** with no diff on TLS or credential Secrets.