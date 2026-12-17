# Updating DX IQ

This section explains how to update HCL Digital Experience (DX) IQ and its integration with a DX container deployment using Helm.

!!! important
    - DX IQ is deployed with the separate `hcl-dx-iq` Helm chart. The DX integration is configured with the `hcl-dx-deployment` Helm chart. Update the DX IQ chart and the DX chart independently.
    - DX IQ and DX do not need to be on the same version. The supported version difference is up to two releases in either direction, and versions more than two releases apart are not supported.

## Prerequisites

- Obtain the `hcl-dx-iq` Helm chart for the DX IQ version you want to upgrade to. The chart provides the corresponding DX IQ images. For more information on the Helm chart and DX IQ version, refer to [Installing DX IQ](installation/index.md) and [Downloading and deploying HCL products from a Harbor Repository](../../get_started/download/harbor_container_registry.md){target="_blank"}.
- Confirm that the DX IQ and DX versions are no more than two releases apart. For more information, refer to [Cross-version support](#cross-version-support):

    1. List the Helm releases in the namespace:

        ```bash
        helm list --namespace <DX_NAMESPACE>
        ```

        - `<DX_NAMESPACE>`: The namespace of the DX deployment (for example, `dxns`).

    2. Use the [Helm chart and CF versions](../../get_started/download/harbor_container_registry.md#helm-chart-and-cf-versions) table to identify the CF version associated with each chart version.

    3. Confirm that the target DX IQ chart is available in your repository. For instructions, refer to [Deploying the DX IQ backend components](../../deployment/install/container/helm_deployment/preparation/optional_tasks/optional_deploy_iq_services.md#locating-the-latest-helm-chart-and-images).

- Back up DX IQ data and the database associated with the Core deployment before applying an update. For more information, refer to [Backing up and restoring data](installation/backup-restore.md).

!!! note
    Keep all existing deployment settings in your `custom-iq-values.yaml` file. An upgrade applies the values supplied with the command and can overwrite settings that are omitted or changed.

### Cross-version support

DX IQ and DX Core are delivered through separate Helm charts and can be upgraded independently. To support this deployment model, DX IQ and DX Core support each other within a two cumulative fix (CF) release window (the current release and the two preceding releases). This support applies to both DX Core and DX Compose (WebEngine) deployments.

The DX Model Context Protocol (MCP) Server detects the underlying DX Core version and uses a tools matrix to expose only the MCP tools supported by that version. This enables a DX IQ deployment to adapt its available operations to the connected DX Core version. The DX IQ user interface also resolves web component interface-property changes across supported versions. This supports adding, renaming, and removing properties when the UI and DX Core versions differ.

!!! important
    Keep the DX IQ and DX Core versions within two CF releases of each other. Combinations outside this n-2 support window are not supported.

## Recovering missing values files

If the original values files were not received or are no longer available, retrieve the current values stored in the DX IQ Helm release before upgrading:

```bash
helm get values <IQ_RELEASE_NAME> --namespace <DX_NAMESPACE> --all > current-iq-values.yaml
```

- `<IQ_RELEASE_NAME>`: The DX IQ Helm release name (for example, `dx-iq`).
- `<DX_NAMESPACE>`: The Kubernetes namespace where DX is deployed (for example, `dxns`).

- Review and update this file rather than starting with an empty values file.
- Preserve environment-specific settings, credentials references, networking, database, image, and storage values.
- Redact secrets before sharing the file.

## Updating the DX IQ chart

1. Update your `custom-iq-values.yaml` file with the supported DX IQ chart configuration.

    !!!note
        Do not change DX IQ image tags. The selected chart supplies the compatible images.

2. Upgrade the separate DX IQ release:

    ```bash
    helm upgrade <IQ_RELEASE_NAME> \
      <IQ_CHART_URL_OR_PATH> \
      --namespace <DX_NAMESPACE> \
      --values custom-iq-values.yaml
    ```

    - `<IQ_RELEASE_NAME>`: The DX IQ Helm release name (for example, `dx-iq`).
    - `<IQ_CHART_URL_OR_PATH>`: The location of the DX IQ Helm chart package.
    - `<DX_NAMESPACE>`: The Kubernetes namespace where DX is deployed (for example, `dxns`).

3. Verify both DX IQ services:

    ```bash
    helm status <IQ_RELEASE_NAME> --namespace <DX_NAMESPACE>
    kubectl rollout status deployment/<IQ_RELEASE_NAME>-integrator --namespace <DX_NAMESPACE>
    kubectl rollout status deployment/<IQ_RELEASE_NAME>-mcp-server --namespace <DX_NAMESPACE>
    ```

## Verifying the DX IQ deployment

1. After the upgrade, confirm that the DX IQ services are healthy and responding:

    ```bash
    helm status <IQ_RELEASE_NAME> --namespace <DX_NAMESPACE>
    kubectl rollout status deployment/<IQ_RELEASE_NAME>-integrator --namespace <DX_NAMESPACE>
    kubectl rollout status deployment/<IQ_RELEASE_NAME>-mcp-server --namespace <DX_NAMESPACE>
    ```

    - `<IQ_RELEASE_NAME>`: The DX IQ Helm release name (for example, `dx-iq`).
    - `<DX_NAMESPACE>`: The Kubernetes namespace where DX is deployed (for example, `dxns`).

2. Confirm that DX IQ opens, connects to the backend, and returns a response.

???+ info "Related information"
    - [Installing DX IQ](installation/index.md)
    - [Enabling DX IQ](enable.md)
    - [Upgrading Helm Deployment](../../deployment/install/container/helm_deployment/update_helm_deployment.md)
    - [Core container version-to-version upgrade](../../deployment/manage/container_configuration/core_interactions_kubernetes.md)
    - [Troubleshooting DX IQ](./troubleshooting.md)
