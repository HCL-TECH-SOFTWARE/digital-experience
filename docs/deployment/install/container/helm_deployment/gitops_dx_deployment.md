# Deploying DX using GitOps

This topic describes how to deploy HCL Digital Experience (DX) by using GitOps.

GitOps manages Kubernetes applications by storing the desired state in version control, which acts as the single source of truth. A controller, such as Argo CD, Carvel `kapp-controller`, or a continuous integration (CI) or continuous delivery (CD) pipeline, then reconciles the cluster with that declared state.

Many GitOps controllers render Helm charts offline by using `helm template` instead of running `helm install` or `helm upgrade` against a live Kubernetes cluster. Because `helm template` has no live cluster access, Helm `lookup` calls return empty results. In a standard chart run, this causes render-time validation failures, overwrites externally managed Secrets with empty values, and triggers non-deterministic certificate regeneration in OpenSearch.

!!!note
    OpenSearch is optional, and DX runs fully without it. If you deploy OpenSearch by using GitOps, complete this topic first, and then deploy OpenSearch. For more information, refer to [Deploying OpenSearch using GitOps](preparation/optional_tasks/optional_gitops_opensearch.md).

## Enabling offline rendering

Both the DX Helm chart (`hcl-dx-deployment`) and the OpenSearch and Search Middleware Helm chart (`hcl-dx-search`) provide the `global.disableHelmLookupFunctions` flag to support GitOps and offline Helm rendering:

```yaml
global:
  # Set to true when rendering without a live Kubernetes cluster (for example, Argo CD or Carvel kapp-controller).
  # Disables Helm lookup calls, live-cluster validations, and lookup-dependent
  # resource generation. Prerequisite Secrets and certificates must be managed externally.
  disableHelmLookupFunctions: false
```

- The flag defaults to `false`, so standard `helm install` and `helm upgrade` deployments keep their existing behavior.
- When you set the flag to `true`, the charts skip rendering lookup-dependent Secrets and auto-generated OpenSearch Transport Layer Security (TLS) certificates. This prevents GitOps controllers from overwriting externally managed credentials and causing reconciliation drift. Before you sync, provision and manage these Secrets externally.
- Because offline rendering bypasses live-cluster checks, manifest rendering and synchronization can succeed even if a required Secret is missing or misconfigured. Missing prerequisites show up at runtime (for example, pods entering `CreateContainerConfigError` or `CrashLoopBackOff`). To catch missing Secrets earlier, consider adding pre-flight checks to your CI or CD pipeline, controller pre-sync hooks, or policy engines such as Open Policy Agent (OPA) Gatekeeper or Kyverno.

## Prerequisites

Before you deploy DX with offline rendering enabled, complete the following prerequisites:

- Ensure a GitOps controller (for example, Argo CD or Carvel `kapp-controller`) is running in your cluster and is connected to the Git repository or Helm registry that hosts your DX chart.
- Prepare the target namespace:

    1. Create the target namespace for DX and [OpenSearch](preparation/optional_tasks/optional_gitops_opensearch.md):

        ```bash
        kubectl create namespace <namespace>
        ```

        `<namespace>`: The namespace for your DX and OpenSearch deployments.

    2. Provision all required prerequisite Secrets in the target namespace before your GitOps controller syncs the deployment.

        !!!important
            - Do not commit plaintext credentials, API keys, or private TLS keys to Git. Use a Kubernetes-native secrets manager (such as External Secrets Operator, Sealed Secrets, or HashiCorp Vault) or create the Secrets directly in the cluster by using `kubectl`.
            - Workloads mount and reference Secrets using the chart's standard naming conventions. When `global.disableHelmLookupFunctions` is set to `true`, the chart bypasses custom-secret lookup fields in your Helm values. The Secrets that you manage externally must match the exact Secret name, type, encoding, and data keys in the following table.

### Secret requirements

The following table lists the Secrets that the `hcl-dx-deployment` chart expects when `global.disableHelmLookupFunctions` is `true`. In the table, `<release>` is the Helm release name (for example, `dx-deployment`).

