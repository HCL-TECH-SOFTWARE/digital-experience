# Understanding the Plugin Manifest Server

The Plugin Manifest Server serves the plugins and the configuration files of Core Editor to the editors in the browser. It lists the files of one plugin directory on the server in a manifest. You can therefore add a plugin or change the settings of an editor by copying a file into the plugin directory, without rebuilding or restarting HCL Digital Experience (DX).

The Plugin Manifest Server is installed with HCL DX Core as the `CoreEditorPluginServer` application. By default, its context root is `/wps/core-editor-plugins`, below the Portal context root.

## How it works

1. When an editor opens in the WCM authoring portlet, in Site Manager, in Content Composer, or in Presentation Designer, the browser requests the manifest from the Plugin Manifest Server.
2. The manifest lists every plugin file and every configuration file that is available in the plugin directory, each with an integrity value.
3. The browser loads the configuration file of the current editing context, if the manifest lists one. It then loads the plugin scripts. The browser checks each file against its integrity value and rejects a file that does not match.
4. The editor calls each plugin and starts with the plugins that loaded.

A change to a file in the plugin directory is included in the next manifest. You do not need to restart the server. Reload the page that contains the editor to apply the change. Editors that are already open are not changed.

### Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/wps/core-editor-plugins/v1/manifest` | Returns the manifest as JSON. |
| GET | `/wps/core-editor-plugins/v1/assets/{fileName}` | Returns a plugin file, a translation file, or a configuration file. |
| GET | `/wps/core-editor-plugins/login` | Redirects to the portal login page. This endpoint is always public. It is used when authentication is required. |

### Manifest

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
| `nls.locales` | Plugin entries only. The languages for which the plugin has a translation file. |

The plugins are listed in the order of their file names. To check the integrity value of a file manually, run the following command:

```bash
echo "sha256-$(openssl dgst -sha256 -binary <plugin_file>.js | base64)"
```

## Files that the server provides

| File | Description |
|------|-------------|
| `core-rte-plugins.js` | The plugins that are included with Core Editor. This file is part of the Plugin Manifest Server and cannot be replaced. A file with this name in the plugin directory is ignored. |
| `<plugin>.js` | A plugin that you create. For more information, refer to [Creating and deploying a Core Editor plugin](creating_plugins.md). |
| `<plugin>.nls.<locale>.json` | An optional translation file for a plugin that you create. It must be in the same directory as the matching `<plugin>.js` file. |
| `core-editor-config-<context>.js` | An optional configuration file for one editing context. For more information, refer to [Configuring Core Editor for authoring applications](configuring_applications.md). |

### Plugin directory

The plugins that you create and the configuration files are stored in the plugin directory. By default, the plugin directory is `/opt/HCL/core-editor-plugins`. You can change it with the `core.editor.plugins.root` property.

- The server serves only files that are directly in the plugin directory. Subdirectories are ignored.
- A plugin or configuration file name can contain only letters, digits, dots, hyphens, and underscores. A plugin file name must end in `.js`.
- Every `.js` file in the plugin directory is treated as a plugin, except the configuration files. Do not store other scripts in the directory.
- Symbolic links are used only if they resolve to a location inside the plugin directory.
- The server reads the files from the local file system. Each Core pod or node has its own plugin directory, so you must copy a file to every pod or node that serves the editor.
- A file that you copy into a running pod is not kept when the pod is re-created. Copy the file again after the pod is re-created, or make the file part of the pod when it is created. When you mount a ConfigMap, mount each file with `subPath`. Do not mount a ConfigMap over the whole directory. A ConfigMap is limited to 1 MiB in total.
- If the plugin directory is empty, not an absolute path, not a directory, not readable, or inside the application's own files, the server writes a warning to the log. Plugins that you create are then not available, but the plugins that are included with Core Editor still load.
- If the plugin directory does not exist and is outside the application, the server creates it.

On Windows, the default path is not an absolute path because it has no drive letter. Set `core.editor.plugins.root` to an absolute path, for example `C:\HCL\core-editor-plugins`.

## Configuring the Plugin Manifest Server

The following properties control the Plugin Manifest Server. They are custom properties of the **WCM WCMConfigService** resource environment provider (REP).

