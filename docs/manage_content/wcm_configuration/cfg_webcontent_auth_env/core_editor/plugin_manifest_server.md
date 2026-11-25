# Understanding the Plugin Manifest Server

The Plugin Manifest Server serves the plugins and the configuration files of Core Editor to the editors in the browser. It lists the files of one plugin directory on the server in a manifest. You can therefore add a plugin or change the settings of an editor by copying a file into the plugin directory, without rebuilding HCL Digital Experience (DX). On-premises, you do not restart DX after you add or change a plugin or configuration file. On containers, the Core pods restart when you apply new Helm values, and you restart them after you change the content of a ConfigMap.

The Plugin Manifest Server is installed with HCL DX Core as the `CoreEditorPluginServer` application. In container deployments, the WebEngine also runs the Plugin Manifest Server. By default, its context root is `/wps/core-editor-plugins`, below the Portal context root.

!!! note
    The procedures in this topic are written for HCL DX Core, in container and on-premises deployments. For the WebEngine in a container deployment, use the Helm value `configuration.webEngine.customConfigMaps` instead of `configuration.core.customConfigMaps`, and read the logs of the WebEngine pod. For more information, refer to [Plugin directory](#plugin-directory) and [Plugin Manifest Server](logging_and_tracing.md#plugin-manifest-server).

## How it works

1. When an editor opens in the WCM authoring portlet, in Site Manager, in Content Composer, or in Presentation Designer, the browser requests the manifest from the Plugin Manifest Server.
2. The manifest lists every plugin file and every configuration file that is available in the plugin directory, each with an integrity value.
3. The browser loads the configuration file of the current editing context, if the manifest lists one. It then loads the plugin scripts. The browser checks each file against its integrity value and rejects a file that does not match.
4. The editor calls each plugin that loaded and starts. If the manifest, the configuration file, or a plugin script failed to load, the result depends on `core.editor.plugins.on.load.failure`.

A change to a file in the plugin directory is included in the next manifest. You do not need to restart the server. Reload the page that contains the editor to apply the change. Editors that are already open are not changed.

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/wps/core-editor-plugins/v1/manifest` | Returns the manifest as JSON. |
| GET | `/wps/core-editor-plugins/v1/assets/{fileName}` | Returns a plugin file, a translation file, or a configuration file. |
| GET | `/wps/core-editor-plugins/login` | Redirects to `<portal context root>/myportal`, which shows the portal login page to a user who is not logged in. It is used when authentication is required. It is not covered by `core.editor.plugins.requireAuth`, but answers `404` when `core.editor.enabled` is `false`. |

## Manifest

| Field | Description |
|-------|-------------|
| `version` | The version of the manifest format. |
| `generated` | When the manifest was generated. |
| `plugins` | The list of plugin files. |
| `configFiles` | The list of configuration files. A configuration file is never listed in `plugins`, so it is never loaded as a plugin. |

Each entry in `plugins` and `configFiles` contains the following values:

| Field | Description |
|-------|-------------|
| `url` | The URL of the file. |
| `integrity` | The value `sha256-` followed by the base64 SHA-256 digest of the file. The browser rejects a file that does not match this value. |
| `lastModified` | The time that the file was last modified. |
| `nls.locales` | Plugin entries only, and only if the plugin has at least one translation file. The languages, in lowercase, for which a translation file exists. |

The plugins are listed in the order of their file names. To check the integrity value of a file manually, run the following command:

```bash
echo "sha256-$(openssl dgst -sha256 -binary <plugin_file>.js | base64)"
```

## Files that the server provides

| File | Description |
|------|-------------|
| `core-rte-plugins.js` | The plugins that are included with Core Editor. This file is part of the Plugin Manifest Server and cannot be replaced. A file with this name in the plugin directory is ignored. For more information, refer to [Plugins included with Core Editor](plugins/index.md). |
| `<plugin>.js` | A plugin that you create. For more information, refer to [Creating and deploying a Core Editor plugin](plugins/creating_plugins.md). |
| `<plugin>.nls.<locale>.json` | An optional translation file for a plugin that you create. It must be in the same directory as the matching `<plugin>.js` file. |
| `core-editor-config-<context>.js` | An optional configuration file for one editing context. For more information, refer to [Configuring Core Editor for authoring applications](configuring_applications.md). |

### Plugin directory

The plugins that you create and the configuration files are stored in the plugin directory. By default, the plugin directory is `/opt/HCL/core-editor-plugins`. You can change it with the `core.editor.plugins.root` property.

- The server serves only files that are directly in the plugin directory. Subdirectories are ignored.
- A plugin or configuration file name can contain only letters, digits, dots, hyphens, and underscores. A plugin file name must end in `.js`.
- The `<context>` in the name of a configuration file, `core-editor-config-<context>.js`, can contain only lowercase letters, digits, and hyphens. A file with any other name is treated as a plugin.
- Every `.js` file in the plugin directory is treated as a plugin, except the configuration files. Do not store other scripts in the directory.
- Symbolic links are used only if they resolve to a location inside the plugin directory.
- The server reads the files from the local file system. Each Core pod or node has its own plugin directory. If you copy files by hand, copy each file to every pod or node that serves the editor.
- In container deployments, provide the files with a ConfigMap and the Helm value `configuration.core.customConfigMaps`. For the steps and the limits, refer to [Deploy the plugin](plugins/creating_plugins.md#deploying-the-plugin). A file that you copy into a running pod with `kubectl cp` is not kept when the pod is re-created.
- If the value of `core.editor.plugins.root` is empty, not an absolute path, not a directory, not readable, or inside the application's own files, the server writes a warning to the log. Plugins that you create are then not available, but the plugins that are included with Core Editor still load.
- If the plugin directory does not exist and is outside the application, the server creates it.

On Windows, the default path is not an absolute path because it has no drive letter. Set `core.editor.plugins.root` to an absolute path, for example `C:\HCL\core-editor-plugins`.

## Configuring the Plugin Manifest Server

The following properties control the Plugin Manifest Server. They are custom properties of the **WCM WCMConfigService** resource environment provider (REP).

| Property | Default | Description |
|----------|---------|-------------|
| `core.editor.enabled` | `true` | If `false`, the endpoints `/v1/manifest`, `/v1/assets/*`, and `/login` answer with a `404` error, and Core Editor is hidden. If it is `false` when DX is installed or a fix pack is applied, the Plugin Manifest Server is not installed or updated. For more information, refer to [Disabling Core Editor](configuration.md#disabling-core-editor). |
| `core.editor.plugins.root` | `/opt/HCL/core-editor-plugins` | The absolute path of the plugin directory. |
| `core.editor.plugins.requireAuth` | `false` | If `true`, a user must be logged in to the portal to request the manifest and the assets. Only the value `true` (not case-sensitive) switches authentication on. Any other value switches it off. |
| `core.editor.plugins.on.load.failure` | `block` | Controls what happens when the manifest, a configuration file, or a plugin script cannot be loaded. For more information, refer to [When the Plugin Manifest Server is not available](#when-the-plugin-manifest-server-is-not-available). |

For general instructions on setting service configuration properties, refer to [Setting service configuration properties](../../../../deployment/manage/config_portal_behavior/service_config_properties/index.md). In container deployments, `core.editor.enabled` also has the Helm value `incubator.configuration.coreEditor.enabled`. For more information, refer to [Enabling Core Editor](configuration.md#enabling-core-editor). There are no Helm values for `core.editor.plugins.root`, `core.editor.plugins.requireAuth`, and `core.editor.plugins.on.load.failure`. The values are read when the server starts, so restart the server after you change a property.

The following examples set `core.editor.plugins.requireAuth` to `true`, which requires authentication. To switch authentication off again, set the value to `false`.

=== "Containers"
    - **HCL DX Core:** Run a ConfigEngine task on a Core pod with the `containerConfigEngine.sh` wrapper script, and then restart all Core pods. Replace the placeholders with the user ID and password of the WebSphere Application Server administrator. For more information, refer to [Running DX Core configuration tasks](../../../../deployment/manage/container_configuration/run_core_config_engine.md).

        ```bash
        kubectl exec -it -n <namespace> <deployment-name>-core-0 -c core -- /bin/bash
        /opt/HCL/wp_profile/ConfigEngine/containerConfigEngine.sh create-resource-env-provider-custom-property -DproviderName="WCM WCMConfigService" -DpropName="core.editor.plugins.requireAuth" -DpropValue="true" -DWasUserid=<WAS_ADMIN_USER> -DWasPassword=<WAS_ADMIN_PASSWORD> -Drequired=false
        ```

    - **WebEngine:** Add the property to the file `WCMConfigService.properties` with the Helm value `propertiesFilesOverrides`, and then run a `helm upgrade`. The WebEngine pods restart.

        ```yaml
        configuration:
          webEngine:
            propertiesFilesOverrides:
              WCMConfigService.properties:
                core.editor.plugins.requireAuth: "true"
        ```

=== "On-Premises"
    Run the following command on the server. Replace the placeholders with the user ID and password of the WebSphere Application Server administrator. Then restart the Portal server.

    ```bash
    /opt/HCL/wp_profile/ConfigEngine/ConfigEngine.sh create-resource-env-provider-custom-property -DproviderName="WCM WCMConfigService" -DpropName="core.editor.plugins.requireAuth" -DpropValue="true" -DWasUserid=<WAS_ADMIN_USER> -DWasPassword=<WAS_ADMIN_PASSWORD> -Drequired=false
    ```

## Security

- **Authentication:** By default, the manifest and the assets are available without a login, like the Core Editor script `editor-js-wrapper.js`. When `core.editor.plugins.requireAuth` is `true`, a request from a user who is not logged in is redirected to the portal login page. After the login, the user lands on the portal home page. If the personalized home page URL was renamed, the redirect ends on a `404` page. There is no role to map, and nothing to configure in WebSphere Application Server.
- **No secrets:** Anyone who can reach the endpoints can read the plugin and configuration files. Do not store secrets in them, even when `core.editor.plugins.requireAuth` is `true`.
- **Plugin code runs in the browser of every author:** Plugin code runs with the privileges of the page that contains the editor. Allow only administrators to write to the plugin directory.
- **Integrity values:** The integrity value protects against a file that changed after the manifest was read. It is not transport security, because the manifest and the script arrive over the same connection. It also does not protect against a person who can write to the plugin directory, because the value is calculated from the files in that directory. Use HTTPS.
- **Read only:** The server has no endpoint that writes, uploads, or deletes files.
- **File access:** The server serves only files with safe names, checks the path of each file, and rejects a path that leaves the plugin directory.
- **Content security policy:** All files come from the same origin as the portal. The browser reads the manifest and each file with an `XMLHttpRequest` and then loads the scripts with `script` elements. A policy therefore needs `script-src 'self'` and, if it sets `connect-src`, `connect-src 'self'`. If your policy uses nonces, the loader uses the nonce of the script element that loaded it.

## When the Plugin Manifest Server is not available

The value of `core.editor.plugins.on.load.failure` determines what the WCM authoring portlet and Site Manager do when a required resource cannot be loaded:

- `block` (default): Core Editor does not start. The editor area shows an error message and a **Retry** button.
- `degrade`: Core Editor starts without the plugins that are not available. A warning is written to the browser console.

If the Plugin Manifest Server is not installed or is not running and the value is `block`, Core Editor cannot be used until you set the value to `degrade` or set `core.editor.enabled` to `false`.

!!! note
    Content Composer ignores `core.editor.plugins.on.load.failure` and does not read `core.editor.enabled`. If the manifest, the configuration file, or a plugin cannot be loaded, Content Composer does not start the editor and shows an error message. When `core.editor.enabled` is `false`, the Plugin Manifest Server answers with `404`, so Content Composer cannot load the manifest.

A configuration file that is loaded but sets no configuration, and a plugin that throws an error when it is called, are not treated as load failures. The editor starts without them.

## Checking the Plugin Manifest Server

1. Open `https://<host>/wps/core-editor-plugins/v1/manifest` in a browser, or run the following command:

    ```bash
    curl -i 'https://<host>/wps/core-editor-plugins/v1/manifest'
    ```

2. Check the response:

    - The HTTP status is `200`. The response contains the fields `version`, `generated`, `plugins`, and `configFiles`, and the headers `ETag` and `Last-Modified`. A browser can receive `304 Not Modified` when it revalidates a cached response.
    - If you did not add a plugin, `plugins` contains only `core-rte-plugins.js`. Configuration files appear in `configFiles`.
    - Each listed `url` returns `200`.
    - A `404` without a JSON body, which is an error page of the application server, means that `core.editor.enabled` is `false` or that the Plugin Manifest Server is not installed. On-premises, also check that the `CoreEditorPluginServer` application is started. A `404` with a JSON body that has the `code` `NOT_FOUND` or `ASSET_NOT_FOUND` comes from the Plugin Manifest Server and means that the endpoint or the file does not exist.

For the log messages and the trace strings of the Plugin Manifest Server, and for problems in the browser, refer to [Logging and tracing for Core Editor](logging_and_tracing.md#plugin-manifest-server).

## Limitations

- The Plugin Manifest Server is read-only. You add, change, and remove files by placing files in the plugin directory.
- The server serves only `.js` files and `.nls.<locale>.json` translation files. A plugin cannot use style sheets or other files from the plugin directory.
- The server serves only files that are directly in the plugin directory. It ignores subdirectories.
- The file `core-rte-plugins.js` cannot be replaced. To replace an included plugin, exclude it and add your own plugin with a different name.
- The server does not send CORS headers. An application on a different origin needs a reverse proxy.

???+ info "Related information"
    - [Overview of Core Editor](index.md)
    - [Configuring Core Editor](configuration.md)
    - [Configuring Core Editor for authoring applications](configuring_applications.md)
    - [Plugins included with Core Editor](plugins/index.md)
    - [Creating and deploying a Core Editor plugin](plugins/creating_plugins.md)
    - [Logging and tracing for Core Editor](logging_and_tracing.md)