| Expected Secret name {: style="width: 20%;"}| Secret type {: style="width: 7%;"}| Data keys {: style="width: 20%;"}| Condition {: style="width: 43%;"}| Notes {: style="width: 10%;"}|
|:-----|:-----|:-----|:-----|:-----|
| `<release>-core-was` | `Opaque` | - `username`: WebSphere administrator username <br> - `password`: WebSphere administrator password | Core is enabled (`applications.core` is `true`). | Both keys require double base64 encoding. |
| `<release>-core-wps` | `Opaque` | - `username`: Portal administrator username <br> - `password`: Portal administrator password | Core is enabled (`applications.core` is `true`), or Digital Asset Management (DAM) is enabled (`applications.digitalAssetManagement` is `true`). | Both keys require double base64 encoding. |
| `<release>-core-was-previous-value` | `Opaque` | - `username`: Previous WebSphere administrator username <br> - `password`: Previous WebSphere administrator password | Core is enabled (`applications.core` is `true`). | Both keys require double base64 encoding. |
| `<release>-core-configwizard` | `Opaque` | - `username`: Configuration Wizard username <br> - `password`: Configuration Wizard password | Core is enabled (`applications.core` is `true`), and the Configuration Wizard is enabled (`configuration.core.tuning.configWizard` is `true`). | Both keys require double base64 encoding. |
| `<release>-core-configwizard-previous-value` | `Opaque` | - `username`: Previous Configuration Wizard username <br> - `password`: Previous Configuration Wizard password | Core is enabled (`applications.core` is `true`), and the Configuration Wizard is enabled (`configuration.core.tuning.configWizard` is `true`). | Both keys require double base64 encoding. |
| `<release>-core-ldap` | `Opaque` | - `bindUser`: Lightweight Directory Access Protocol (LDAP) bind identity or distinguished name (DN) <br> - `bindPassword`: LDAP bind password | Core is enabled (`applications.core` is `true`), and `configuration.core.ldap.type` is `dx` or `other`. | — |
| `<release>-core-ltpa` | `Opaque` | - `ltpa.version`: Lightweight Third-Party Authentication (LTPA) token version <br> - `ltpa.realm`: LTPA realm name <br> - `ltpa.desKey`: Triple Data Encryption Standard (3DES) encryption key <br> - `ltpa.privateKey`: Private key for LTPA token signing <br> - `ltpa.publicKey`: Public key for LTPA token verification <br> - `ltpa.password`: Password for LTPA key protection | Core is enabled (`applications.core` is `true`), and LTPA is enabled (`configuration.core.ltpa.enabled` is `true`). | Only `ltpa.password` requires double base64 encoding. |
| `<release>-core-content-ai` | `Opaque` | `apiKey`: API key for the content AI provider | Core is enabled (`applications.core` is `true`). | — |
| `<release>-remote-search-was` | `Opaque` | - `username`: WebSphere administrator username <br> - `password`: WebSphere administrator password | Remote Search is enabled (`applications.remoteSearch` is `true`). | Both keys require double base64 encoding. |
| `<release>-remote-search-was-previous-value` | `Opaque` | - `username`: Previous WebSphere administrator username <br> - `password`: Previous WebSphere administrator password | Remote Search is enabled (`applications.remoteSearch` is `true`). | Both keys require double base64 encoding. |
| `<release>-open-ldap-admin` | `Opaque` | - `username`: OpenLDAP administrator username <br> - `password`: OpenLDAP administrator password | OpenLDAP is enabled (`applications.openLdap` is `true`) or `configuration.core.ldap.type` is `dx`. | — |
| `<release>-image-processor-authentication` | `Opaque` | `authenticationKey`: Key that authenticates calls to the Image Processor API | Image Processor is enabled (`applications.imageProcessor` is `true`), or Digital Asset Management is enabled (`applications.digitalAssetManagement` is `true`). | — |
| `<release>-dam-plugin-google-vision-authentication` | `Opaque` | - `authenticationKey`: Plugin API key <br> - `apiKey`: Google Vision API key | The Google Vision DAM plugin is enabled (`applications.damPluginGoogleVision` is `true`). | — |
| `<release>-dam-plugin-kaltura-authentication` | `Opaque` | - `authenticationKey`: Plugin API key <br> - `secretKey`: Key for the external Kaltura service | The Kaltura DAM plugin is enabled (`applications.damPluginKaltura` is `true`). | — |
| `<release>-dam-search-middleware-push-admin` | `Opaque` | - `username`: Content push or indexing administrator username <br> - `password`: Content push or indexing administrator password | Search Middleware is enabled (`configuration.searchMiddleware.enabled` is `true`), and DAM indexing is enabled (`configuration.searchMiddleware.damIndexing` is `true`). | — |
| `<release>-persistence-user` | `Opaque` | - `username`: Database access username used by DAM <br> - `password`: Database access password used by DAM | One or more of the following is true: <br> - `applications.persistence` is `true` <br> - `applications.digitalAssetManagement` is `true` <br> and `configuration.persistence.host` is empty <br> - `networking.dxIqService` is not empty <br> and `configuration.persistence.host` is empty <br> - `configuration.persistence.host` is not empty | — |
| `<release>-persistence-user-previous-value` | `Opaque` | - `username`: Previous database access username <br> - `password`: Previous database access password | One or more of the following is true: <br> - `applications.persistence` is `true` <br> - `applications.digitalAssetManagement` is `true` <br> and `configuration.persistence.host` is empty <br> - `networking.dxIqService` is not empty <br> and `configuration.persistence.host` is empty | — |
| `<release>-persistence-dam-user` | `Opaque` | - `username`: DAM migration username <br> - `password`: DAM migration password | One or more of the following is true: <br> - `applications.persistence` is `true` <br> - `applications.digitalAssetManagement` is `true` <br> and `configuration.persistence.host` is empty <br> - `networking.dxIqService` is not empty <br> and `configuration.persistence.host` is empty <br> - `configuration.persistence.host` is not empty | — |
| `<release>-persistence-dam-user-previous-value` | `Opaque` | - `username`: Previous DAM migration username <br> - `password`: Previous DAM migration password | One or more of the following is true: <br> - `applications.persistence` is `true` <br> - `applications.digitalAssetManagement` is `true` <br> and `configuration.persistence.host` is empty <br> - `networking.dxIqService` is not empty <br> and `configuration.persistence.host` is empty <br> - `configuration.persistence.host` is not empty | — |
| `<release>-persistence-replication` | `Opaque` | - `username`: Database replication username <br> - `password`: Database replication password | One or more of the following is true: <br> - `applications.persistence` is `true` <br> - `applications.digitalAssetManagement` is `true` <br> and `configuration.persistence.host` is empty <br> - `networking.dxIqService` is not empty <br> and `configuration.persistence.host` is empty | — |
| `<release>-persistence-replication-previous-value` | `Opaque` | - `username`: Previous replication username <br> - `password`: Previous replication password | One or more of the following is true: <br> - `applications.persistence` is `true` <br> - `applications.digitalAssetManagement` is `true` <br> and `configuration.persistence.host` is empty <br> - `networking.dxIqService` is not empty <br> and `configuration.persistence.host` is empty | — |
| `<release>-persistence-connection-pool-admin` | `Opaque` | - `username`: Connection pool administrator username <br> - `password`: Connection pool administrator password | One or more of the following is true: <br> - `applications.persistence` is `true` <br> - `applications.digitalAssetManagement` is `true` <br> and `configuration.persistence.host` is empty <br> - `networking.dxIqService` is not empty <br> and `configuration.persistence.host` is empty | — |
| `custom-credentials-iq-db` | `Opaque` | - `username`: DX IQ database username <br> - `password`: DX IQ database password | `networking.dxIqService` is not empty, `security.iq.customDbSecret` is empty, and one or more of the following is true: <br> - `applications.persistence` is `true` <br> - `applications.digitalAssetManagement` is `true` <br> and `configuration.persistence.host` is empty <br> - `networking.dxIqService` is not empty <br> and `configuration.persistence.host` is empty | — |
| `<release>-core-wps-sofy` | `Opaque` | - `username`: Portal administrator username displayed in the SoFy console <br> - `password`: Portal administrator password displayed in the SoFy console | Core or Digital Asset Management is enabled (`applications.core` or `applications.digitalAssetManagement` is `true`), and `global.sofySandboxContext` is set. | — |
| `<release>-core-configwizard-sofy` | `Opaque` | - `username`: Configuration Wizard username displayed in the SoFy console <br> - `password`: Configuration Wizard password displayed in the SoFy console | Core is enabled (`applications.core` is `true`), the Configuration Wizard is enabled (`configuration.core.tuning.configWizard` is `true`), and `global.sofySandboxContext` is set. | — |
| `dx-shared-config-v1` | `Opaque` | - `ltpa.version`: LTPA token version <br> - `ltpa.realm`: LTPA realm name <br> - `ltpa.desKey`: 3DES encryption key <br> - `ltpa.privateKey`: Private key for LTPA token signing <br> - `ltpa.publicKey`: Public key for LTPA token verification <br> - `ltpa.password`: Password for LTPA key protection | Core is enabled (`applications.core` is `true`), and `incubator.enableConfigurationSharing` is `true`. | With LTPA enabled, these keys provide the shared SSO configuration. |

