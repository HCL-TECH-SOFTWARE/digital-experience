# Enabling DX IQ

This section provides instructions for enabling and configuring the HCL Digital Experience (DX) IQ assistant integration within your DX environment.

## Overview

DX IQ is an AI-powered assistant integrated into DX. It is delivered as a containerized microservice (`<IQ_RELEASE_NAME>-integrator`) that serves both the backend API and the UI assets. The DX IQ deployment also includes the DX Model Context Protocol (MCP) Server (`<IQ_RELEASE_NAME>-mcp-server`), which provides the MCP bridge used by DX IQ to communicate with supported DX services, such as DAM and WCM. In this topic, `<IQ_RELEASE_NAME>` is the DX IQ Helm release name (for example, `dx-iq`).

## Prerequisites

Before enabling DX IQ, verify that your environment meets the following requirements:

1. Enable Practitioner Studio. For more information, refer to [Enabling Practitioner Studio](../practitioner_studio/working_with_ps/enable_prac_studio.md).
2. Deploy the `hcl-dx-iq` Helm chart in your Kubernetes cluster. This separate Helm chart deploys both the DX IQ Integrator service (`<IQ_RELEASE_NAME>-integrator`) and the MCP Server (`<IQ_RELEASE_NAME>-mcp-server`) to handle communication with the AI or LLM provider. For more information, refer to [Installing DX IQ backend services](./installation/index.md).
3. Ensure you have access to modify your DX Helm chart `values.yaml` file.

## Enabling DX IQ using a Helm chart

The DX IQ backend services, deployed separately with the `hcl-dx-iq` Helm chart, run independently as Kubernetes microservices and integrate with DX through service networking and HAProxy routing. To enable DX IQ in DX, update your main DX Helm chart (`hcl-dx-deployment`) configuration to point to the DX IQ integrator service.

1. Determine the Kubernetes service name for your DX IQ integrator deployment. The name typically follows the `<IQ_RELEASE_NAME>-integrator` format, where `<IQ_RELEASE_NAME>` is the DX IQ Helm release name. For example, if the release name is `dx-iq`, the service name is `dx-iq-integrator`.

    To list the services, run:

    ```bash
    kubectl get service -n <DX_NAMESPACE> | grep <IQ_RELEASE_NAME>
    ```

    - `<DX_NAMESPACE>`: The Kubernetes namespace where DX is deployed (for example, `dxns`).

2. Add or modify the `networking.dxIqService` parameter in your custom `values.yaml`:

    ```yaml
    networking:
      # Set the DX IQ integrator service name to enable DX IQ
      dxIqService: "<IQ_SERVICE_NAME>"
    ```

    `<IQ_SERVICE_NAME>`: The Kubernetes service name that you determined in step 1 (for example, `dx-iq-integrator`).

    !!! important
        - Use only the service name, not a full URL (for example, `dx-iq-integrator`, not `http://dx-iq-integrator:3000`).
        - Use the fully qualified service name if the service resides in a different Kubernetes namespace than the DX deployment (for example, `dx-iq-integrator.namespace.svc.cluster.local`).

3. Apply the Helm chart update by running a [Helm upgrade](../../deployment/install/container/helm_deployment/overview.md):

    ```bash
    helm upgrade <release-name> <chart-name> -f values.yaml
    ```

After the update is applied, HAProxy automatically routes the `/dx/api/iq/v1/` and `/dx/ui/iq/` endpoints to the DX IQ service, and the assistant interface elements become available on the DX toolbar. The MCP Server remains part of the DX IQ deployment and continues to provide the protocol layer used by the assistant. For endpoint-level MCP details regarding internal cluster routing paths, versioned entry points, and operational probes, refer to [Managing endpoints and security](installation/configuring-mcp.md#managing-endpoints-and-security).

To verify that DX IQ works, refer to [Testing end-to-end functionality](installation/validation.md#testing-end-to-end-functionality).

## Disabling DX IQ

To disable DX IQ integration in Helm-based deployments, remove the DX IQ service reference from the DX Helm chart configuration. This stops HAProxy from routing traffic to the DX IQ backend services while leaving the underlying `hcl-dx-iq` chart deployment intact.

1. Set the `networking.dxIqService` parameter to an empty string in your custom `values.yaml` file:

    ```yaml
    networking:
      # Set to empty string to disable DX IQ
      dxIqService: ""
    ```

2. Apply the updated configuration by running a [Helm upgrade](../../deployment/install/container/helm_deployment/overview.md):

    ```bash
    helm upgrade <release-name> <chart-name> -f values.yaml
    ```

After the update is applied, HAProxy stops routing the `/dx/api/iq/v1/` and `/dx/ui/iq/` endpoints to the DX IQ service, and the interface elements are removed from the DX toolbar.

!!! important
    Disabling DX IQ in the DX Helm chart (`hcl-dx-deployment`) only removes the integration between DX and DX IQ. It does not uninstall or stop the DX IQ backend services deployed with the `hcl-dx-iq` Helm chart. To completely remove DX IQ from your cluster, separately uninstall the `hcl-dx-iq` Helm chart release using the `helm uninstall <iq-release-name>` command.

???+ info "Related information"
    - [Updating DX IQ](updating.md)
    - [Troubleshooting - User interface](troubleshooting.md#user-interface)
