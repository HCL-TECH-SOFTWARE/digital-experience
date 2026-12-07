# Deploying Core Editor plugins

Deploy a plugin by placing the file in the plugin directory of every pod or node. Choose the method that applies to your deployment.

## Prerequisites

- For container deployments, ensure that you use the HCL DX Helm chart for CF240 or later.
- Ensure you have access to the plugin directory (`/opt/HCL/core-editor-plugins` by default) on each pod or node that serves Core Editor. For more information, refer to [Plugin directory and supported files](plugin_manifest_server.md#plugin-directory-and-supported-files).
    - For container deployments, confirm that you can create a ConfigMap and update the Helm values, or use `kubectl` for testing.
    - For on-premises deployments, confirm that you have write access to the file system on each node.
- If a plugin file with the same name already exists, choose another unique name, or back up the existing file first.

## Deploying a plugin

=== "Containers"
    1. Create a ConfigMap for your deployment.

        ```bash
        kubectl create configmap dx-rte-plugins --from-file=./acme-lorem-ipsum.js -n <namespace>
        ```

        !!! note
            A ConfigMap is limited to 1 MiB in total.

        The key of each entry is the file name of the plugin.

        `<namespace>`: The namespace of your deployment.

    2. Add the ConfigMap to your Helm values. List each file under `items`.

        ```yaml
        configuration:
          # For WebEngine, use configuration.webEngine.customConfigMaps with the same values.
          core:
            customConfigMaps:
              rte-plugins:
                configMapName: dx-rte-plugins
                mountPath: /opt/HCL/core-editor-plugins
                items:
                  - key: acme-lorem-ipsum.js
        ```

        - `rte-plugins`: The name of the entry, which you choose. Use lowercase letters, digits, and hyphens. Start and end the name with a letter or digit.
        - `configMapName`: The name of the ConfigMap in the namespace of the release. This key is required.
        - `mountPath`: The plugin directory, `/opt/HCL/core-editor-plugins` by default, or the value of `core.editor.plugins.root`. This key is required.
        - `items`: The files to mount. Each item has a `key`, which is the key in the ConfigMap, and an optional `path`, which is the file name in the plugin directory. If you omit `path`, the file name is the key.
            - The Helm chart mounts each item in `items` as a single file with `subPath` and keeps the other files in the plugin directory. If you omit `items`, the Helm chart mounts the whole ConfigMap as the directory and replaces its contents. Do not omit `items` for the plugin directory.
        - `optional`: Controls whether the pod starts if the ConfigMap does not exist. The default is `true`.

    3. Run a `helm upgrade` to apply the changes. For instructions on applying Helm value changes, refer to [Upgrading Helm Deployment](../../../../../deployment/install/container/helm_deployment/update_helm_deployment.md). The pods restart and mount the file.

=== "On-Premises"
    1. Copy the file to the plugin directory on the node under a temporary name.

        ```bash
        cp acme-lorem-ipsum.js /opt/HCL/core-editor-plugins/.acme-lorem-ipsum.js.tmp
        ```

        `/opt/HCL/core-editor-plugins`: The default plugin directory. You can change this path with the `core.editor.plugins.root` property.

        !!! note
            Do not use a temporary name that ends in `.js`. The server serves only names that end in `.js`.

    2. Rename the file so that the editor can load it:

        ```bash
        mv /opt/HCL/core-editor-plugins/.acme-lorem-ipsum.js.tmp /opt/HCL/core-editor-plugins/acme-lorem-ipsum.js
        ```

    3. Verify that the Portal server process can read the file.
    4. Repeat steps 1 to 3 on every node that serves the editor.

## Verifying a plugin

On containers, wait until the pods have restarted after the `helm upgrade`.

1. Open the manifest at `https://<host>/<context-root>/core-editor-plugins/v1/manifest`. For the context root, refer to [Checking the Plugin Manifest Server](plugin_manifest_server.md#checking-the-plugin-manifest-server). The plugin file, for example `acme-lorem-ipsum.js`, appears once in `plugins`, with an `integrity` value and a `lastModified` value. It does not appear in `configFiles`.
2. Hard reload the page that contains the editor.
3. Open the browser console. The message `[DxRtePluginLoader] Plugin loading finished` shows the number of plugins that were used, including yours. The message `Loaded plugin bundle "<name>"` is a debug message. Set the console level to **Verbose** to see it.
4. Select the new button in the toolbar and check that it works.

If the configuration file uses `plugins.include`, add the plugin `name` to it. If it uses `plugins.includeBundles`, add the file name without `.js`. For more information, refer to [Configuring Core Editor for authoring applications](configuring_applications.md).

## Testing a plugin in a pod

<!--
For a quick test, you can copy a file into a pod instead. A file that you copy this way reaches only the pod that you copy it to and is not kept when the pod is re-created.
-->

Use these steps to test a plugin in a container deployment without running a `helm upgrade`. This method is not a supported way to deploy. The file reaches only the pod that you copy it to and is not kept when the pod is re-created.

1. Find the name of the pod:

    ```bash
    kubectl get pods -n <namespace>
    ```

    Then set the variables, with the pod name as `POD`:

    ```bash
    NS=<namespace>
    POD=<pod-name>
    CONTAINER=core
    DIR=/opt/HCL/core-editor-plugins
    ```

2. Copy the file to the pod under a temporary name:

    ```bash
    kubectl cp ./acme-lorem-ipsum.js "$NS/$POD:$DIR/.acme-lorem-ipsum.js.tmp" -c "$CONTAINER"
    ```

    - The server serves only names that end in `.js`, so a file with the temporary name `.<file>.js.tmp` is never served.
    - Do not use a temporary name that ends in `.js`.

3. Rename the file so that the editor can load it:

    ```bash
    kubectl exec "$POD" -n "$NS" -c "$CONTAINER" -- mv "$DIR/.acme-lorem-ipsum.js.tmp" "$DIR/acme-lorem-ipsum.js"
    ```

4. Repeat steps 1 to 3 for every pod that serves the editor.

## Updating or removing a plugin

!!! note
    A changed file gets a new `integrity` value and manifest `ETag`. A changed plugin is loaded when the page is loaded. An editor that was opened earlier on the same page keeps the old plugin.

=== "Containers"
    - To update a plugin:

        1. Modify the file in the ConfigMap
        2. Restart the pods. 
        
        !!! note 
            A `subPath` mount does not update in a running pod.

        For example:

        ```bash
        kubectl create configmap dx-rte-plugins --from-file=./acme-lorem-ipsum.js -n <namespace> --dry-run=client -o yaml | kubectl apply -f -
        kubectl rollout restart statefulset/<release-name>-core -n <namespace>
        ```
    
    - To remove a plugin:
    
        1. Remove the `key` from `items` in your Helm values.
        2. Remove the file from the ConfigMap.
        3. Run a `helm upgrade`. 
        
        If you copied the file into a pod with `kubectl cp`, delete it in every pod:
        
        ```bash
        kubectl exec "$POD" -n "$NS" -c "$CONTAINER" -- rm -f "$DIR/acme-lorem-ipsum.js"
        ```

=== "On-Premises"
    - **Update:** Copy the changed file over the existing file with the same method, and reload the page.
    - **Remove:** Delete the file from the plugin directory on every node, and reload the page.

## Next steps

After you deploy your plugin:

- [Load or exclude plugins for each application](configuring_applications.md#loading-or-excluding-plugins).
- [Troubleshoot plugins that do not load](troubleshooting.md#the-plugins).

???+ info "Related information"
    - [Core Editor](index.md)
    - [Core Editor plugins](plugins.md)
    - [Customizing Core Editor behavior](customizing_behavior.md)
    - [Plugin Manifest Server](plugin_manifest_server.md)
    - [Configuring Core Editor for authoring applications](configuring_applications.md)
    - [Troubleshooting Core Editor](troubleshooting.md)
    - [Core Editor limitations](limitations.md)
