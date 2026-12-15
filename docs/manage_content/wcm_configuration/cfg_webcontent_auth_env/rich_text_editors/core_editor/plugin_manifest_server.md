# Plugin Manifest Server

The Plugin Manifest Server dynamically serves Core Editor plugins, translation files, and context-specific configuration files to editors in the browser. It scans a designated plugin directory on the server and generates a JSON manifest listing available files and their integrity values. Because files are read dynamically from this directory, you can add plugins or update editor settings without rebuilding your HCL Digital Experience (DX) or HCL DX Compose deployment.

The application name of the Plugin Manifest Server and the restart requirements after you add or change a file in the plugin directory depend on your deployment:

=== "On-Premises"
    The Plugin Manifest Server runs as the `CoreEditorPluginServer` application. No restart is needed.

=== "Containers"
    - DX Core: The Plugin Manifest Server runs in the Core pod as the `CoreEditorPluginServer` application. The Core pods restart automatically only when you apply Helm values that change the pod template (for example, a new `items` key). In other cases, such as a change to the content of a ConfigMap, restart the pods.
    - DX Compose: The Plugin Manifest Server runs in the WebEngine pod as the `core-editor-plugin-server` application. To mount files into its plugin directory, use the `configuration.webEngine.customConfigMaps` Helm value. The WebEngine pods restart automatically only when you apply Helm values that change the pod template (for example, a new `items` key or a change to the WebEngine configuration). In other cases, such as a change to the content of a ConfigMap, restart the pods.

    For more information, refer to [Plugin directory and supported files](#plugin-directory-and-supported-files) and [Troubleshooting - Checking Plugin Manifest Server logs](troubleshooting.md#checking-plugin-manifest-server-logs).

The server is installed and started by default in all deployments, regardless of the `core.editor.enabled` setting or Core Editor Helm values. It runs at `<context-root>/core-editor-plugins` under the Portal context root:

- Default Portal context root (`wps`): `/wps/core-editor-plugins`
- No Portal context root: `/core-editor-plugins`

Editors construct the manifest URL from the `wcm.portalcontextroot` setting, so the Plugin Manifest Server must stay under the Portal context root. The server path updates automatically whenever the Portal context root changes.

## Editor loading sequence

When an editor opens in the Web Content Manager (WCM) authoring portlet, Site Manager, Content Composer, or Presentation Designer, the browser loads configuration files and plugins in the following order:

1. The browser requests the manifest from the Plugin Manifest Server.
2. The server scans the plugin directory and returns a manifest listing all available plugin and configuration files along with a SHA-256 integrity hash for each file.
3. The browser loads the configuration file matching the current editing context (if listed in the manifest) and then loads the plugin scripts, verifying each file against its integrity hash and rejecting any file that fails verification.
4. The editor initializes each loaded plugin and starts. If the manifest, configuration file, or any plugin script fails to load, the editor does not start. A configuration file that sets no options or a plugin that throws an error during initialization does not prevent the editor from starting.

!!! important
    The browser loads the manifest, the configuration file, the plugin scripts, and the translation files from the same origin as the portal. Configure your Content Security Policy (CSP) to allow the browser to read and run them:

    - Include `script-src 'self'` to allow the browser to load plugin scripts using `script` elements.
    - Include `connect-src 'self'` to allow the browser to read the manifest and files using `XMLHttpRequest`. This applies only if your policy defines `connect-src`.
    - Include `style-src 'unsafe-inline'` to allow the editor to create inline `style` elements, which do not use a nonce.
    - Include `img-src data:` to allow the browser to display the plugin toolbar icons, which are `data:` images.

    If your policy uses nonces, the plugin loader uses the nonce from the `script` element that loaded it for each plugin `script` element.

Changes to files in the plugin directory appear in the next manifest request. Reload the browser page containing the editor to apply updates. Editors already open in other tabs or sessions remain unchanged.

## Endpoints

The server is read-only and does not provide endpoints to write, upload, or delete files. For more information on server limitations, refer to [Limitations - Plugin Manifest Server](limitations.md#plugin-manifest-server).

| Method | Path | Description |
|--------|------|-------------|
| GET | `<context-root>/core-editor-plugins/v1/manifest` | Returns the manifest as JSON. |
| GET | `<context-root>/core-editor-plugins/v1/assets/{fileName}` | Returns a plugin, translation, or configuration file.|
| GET | `<context-root>/core-editor-plugins/login` | Redirects to `<portal-context-root>/myportal` to display the portal login page when authentication is required and a user is not logged in. The `core.editor.plugins.requireAuth` property does not apply to this endpoint. |

!!! warning
    Any user who can reach the endpoints can read the plugin and configuration files. Do not store secrets in these files, even when `core.editor.plugins.requireAuth` is `true`.

## Manifest structure

The `/v1/manifest` endpoint returns a JSON object that provides manifest metadata along with lists of available plugin and configuration files:

```json
{
  "version": "1.0",
  "generated": "2026-12-07T16:36:49Z",
  "plugins": [
    {
      "url": "/wps/core-editor-plugins/v1/assets/core-rte-plugins.js",
      "integrity": "sha256-<BASE64_DIGEST>",
      "lastModified": 1796655390049
    },
    {
      "url": "/wps/core-editor-plugins/v1/assets/acme-lorem-ipsum.js",
      "integrity": "sha256-<BASE64_DIGEST>",
      "lastModified": 1796661399847,
      "nls": { "locales": ["en"] }
    }
  ],
  "configFiles": [
    {
      "url": "/wps/core-editor-plugins/v1/assets/core-editor-config-authoring.js",
      "integrity": "sha256-<BASE64_DIGEST>",
      "lastModified": 1796661400217
    }
  ]
}
```

The top-level object contains the following keys:

- `version`: Specifies the version of the manifest format.
- `generated`: Indicates when the manifest was generated in UTC, formatted as ISO 8601.
- `plugins`: Lists the plugin files.
- `configFiles`: Lists the configuration files. Configuration files are never listed in `plugins` and are never loaded as plugins.

Each entry in `plugins` and `configFiles` contains the following keys:

- `url`: Specifies the path of the file, which starts with the context root.
- `integrity`: Specifies the integrity value, formatted as `sha256-<BASE64_DIGEST>`, where `<BASE64_DIGEST>` is the base64-encoded SHA-256 hash of the file. The browser rejects a file that does not match this value.
- `lastModified`: Indicates when the file was last modified.
- `nls.locales`: Lists the lowercase languages that have a translation file. This key appears in plugin entries only when the plugin has at least one translation file.

The `integrity` value verifies that a file has not changed after the browser reads the manifest. Because the server calculates this value from the files in the plugin directory and delivers it over the same connection, the `integrity` value does not provide transport security or protect against unauthorized writes to the directory. Use HTTPS to secure connections.

To calculate the integrity value of a file manually, run the following command:

```bash
echo "sha256-$(openssl dgst -sha256 -binary <plugin_file>.js | base64)"
```

For troubleshooting steps, refer to [Troubleshooting - Manifest fails to load or returns errors](troubleshooting.md#manifest-fails-to-load-or-returns-errors).

## Plugin directory and supported files

Custom plugins, translation files, and configuration files reside in the plugin directory (`/opt/HCL/core-editor-plugins` by default). You can change this path using the `core.editor.plugins.root` property.

When running DX on Windows, the default path lacks a drive letter and is invalid as an absolute path. Set `core.editor.plugins.root` to an absolute path such as `C:\HCL\core-editor-plugins`.

!!! warning
    Plugin scripts and configuration files run in every author's browser with the author's session privileges. Restrict write permissions for the plugin directory to administrators.

### Supported file types

The Plugin Manifest Server recognizes four file patterns:

| File pattern | Description |
|--------------|-------------|
| `core-rte-plugins.js` | A JavaScript file that contains the built-in plugins included with Core Editor. The Plugin Manifest Server packages this file inside the application, so you cannot replace it. The server ignores any file with this name in the plugin directory. For more information, refer to [Core Editor plugins](plugins.md). |
| `<plugin>.js` | A JavaScript file that contains a custom plugin script. For more information, refer to [Creating Core Editor plugins](creating_plugins.md). |
| `<plugin>.nls.<locale>.json` | An optional JSON file that contains translations for a custom plugin. Place this file in the same directory as its corresponding `<plugin>.js file`. |
| `core-editor-config-<context>.js` | An optional JavaScript file that defines editor configuration settings for a specific editing context. For more information, refer to [Configuring Core Editor controls and plugins](configuring_applications.md). |

### Directory rules

The server enforces the following rules when scanning the plugin directory:

- The server serves only files placed directly in the root of the plugin directory and ignores subdirectories.
- File names can contain only letters, digits, periods, hyphens, and underscores. Plugin scripts must end with `.js`.
- The `<context>` placeholder in `core-editor-config-<context>.js` can contain only lowercase letters, digits, and hyphens.
- Every other `.js` file in the directory is treated as a plugin. Do not place unrelated scripts in this directory.
- Symbolic links are resolved only when they point to a target inside the plugin directory.
- The server serves only files with valid names, checks the path of each file, and rejects any path that resolves outside the plugin directory.
- Container deployments mount files into the plugin directory through a ConfigMap and one of the following Helm values:

    - `configuration.core.customConfigMaps` for DX deployments.
    - `configuration.webEngine.customConfigMaps` for DX Compose deployments.

    Files that you copy into a running pod with `kubectl cp` are lost when the pod is re-created. For the steps and the limits, refer to [Deploying Core Editor plugins](deploying_plugins.md).

- If `core.editor.plugins.root` is empty, relative, unreadable, not a directory, or located inside the application files, the server logs a warning and skips custom plugins while continuing to serve built-in plugins.
- If the configured plugin directory does not exist and is outside the application files, the server creates it on startup.

For troubleshooting steps, refer to [Troubleshooting - Custom plugins are missing or manifest requests fail](troubleshooting.md#custom-plugins-are-missing-or-manifest-requests-fail).

## Configuring the Plugin Manifest Server

The following properties control the Plugin Manifest Server:

| Property | Default | Description |
|----------|---------|-------------|
| `core.editor.plugins.root` | `/opt/HCL/core-editor-plugins` | Specifies the absolute path to the plugin directory. |
| `core.editor.plugins.requireAuth` | `false` | Controls whether users must log in to the portal to request the manifest and assets. Set to `true` (case-insensitive) to enable authentication. Any other value disables authentication. |

By default, users can access the manifest and assets without logging in, similar to the Core Editor script `editor-js-wrapper.js`. When `core.editor.plugins.requireAuth` is `true`:

- The server redirects unauthenticated requests to the portal login page.
- After logging in, the user lands on the portal home page, or receives a `404` error if the personalized home page URL does not use its original name.
- Authentication requires no role mapping or application server configuration.

To configure the Plugin Manifest Server, set the properties for your deployment type.

!!! note
    The following procedure sets `core.editor.plugins.requireAuth` to `true` as an example to enable authentication. To disable authentication, set the value to `false`.

=== "Containers"
    - In DX Core, set these properties as custom properties on the **WCM WCMConfigService** resource environment provider. Helm values do not exist for these properties.

        1. Open a shell session on a Core pod:

            ```bash
            kubectl exec -it -n <namespace> <deployment-name>-core-0 -c core -- /bin/bash
            ```

        2. Run the `containerConfigEngine.sh` wrapper script to set the custom property, replacing `<WAS_ADMIN_USER>` and `<WAS_ADMIN_PASSWORD>` with your WebSphere Application Server administrator user ID and password:

            ```bash
            /opt/HCL/wp_profile/ConfigEngine/containerConfigEngine.sh create-resource-env-provider-custom-property -DproviderName="WCM WCMConfigService" -DpropName="core.editor.plugins.requireAuth" -DpropValue="true" -DWasUserid=<WAS_ADMIN_USER> -DWasPassword=<WAS_ADMIN_PASSWORD> -Drequired=false
            ```

        3. Restart all Core pods to apply the change.

        For more information, refer to [Setting service configuration properties](../../../../../deployment/manage/config_portal_behavior/service_config_properties/index.md) and [Running DX Core configuration tasks](../../../../../deployment/manage/container_configuration/run_core_config_engine.md).

    - In DX Compose, set these properties in the `WCMConfigService.properties` file by using the `configuration.webEngine.propertiesFilesOverrides` Helm value.

        1. Add the property to your `values.yaml` file:

            ```yaml
            configuration:
              webEngine:
                propertiesFilesOverrides:
                  WCMConfigService.properties:
                    core.editor.plugins.requireAuth: "true"
            ```

        2. Run `helm upgrade` to apply the updated values and restart the WebEngine pods.

=== "On-Premises"
    Set these properties as custom properties on the **WCM WCMConfigService** resource environment provider. For general instructions on setting service configuration properties, refer to [Setting service configuration properties](../../../../../deployment/manage/config_portal_behavior/service_config_properties/index.md).

    1. Run the following ConfigEngine task on the portal server, replacing `<WAS_ADMIN_USER>` and `<WAS_ADMIN_PASSWORD>` with your WebSphere Application Server administrator user ID and password:

        ```bash
        /opt/HCL/wp_profile/ConfigEngine/ConfigEngine.sh create-resource-env-provider-custom-property -DproviderName="WCM WCMConfigService" -DpropName="core.editor.plugins.requireAuth" -DpropValue="true" -DWasUserid=<WAS_ADMIN_USER> -DWasPassword=<WAS_ADMIN_PASSWORD> -Drequired=false
        ```

    2. Restart the portal server to apply the change.

For troubleshooting steps, refer to [Troubleshooting - Custom plugins are missing or manifest requests fail](troubleshooting.md#custom-plugins-are-missing-or-manifest-requests-fail).

## Checking the Plugin Manifest Server

Verify that the Plugin Manifest Server is running and serving the manifest and plugin files:

1. Open `https://<host>/<context-root>/core-editor-plugins/v1/manifest` in a browser, or run the following command:

    ```bash
    curl -i 'https://<host>/<context-root>/core-editor-plugins/v1/manifest'
    ```

    - Replace `<context-root>` with the portal context root (the default is `wps`).
    - If the portal runs without a context root, use `https://<host>/core-editor-plugins/v1/manifest`.

2. Check the response:

    | Response | Description |
    |----------|-------------|
    | `200` (manifest request) | Contains the `ETag` and `Last-Modified` headers and the `version`, `generated`, `plugins`, and `configFiles` keys. If you have not added any plugins, `plugins` contains only `core-rte-plugins.js`. Configuration files appear in `configFiles`. |
    | `200` (listed `url` request) | Indicates that the listed file is available. |
    | `304 Not Modified` | Occurs when a browser revalidates a cached response. |
    | `404` without a JSON body | The application server error page indicates that the request path is wrong, the URL context root does not match `wcm.portalcontextroot`, or the Plugin Manifest Server application is not started. |
    | `404` with a JSON body containing `NOT_FOUND` | The request has no file name. |
    | `404` with a JSON body containing `ASSET_NOT_FOUND` | The plugin directory has no readable file with the requested name, or the file name or extension is invalid. |

    For manifest errors, refer to [Troubleshooting - Manifest fails to load or returns errors](troubleshooting.md#manifest-fails-to-load-or-returns-errors). For log messages and trace strings, refer to [Troubleshooting - Logging and tracing](troubleshooting.md#logging-and-tracing).

## Next steps

After you check the Plugin Manifest Server, you can customize Core Editor:

- [Change the controls and plugins that Core Editor offers in each application](configuring_applications.md).
- [Create your own plugins](creating_plugins.md).

???+ info "Related information"
    - [Core Editor](index.md)
    - [Enabling and disabling Core Editor](enabling.md)