### Creating the required Secrets

- To create a standard-encoded Secret, such as the Core LDAP bind credentials:

    ```bash
    kubectl create secret generic dx-deployment-core-ldap -n <namespace> \
      --from-literal=bindUser='<ldap-bind-user>' \
      --from-literal=bindPassword='<ldap-bind-password>'
    ```

- To create a double base64-encoded Secret, which the Core WebSphere Application Server (WAS), WebSphere Portal Server (WPS), Config Wizard, and Remote Search Secrets require:

    ```bash
    kubectl create secret generic dx-deployment-core-was -n <namespace> \
      --from-literal=username="$(printf '%s' '<was-user>' | base64 | tr -d '\n')" \
      --from-literal=password="$(printf '%s' '<was-password>' | base64 | tr -d '\n')"
    ```

    The command encodes each value once with `base64` before it passes the value to `--from-literal`. Kubernetes then encodes it a second time in `data`.

- To create the TLS Secret, which HAProxy and Ingress require:

    ```bash
    kubectl create secret tls dx-tls-cert -n <namespace> \
      --cert=/path/to/tls.crt \
      --key=/path/to/tls.key
    ```

    !!!note
        The Helm chart does not create this Secret, and `global.disableHelmLookupFunctions` does not affect it.

    Create this Secret when HAProxy Secure Sockets Layer (SSL) is enabled (`networking.haproxy.ssl` is `true`) or when your Ingress resource lists it in `spec.tls[].secretName`. The default name is `dx-tls-cert`. To use a different name, set `networking.tlsCertSecret`.

