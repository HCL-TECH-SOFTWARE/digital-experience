# How to resolve WCM image rendering discrepancies across cluster nodes

## Applies to

> HCL Digital Experience v9.5 and higher  

## Introduction

You can maintain consistent rendering of Web Content Manager (WCM) images across all cluster nodes in HCL Digital Experience (DX). Inconsistent rendering across nodes typically occurs when individual cluster nodes use conflicting WCM context roots. This article explains how to align WCM context configurations across cluster nodes.

Example symptom:  

```plaintext
Primary Node URL: /mywps/wcm/connect/[uuid]/image.gif
Secondary Node URL: /wps/wcm/connect/[uuid]/image.gif
```

## Instructions

To resolve WCM image rendering discrepancies across cluster nodes, perform the following steps:

1. Log in to the WebSphere Integrated Solutions Console as an administrator.
2. Navigate to **Resources > Resource Environment > Resource Environment Providers**.
3. Set the Scope to the specific node and server where the issue occurs (for example, `Node=<nodeName>, Server=WebSphere_Portal`).
4. Select **WCM_WCMConfigService** from the list of providers.
5. Select **Custom Properties**.
6. Check for properties defining context roots or paths.

    Example configuration check:

    ```plaintext
    Name:  wcm.authoring.ui.contextroot
    Value: Default or inherited from cell-level configuration (no server-level override)
    ```

7. If a context root property is explicitly defined at the server level, verify whether the value differs from the other nodes.
8. Edit the property to match the correct configuration and select **Apply**.
9. Repeat these steps for all remaining nodes in the cluster.

### Verifying the `variable.xml` file

To verify the `variable.xml` file has the same value on all nodes at every scope, perform the following steps:

1. In WebSphere Integrated Solutions Console, navigate to **Environment > WebSphere variables**.
2. Select one of the following scope:

    !!!note
        A variable defined at a narrower scope overrides the same variable defined at a broader scope, in the following order: server, node, cluster, and cell.

    ```plaintext
    Server scope: <wp_profile_root>\config\cells\<cellName>\nodes\<nodeName>\servers\WebSphere_Portal\variables.xml
    Node scope: <wp_profile_root>\config\cells\<cellName>\nodes\<nodeName>\variables.xml
    Cluster scope: <wp_profile_root>\config\cells\<cellName>\clusters\<clusterName>\variables.xml
    Cell scope: <wp_profile_root>\config\cells\<cellName>\variables.xml
    ```

    - `<wp_profile_root>`: The HCL DX profile root directory.
    - `<cellName>`: The name of your cell.
    - `<nodeName>`: The name of the node.
    - `<clusterName>`: The name of your cluster.

3. Locate `WCM_CONTEXT_ROOT` and verify values. For example the entry in `variables.xml`:

    ```xml
    <entries xmi:id="VariableSubstitutionEntry_1" symbolicName="WCM_CONTEXT_ROOT" value="wps/wcm" description="WCM Context Root"/>
    ```

    !!!note
        If a narrower scope contains a conflicting value, update it in **Environment > WebSphere variables** (or remove the override so this inherits the expected broader-scope value).