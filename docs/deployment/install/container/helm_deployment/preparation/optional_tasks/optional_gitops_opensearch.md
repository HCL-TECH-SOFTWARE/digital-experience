# Deploying OpenSearch using GitOps

This topic describes how to deploy OpenSearch and Search Middleware by using GitOps. The `hcl-dx-search` Helm chart deploys both components. GitOps controllers render the chart offline, so you create the required Secrets and set the Helm values explicitly.

## Prerequisite

Ensure that HCL Digital Experience (DX) is running and healthy in the target namespace. For more information about the GitOps background, prerequisites, and required Helm values, refer to [Deploying DX using GitOps](../../gitops_dx_deployment.md).

## Secret requirements

The following table lists the Secrets that the `hcl-dx-search` chart expects when `global.disableHelmLookupFunctions` is `true`. In the table, `<release>` is the OpenSearch Helm release name (for example, `dx-search`).

| Expected Secret name {: style="width: 20%;"}| Secret type {: style="width: 8%;"}| Data keys {: style="width: 24%;"}| Condition {: style="width: 30%;"}| Notes {: style="width: 18%;"}|
|:-----|:-----|:-----|:-----|:-----|
| `<release>-search-middleware-admin` | `Opaque` | - `username`: Search administrator username <br> - `password`: Search administrator password | `applications.searchMiddleware` is `true`. | If Search Middleware mounts the certificates, the Secret also contains `admin.pem`, `admin-key.pem`, and `root-ca.pem`. |
| `<release>-search-middleware-push-admin` | `Opaque` | - `username`: Content push and indexing administrator username <br> - `password`: Content push and indexing administrator password | `applications.searchMiddleware` is `true`. | If Search Middleware mounts the certificates, the Secret also contains `admin.pem`, `admin-key.pem`, and `root-ca.pem`. |
| `search-admin-cert` | `Opaque` | - `admin.pem`: Administrator certificate <br> - `admin-key.pem`: Administrator private key <br> - `root-ca.pem`: Certificate authority (CA) certificate | `applications.openSearch` is `true`. | This is the default name. To use a different name, set `security.openSearch.adminCertSecret`. GitOps mode skips certificate generation, so create this Secret externally. |
| `search-node-cert` | `Opaque` | - `node.pem`: Node certificate <br> - `node-key.pem`: Node private key <br> - `root-ca.pem`: CA certificate | `applications.openSearch` is `true`. | This is the default name. To use a different name, set `security.openSearch.nodeCertSecret`. GitOps mode skips certificate generation, so create this Secret externally. |
| `search-client-cert` | `Opaque` | - `client.pem`: Client certificate <br> - `client-key.pem`: Client private key <br> - `root-ca.pem`: CA certificate | `applications.openSearch` is `true`. | This is the default name. To use a different name, set `security.openSearch.clientCertSecret`. GitOps mode skips certificate generation, so create this Secret externally. |

## Creating the required Secrets

To create the required Secrets in your target namespace, complete the following steps:

1. Ensure that you have issued the following valid certificates and keys:

    - CA certificate: `ca.crt`
    - Admin certificate and key: `admin.crt` and `admin.key`
    - Node certificate and key: `node.crt` and `node.key`
    - Client certificate and key: `client.crt` and `client.key`

    The certificate subjects must match your `configuration.openSearch.security.adminDN` setting.

2. Create the OpenSearch Transport Layer Security (TLS) certificate Secrets:

    ```bash
    kubectl create secret generic search-admin-cert -n <namespace> \
      --from-file=admin.pem=/path/to/admin.crt \
      --from-file=admin-key.pem=/path/to/admin.key \
      --from-file=root-ca.pem=/path/to/ca.crt

    kubectl create secret generic search-node-cert -n <namespace> \
      --from-file=node.pem=/path/to/node.crt \
      --from-file=node-key.pem=/path/to/node.key \
      --from-file=root-ca.pem=/path/to/ca.crt

    kubectl create secret generic search-client-cert -n <namespace> \
      --from-file=client.pem=/path/to/client.crt \
      --from-file=client-key.pem=/path/to/client.key \
      --from-file=root-ca.pem=/path/to/ca.crt
    ```

    `<namespace>`: The namespace where DX and OpenSearch are deployed.

3. Create the Search Middleware credential Secrets:

    ```bash
    kubectl create secret generic dx-search-search-middleware-admin -n <namespace> \
      --from-file=admin.pem=/path/to/admin.crt \
      --from-file=admin-key.pem=/path/to/admin.key \
      --from-file=root-ca.pem=/path/to/ca.crt \
      --from-literal=username='<search-admin-user>' \
      --from-literal=password='<search-admin-password>'

    kubectl create secret generic dx-search-search-middleware-push-admin -n <namespace> \
      --from-file=admin.pem=/path/to/admin.crt \
      --from-file=admin-key.pem=/path/to/admin.key \
      --from-file=root-ca.pem=/path/to/ca.crt \
      --from-literal=username='<push-admin-user>' \
      --from-literal=password='<push-admin-password>'
    ```

    - `<search-admin-user>`: The Search administrator username.
    - `<search-admin-password>`: The Search administrator password.
    - `<push-admin-user>`: The content push and indexing administrator username.
    - `<push-admin-password>`: The content push and indexing administrator password.

4. Confirm that all five Secrets exist and have the type `Opaque`:

    ```bash
    kubectl get secret search-admin-cert search-node-cert search-client-cert \
      dx-search-search-middleware-admin dx-search-search-middleware-push-admin -n <namespace> \
      -o custom-columns=NAME:.metadata.name,TYPE:.type
    ```

## Deploying OpenSearch with Argo CD

Deploy OpenSearch as a separate Argo CD `Application`.

1. Create an Argo CD `Application` manifest named `dx-search-application.yaml` that sets `global.disableHelmLookupFunctions` to `true` and contains your environment's values:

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
        namespace: <namespace>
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

    - `<namespace>`: The namespace where DX and OpenSearch are deployed.
    - `<your-git-repo-or-helm-registry-url>`: The URL of the Git repository or Helm registry that hosts the charts.
    - `<your-chart-branch-or-version>`: The chart branch or version to deploy.
    - `<your-container-registry>`: The container registry that hosts the OpenSearch images.
    - `<opensearch-image-name>`: The name of the OpenSearch image in your container registry.
    - `<search-middleware-image-name>`: The name of the Search Middleware image in your container registry.
    - `<file-processor-image-name>`: The name of the File Processor image in your container registry.
    - `<opensearch-image-tag>`: The tag of the OpenSearch image.
    - `<search-middleware-image-tag>`: The tag of the Search Middleware image.
    - `<file-processor-image-tag>`: The tag of the File Processor image.
    - `<your-dx-hostname>`: The hostname that users use to access DX.
    - `<your-storage-class>`: The storage class for the OpenSearch Manager data volume.

2. Apply the `Application` manifest to the `argocd` namespace:

    ```bash
    kubectl apply -f dx-search-application.yaml -n argocd
    ```

3. In the Argo CD UI, open `dx-search`, and then select **Sync > Synchronize**.

4. After the application shows **Synced** and **Healthy**, confirm that all OpenSearch pods are running and that Search Middleware is connected to OpenSearch Manager:

    ```bash
    kubectl get pods -n <namespace> -l app=dx-search
    kubectl logs -n <namespace> -l app=dx-search,component=search-middleware -f | grep -i "connected\|listening"
    ```