Repeat the `kubectl create secret` command for each applicable Secret in the [Secret requirements](#secret-requirements) table.

## Setting the required Helm values

Regardless of which GitOps controller or CI or CD pipeline you use, set all of the following values in your Helm configuration when you render offline:

- Set the offline rendering flag in both `hcl-dx-deployment` and `hcl-dx-search`:

    ```yaml
    global:
      disableHelmLookupFunctions: true
    ```

- Define `images.repository`, `images.names`, and `images.tags` for all enabled components.
- Set the following networking and protocol values explicitly. The chart skips HAProxy Service lookups.
    - Set the host for each enabled component (`networking.core.host` or `networking.addon.host`) in `hcl-dx-deployment`.
    - Set `configuration.searchMiddleware.automatedSetup.haproxyProtocol` (for example, `https`) in `hcl-dx-search`.

## Deploying DX with Argo CD

The following steps use Argo CD as a reference example. The same Helm values and deployment order apply to other offline-rendering GitOps controllers (such as Carvel `kapp-controller`) and to CI or CD pipelines that use `helm template` and `kubectl apply`.

1. Create an Argo CD `Application` manifest named `dx-application.yaml` that sets `global.disableHelmLookupFunctions` to `true` and contains your environment's values:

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
        namespace: <namespace>
      source:
        repoURL: <your-git-repo-or-helm-registry-url>
        targetRevision: <your-chart-branch-or-version>
        path: charts/hcl-dx-deployment
        helm:
          valuesObject:
            global:
              disableHelmLookupFunctions: true
            applications:
              core: true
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
                # Specify all enabled component image names
              tags:
                core: "<core-image-tag>"
                # Specify all enabled component image tags
            networking:
              addon:
                host: "<your-dx-hostname>"
                port: 443
                ssl: true
              core:
                host: "<your-dx-hostname>"
                port: 443
                ssl: true
              haproxy:
                serviceType: LoadBalancer
                ssl: true
              searchMiddlewareService: dx-search-search-middleware-query # Optional: set only if deploying OpenSearch
            # Configure remaining volumes.* and component settings for your environment
    ```

    - `<your-git-repo-or-helm-registry-url>`: The URL of the Git repository or Helm registry that hosts the charts.
    - `<your-chart-branch-or-version>`: The chart branch or version to deploy.
    - `<your-container-registry>`: The container registry that hosts the DX images.
    - `<core-image-path>`: The path of the Core image in your container registry.
    - `<core-image-tag>`: The tag of the Core image.
    - `<your-dx-hostname>`: The hostname that users use to access DX.

2. Apply the `Application` manifest to the `argocd` namespace:

    ```bash
    kubectl apply -f dx-application.yaml -n argocd
    ```

3. In the Argo CD UI, open `dx-deployment`, and then select **Sync > Synchronize**.

4. After the application shows **Synced** and **Healthy**, confirm that all DX pods are running:

    ```bash
    kubectl get pods -n <namespace> -l app=dx-deployment
    ```

### Resolving Config Wizard credential errors

If a redeployment against a reused PersistentVolume (PV) reports "Neither the new nor previous Config Wizard Admin credentials in the Kubernetes secrets are valid", remove the stale profile PersistentVolumeClaim (PVC) and PV, and then resync the application.

1. Scale down Core, and then remove the stale profile PVC and PV:

    ```bash
    NS=<namespace>
    PV=$(kubectl get pvc dx-deployment-core-profile -n "$NS" -o jsonpath='{.spec.volumeName}')
    [ -n "$PV" ] && kubectl scale statefulset/dx-deployment-core -n "$NS" --replicas=0 \
      && kubectl delete pvc dx-deployment-core-profile -n "$NS" --wait=true \
      && kubectl delete pv "$PV" --ignore-not-found
    ```

2. In the Argo CD UI, open `dx-deployment`, and then select **Sync > Synchronize**.

## Verifying the GitOps deployment

After you sync your applications, run the following checks to confirm offline rendering and Secret preservation:

- Record the SHA-256 hash of each externally managed Secret's `.data` field before and after syncing, without exposing the Secret values:

    ```bash
    kubectl get secret <secret-name> -n <namespace> -o json | jq -S '.data' | sha256sum
    ```

    `<secret-name>`: The name of the externally managed Secret.

    Identical hashes confirm that your GitOps controller did not overwrite externally managed Secret data.

- Trigger consecutive refreshes or syncs in your GitOps controller, and confirm that your applications remain **Synced** and **Healthy** with no diff on TLS or credential Secrets.

## Next step

After DX is running and healthy, you can deploy OpenSearch. For more information, refer to [Deploying OpenSearch using GitOps](preparation/optional_tasks/optional_gitops_opensearch.md).
