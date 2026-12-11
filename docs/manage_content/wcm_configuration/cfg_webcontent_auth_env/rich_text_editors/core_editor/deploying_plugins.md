# Deploying Core Editor plugins

Deploy a plugin by placing the file in the plugin directory of every pod or node. Choose the method that applies to your deployment.

## Prerequisites

- For container deployments, ensure that you use the HCL Digital Experience (DX) Helm chart for CF240 or later.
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

!!! note
    - If the configuration file uses `plugins.include`, add the plugin `name` to the `plugins.include` list.
    - If the configuration file uses `plugins.includeBundles`, add the plugin file name without `.js` to the `plugins.includeBundles` list.
    For more information, refer to [Configuring Core Editor controls and plugins](configuring_applications.md).

For troubleshooting steps, refer to:

- [Troubleshooting - Plugin or configuration file is missing from the manifest](troubleshooting.md#plugin-or-configuration-file-is-missing-from-the-manifest)
- [Troubleshooting - Deployed file fails integrity check or does not update](troubleshooting.md#deployed-file-fails-integrity-check-or-does-not-update)

## Testing a plugin in a pod

Use these steps to test a plugin in a container deployment without running a `helm upgrade`. This method is not a supported way to deploy. The file reaches only the pod that you copy it to and is not kept when the pod is re-created.

1. Find the name of the pod:

    ```bash
    kubectl get pods -n <namespace>
    ```

2. Set the variables, with the pod name as `POD`:

    ```bash
    NS=<namespace>
    POD=<pod-name>
    CONTAINER=core  # For WebEngine, use web-engine.
    DIR=/opt/HCL/core-editor-plugins
    ```

3. Copy the file to the pod under a temporary name:

    ```bash
    kubectl cp ./acme-lorem-ipsum.js "$NS/$POD:$DIR/.acme-lorem-ipsum.js.tmp" -c "$CONTAINER"
    ```

    - The server serves only names that end in `.js`, so a file with the temporary name `.<file>.js.tmp` is never served.
    - Do not use a temporary name that ends in `.js`.

4. Rename the file so that the editor can load it:

    ```bash
    kubectl exec "$POD" -n "$NS" -c "$CONTAINER" -- mv "$DIR/.acme-lorem-ipsum.js.tmp" "$DIR/acme-lorem-ipsum.js"
    ```

5. Repeat steps 1 to 3 for every pod that serves the editor.

## Updating or removing a plugin

!!! note
    A changed file gets a new `integrity` value and manifest `ETag`. Authors receive the changed plugin when they reload the page. An editor that is already open keeps the old plugin.

=== "Containers"
    - To update a plugin:

        1. Modify the file in the ConfigMap.
        2. Restart the pods.

        !!! note
            A `subPath` mount does not update in a running pod.

        For example:

        ```bash
        kubectl create configmap dx-rte-plugins --from-file=./acme-lorem-ipsum.js -n <namespace> --dry-run=client -o yaml | kubectl apply -f -
        kubectl rollout restart statefulset/<release-name>-core -n <namespace>  # For WebEngine, use <release-name>-web-engine.
        ```

        `<release-name>`: The name of the Helm release.

    - To remove a plugin:

        1. Remove the `key` of the plugin file and the `key` of each of its translation files (`<plugin>.nls.<locale>.json`) from `items` in your Helm values.
        2. Remove the plugin file and its translation files from the ConfigMap.
        3. Remove the plugin from `plugins.include`, `plugins.exclude`, and `plugins.settings` in the configuration files that list it. For more information, refer to [Configuring Core Editor controls and plugins](configuring_applications.md).
        4. Run a `helm upgrade`.
        5. (Optional) If you copied the file into a pod with `kubectl cp`, delete the file in every pod. Use the variables from [Testing a plugin in a pod](#testing-a-plugin-in-a-pod):

            ```bash
            kubectl exec "$POD" -n "$NS" -c "$CONTAINER" -- rm -f "$DIR/acme-lorem-ipsum.js"
            ```

=== "On-Premises"
    - To update a plugin:

        1. Copy the changed file to the plugin directory under a temporary name that starts with a dot and does not end in `.js`, for example `.acme-lorem-ipsum.js.tmp`.
        2. Rename the file to the name of the plugin file that it replaces.
        3. Repeat steps 1 and 2 on every node that serves the editor.
        4. Reload the page that contains the editor.

    - To remove a plugin:

        1. Delete the plugin file and its translation files (`<plugin>.nls.<locale>.json`) from the plugin directory on every node.
        2. Remove the plugin from `plugins.include`, `plugins.exclude`, and `plugins.settings` in the configuration files that list it. For more information, refer to [Configuring Core Editor controls and plugins](configuring_applications.md).
        3. Reload the page that contains the editor.

## Next steps

After you deploy your plugin:

- [Load or exclude plugins for each application](configuring_applications.md#loading-or-excluding-plugins).
- [Troubleshoot plugins that do not load](troubleshooting.md#plugin-deployment-issues).

???+ info "Related information"
    - [Creating Core Editor plugins](creating_plugins.md)
    - [Core Editor limitations](limitations.md)
