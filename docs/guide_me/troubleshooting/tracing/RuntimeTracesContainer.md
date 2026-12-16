# How to enable runtime traces in a containerized DX environment

## Applies to

> HCL Digital Experience v9.5 and higher

## Introduction

Runtime traces capture detailed diagnostic logs that help you troubleshoot issues in HCL Digital Experience (DX). This article describes how to configure trace strings in the `custom-values.yaml` file so that logging applies to all DX Core pods.

!!!note
    In an environment with multiple DX Core pods, do not enable runtime traces in the IBM Integrated Solutions Console. Settings configured in the console can apply to only one DX Core pod instead of all DX Core pods.

## Instructions

To enable runtime traces on all DX Core pods, perform the following steps:

1. In your `custom-values.yaml` file, add the trace strings to the `logging.core.level` property:

    ```yaml
    logging:
      # Core specific logging configuration for the WebSphere_Portal and server1 (configuration wizard) servers.
      core:
        level:
          # Setting the runtime trace for the wp_profile/WebSphere_Portal server
          - "wp_profile:<trace-string>"
          # Setting the runtime trace for the cw_profile/server1 server
          - "cw_profile:<trace-string>"
    ```

    `<trace-string>`: The trace string to set (for example, `com.aptrix.pluto.cmpnt.ResourceCmpnt=all`).

    The following example sets the `info` level for all components and the `all` level for the specified components:

    ```yaml
    logging:
      # Core specific logging configuration for the WebSphere_Portal and server1 (configuration wizard) servers.
      core:
        level:
          - "wp_profile:*=info:com.aptrix.pluto.cmpnt.ResourceCmpnt=all"
          - "cw_profile:*=info:com.ibm.ws.*=all"
    ```

    For more information about the string format, refer to [Log configuration string format](../../../deployment/manage/container_configuration/troubleshooting/configure_access_helm_logs.md#log-configuration-string-format).

2. To apply the trace strings to all DX Core pods, run the `helm upgrade` command with your updated `custom-values.yaml` file:

    ```shell
    helm upgrade -n <namespace> -f <custom-values.yaml> <release-name> <path-to-helm-chart>
    ```

    - `<namespace>`: The namespace of your DX deployment.
    - `<custom-values.yaml>`: The path to your `custom-values.yaml` file.
    - `<release-name>`: The name of your Helm release (for example, `dx-deployment`).
    - `<path-to-helm-chart>`: The path to the HCL DX deployment Helm chart.

    The DX Core pods detect the updated log configuration and apply the trace strings without a pod restart.

3. Reproduce the problem to capture the runtime traces on all DX Core pods.

    DX Core writes the runtime traces to the `trace.log` file. For more information, refer to [Accessing DX Core logs](../../../deployment/manage/container_configuration/troubleshooting/configure_access_helm_logs.md#accessing-dx-core-logs).

???+ info "Related information"
    - [Configure and Access Logs](../../../deployment/manage/container_configuration/troubleshooting/configure_access_helm_logs.md){target="_blank"}
    - [Enabling trace on a running server (on-premises environments)](https://www.ibm.com/docs/en/was/9.0.5?topic=trace-enabling-running-server){target="_blank"}