| Property | Default | Description |
|----------|---------|-------------|
| `core.editor.enabled` | `true` | If `false`, the endpoints `/v1/manifest`, `/v1/assets/*`, and `/login` answer with a `404` error, and Core Editor is hidden. For more information, refer to [Disabling Core Editor](configuration.md#disabling-core-editor). |
| `core.editor.plugins.root` | `/opt/HCL/core-editor-plugins` | The absolute path of the plugin directory. |
| `core.editor.plugins.requireAuth` | `false` | If `true`, a user must be logged in to the portal to request the manifest and the assets. Only the value `true` switches authentication on. Any other value switches it off. |
| `core.editor.plugins.on.load.failure` | `block` | Controls what happens when the manifest, a configuration file, or a plugin script cannot be loaded. For more information, refer to [When the Plugin Manifest Server is not available](#when-the-plugin-manifest-server-is-not-available). |

For instructions on setting service configuration properties, refer to [Setting service configuration properties](../../../../deployment/manage/config_portal_behavior/service_config_properties/index.md). In container deployments, `core.editor.enabled` also has the Helm value `incubator.configuration.coreEditor.enabled`. For more information, refer to [Enabling Core Editor](configuration.md#enabling-core-editor). Set the other properties in the same way as other WCM WCMConfigService properties in your deployment.

The values are read when the server starts. Restart the Portal server after you change a property.

For example, to require authentication on an on-premises deployment, run the following command. Replace the placeholders with the user ID and password of the WebSphere Application Server administrator. Use `-DpropValue="false"` to switch authentication off again.

```bash
/opt/HCL/wp_profile/ConfigEngine/ConfigEngine.sh create-resource-env-provider-custom-property -DproviderName="WCM WCMConfigService" -DpropName="core.editor.plugins.requireAuth" -DpropValue="true" -DWasUserid=<WAS_ADMIN_USER> -DWasPassword=<WAS_ADMIN_PASSWORD> -Drequired=false
```

## Security

- **Authentication:** By default, the manifest and the assets are available without a login, like the Core Editor script `editor-js-wrapper.js`. When `core.editor.plugins.requireAuth` is `true`, a request from a user who is not logged in is redirected to the portal login page. After the login, the user lands on the portal home page. If the personalized home page URL was renamed, the redirect ends on a `404` page. There is no role to map, and nothing to configure in WebSphere Application Server.
- **No secrets:** Anyone who can reach the endpoints can read the plugin and configuration files. Do not store secrets in them, even when `core.editor.plugins.requireAuth` is `true`.
- **Plugin code runs in the browser of every author:** Plugin code runs with the privileges of the page that contains the editor. Allow only administrators to write to the plugin directory, and review plugin code before you copy it there.
- **Integrity values:** The integrity value protects against a file that changed after the manifest was read. It is not transport security, because the manifest and the script arrive over the same connection. It also does not protect against a person who can write to the plugin directory, because the value is calculated from the files in that directory. Use HTTPS.
- **Read only:** The server has no endpoint that writes, uploads, or deletes files.
- **File access:** The server serves only files with safe names, checks the path of each file, and rejects a path that leaves the plugin directory.
- **Content security policy:** All scripts come from the same origin as the portal, so a policy with `script-src 'self'` is sufficient. If your policy uses nonces, the editor passes the nonce of the page to the plugin scripts.
- **Cross-origin requests:** The server does not send CORS headers. An application on a different origin needs a reverse proxy.

## When the Plugin Manifest Server is not available

The value of `core.editor.plugins.on.load.failure` determines what the WCM authoring portlet and Site Manager do when a required resource cannot be loaded:

- `block` (default): Core Editor does not start. The editor area shows an error message and a **Retry** button.
- `degrade`: Core Editor starts without the plugins that are not available. A warning is written to the browser console.

If the Plugin Manifest Server is not installed or is not running and the value is `block`, Core Editor cannot be used until you set the value to `degrade` or set `core.editor.enabled` to `false`.

!!! note
    Content Composer ignores `core.editor.plugins.on.load.failure` and `core.editor.enabled`. If the manifest, the configuration file, or a plugin cannot be loaded, Content Composer does not start the editor and shows an error message.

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
    - A `404` with no content means that `core.editor.enabled` is `false` or that the Plugin Manifest Server is not installed. On-premises, also check that the `CoreEditorPluginServer` application is started.

### Logging and tracing

The Plugin Manifest Server writes messages with the logger names of the package `com.hcl.dx.wcm.core.editor.plugin`. On HCL DX Core, the messages are in `SystemOut.log`.

| Level | Messages |
|-------|----------|
| INFO | The server started, the built-in plugins were extracted, and the manifest was built or rebuilt after a change. |
| WARNING | The plugin directory cannot be used, a file cannot be read, a symbolic link points outside the plugin directory, or a path was rejected. |

To trace the Plugin Manifest Server, enable the following trace string. For instructions, refer to [WCM logging and tracing](../../../../deployment/manage/troubleshooting/logging_and_tracing/wcm_logs.md).

| Trace string | Purpose |
|--------------|---------|
| `com.hcl.dx.wcm.core.editor.plugin.*=all` | All components of the Plugin Manifest Server. |
| `com.hcl.dx.wcm.core.editor.plugin.CoreEditorPluginServlet=all` | Request handling, settings, and plugin directory checks. |
| `com.hcl.dx.wcm.core.editor.plugin.RtePluginManifestService=all` | Manifest generation. |
| `com.hcl.dx.wcm.core.editor.plugin.PluginDirectoryRepository=all` | Directory scanning and file validation. |

For problems in the browser, refer to [Troubleshooting Core Editor](troubleshooting.md).

## Limitations

- The Plugin Manifest Server is read-only. You add, change, and remove files by copying files in the plugin directory.
- The server reads the local file system. You must copy each file to every pod or node.
- Files that you copy into a running pod are not kept when the pod is re-created.
- The server serves only `.js` files and `.nls.<locale>.json` translation files. A plugin cannot use style sheets or other files from the plugin directory.
- A plugin named `core-rte-plugins.js` in the plugin directory is ignored.
- The settings are read when the server starts. Restart the Portal server after you change a property.

???+ info "Related information"
    - [Understanding Core Editor](index.md)
    - [Configuring Core Editor for authoring applications](configuring_applications.md)
    - [Creating and deploying a Core Editor plugin](creating_plugins.md)
    - [Troubleshooting Core Editor](troubleshooting.md)
