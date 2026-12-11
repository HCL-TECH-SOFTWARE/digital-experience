# Troubleshooting Core Editor

Use the messages that Core Editor writes in the browser and on the server to find the cause when Core Editor does not behave as expected. This topic describes where to find the messages, what they mean, and how to turn on trace. For supported features and limitations, refer to [Core Editor](index.md) and [Core Editor limitations](limitations.md).

## Core Editor loading and content issues

### Checking the browser console and network requests

When Core Editor fails to load or behaves unexpectedly, collect diagnostic information in the browser before looking up specific error messages.

1. Open the browser developer tools (**F12** or **Ctrl+Shift+I**), then select the **Console** tab.
2. Reload the page, reproduce the issue, and note any JavaScript exceptions and messages that start with `[CoreEditor]`, `[WCMCoreEditor]`, or `[DxRtePluginLoader]`.
    - Messages from the plugin and configuration loader start with `[DxRtePluginLoader]`.
    - Messages from the editor start with `[CoreEditor]` or `[WCMCoreEditor]`.
    - Messages without a prefix come from the browser, such as `Failed to load resource`.
3. Select the **Network** tab and verify that the following requests return status `200`, or `304` when the browser reuses a cached file:
    - `<context-root>/core-editor-plugins/v1/manifest`
    - Files in `<context-root>/core-editor-plugins/v1/assets/`
    - `rte-plugin-loader.js`
    - `editor-js-wrapper.js`

During a normal startup, Core Editor writes the following messages to the browser console. In Chrome, select the **Verbose** log level to view `Debug` messages:

| Level | Console message | Description |
|-------|-----------------|-------------|
| Info | `Plugin loading finished in <n> ms: <used> plugin(s)` or `Plugin loading finished in <n> ms: <used> of <total> plugin(s) used` | Core Editor finished loading plugins. The `<used> of <total>` format indicates that the `plugins` setting in the configuration file excluded some plugins. |
| Debug | `Loaded plugin bundle "<file>" with <n> plugin(s)` | Core Editor loaded a plugin file. Use this message to verify that a new plugin file loaded. |
| Debug | `Left out by the plugin filters (<n>): <names>` | The `plugins` setting in the configuration file excluded the listed plugins. |

### Editor fails to load or start

Core Editor does not start if the plugin manifest, configuration file, or any plugin script fails to load. Check the editor area and browser console for the following messages:

| Level | Console message | Description |
|-------|-----------------|-------------|
| Error | `[CoreEditor] Required plugin resources failed to load: <details>` | A required resource failed to load. The details identify the resource and reason, such as `plugin manifest: <URL> failed: HTTP 404` (prefixed with `inplace plugin preload` in Site Manager). In the WCM authoring portlet and Site Manager, the editor area displays **Core Editor could not load required plugins. Retry to try again.** and a **Retry** button. Resolve the error named in the accompanying console messages, then select **Retry** or reload the page. |
| Error | `[CoreEditor] Failed to load script: <URL>` or `[WCMCoreEditor] rte-plugin-loader.js is not loaded; the editor starts without plugins.` | An editor script, such as `rte-plugin-loader.js`, failed to load in the WCM authoring portlet. Check the request for `<URL>` on the **Network** tab. The message `[CoreEditor] Required plugin resources failed to load: Required Core Editor plugin loader is unavailable.` follows. |
| Warning | `[CoreEditor] coreEditorIntegration.js has no plugin support (an older cached copy?)` | The browser loaded an outdated cached copy of an editor script in the WCM authoring portlet, preventing plugins and toolbar buttons from working. The message `[CoreEditor] Required plugin resources failed to load: Core Editor plugin loader is unavailable.` follows. Clear the browser cache and hard reload the page. |
| UI error | **The rich text editor was not started because its plugins or configuration could not be loaded from `<URL>`. Reload the page to try again.** | Content Composer could not load the manifest, configuration file, or a plugin script because the Plugin Manifest Server returned an error or is not installed, a file failed its integrity check, or loading timed out. Content Composer does not provide a **Retry** button and leaves the stored field value unchanged. Open `https://<host>/<context-root>/core-editor-plugins/v1/manifest`, resolve the error, and reload the page. |

If the console shows manifest fetch or HTTP errors, refer to [Manifest fails to load or returns errors](#manifest-fails-to-load-or-returns-errors). If the console shows Content Security Policy violations, configure the policy as described in [Plugin Manifest Server - Editor loading sequence](plugin_manifest_server.md#editor-loading-sequence).

### Content or markup changes after loading or saving

Core Editor validates content against its schema and the schemas of loaded plugins without writing messages to the browser console.

- When you open content created in another editor, Core Editor drops elements and attributes that do not match its schema. If you close the item without making edits, the original stored markup remains unchanged. If you edit and save the content, Core Editor overwrites the field with its own cleaned markup.
- When a plugin is not loaded, Core Editor removes markup that relies on that plugin when content loads. For example, tables require the `table` plugin, `<iframe>` elements require the `page-embed` plugin, and `<video>` and `<audio>` elements require the `media` plugin. Verify that the required plugins are loaded.
- Even when the `media` plugin is loaded, Core Editor removes existing `<video>` and `<audio>` elements that lack the `data-dx-media` attribute, such as elements created in another editor.

For more information about schema behavior and plugin requirements, refer to [Core Editor](index.md) and [Core Editor plugins](plugins.md).

## Enabling and default editor issues

### Core Editor is missing or not used as the default editor

If Core Editor does not appear in the rich text editor dropdown, or TinyMCE (Enhanced Editor) is used after you set Core Editor as the default, check the settings for your deployment type.

=== "Containers"
    - Verify that `incubator.configuration.coreEditor.enabled` is set to `true` in your Helm values. When `incubator.configuration.coreEditor.enabled` is `false`, Core Editor is hidden and the default editor settings are ignored.
    - Verify that `incubator.configuration.coreEditor.default` is set to `true` in your Helm values and that you ran `helm upgrade`. When `true`, this property sets `authoring.defaultRichTextEditor` and `inplaceEdit.defaultRichTextEditor` to `CoreEditor`.

=== "On-Premises"
    - Verify that `core.editor.enabled` is set to `true`. When `core.editor.enabled` is `false`, Core Editor is hidden and the default editor settings are ignored.
    - Verify that `authoring.defaultRichTextEditor` and `inplaceEdit.defaultRichTextEditor` are set to `CoreEditor` in the **WCM WCMConfigService** resource environment provider and that you restarted the Portal server.

In the WCM authoring portlet, `authoring.defaultRichTextEditor` applies only to portlet instances that have no rich text editor selected. Verify the **Editor Options** of the portlet instance in both **Edit Shared Settings** and **Configure** modes.

For configuration steps, refer to [Enabling and disabling Core Editor](enabling.md) and [Configuring a rich text editor](../configuring_rich_text_editor.md).

## Plugin Manifest Server issues

### Manifest fails to load or returns errors

When the browser cannot retrieve or parse `/core-editor-plugins/v1/manifest`, Core Editor logs one of the following messages to the browser console and does not start:

| Level | Console message | Description |
|-------|-----------------|-------------|
| Warning | `Plugin manifest returned HTTP <status>` | The manifest request returned an error status. </br></br> - For `404` without a JSON body, the application server error page indicates that the request path is wrong, the URL context root does not match `wcm.portalcontextroot`, or the Plugin Manifest Server application is not started. </br>- For `404` with a JSON body containing `NOT_FOUND`, the request has no file name. </br>- For `404` with a JSON body containing `ASSET_NOT_FOUND`, the plugin directory has no readable file with the requested name, or the file name or extension is invalid. </br></br>Open `https://<host>/<context-root>/core-editor-plugins/v1/manifest` to inspect the response. |
| Warning | `Failed to fetch plugin manifest from <URL>` or `Plugin manifest request failed: stall timeout after <n> ms` | The browser cannot reach the Plugin Manifest Server because the connection was refused or the server did not send data within 10 seconds. |
| Error | `Failed to parse plugin manifest: <error>` | The response is not valid JSON, such as a page of the portal or an error page of a proxy. Open the manifest URL in the browser and inspect the response. |

In the WCM authoring portlet and Site Manager, the editor then does not start. For the message in the editor area, refer to [Editor fails to load or start](#editor-fails-to-load-or-start).

### Custom plugins are missing or manifest requests fail

If plugin files are missing or requests to the Plugin Manifest Server fail, check the following causes and actions:

| Issue | Action |
|-------|--------|
| Custom plugins and configuration files are missing while built-in plugins still load | Set `core.editor.plugins.root` to a valid, readable absolute path outside the application files. On Windows, use a path with a drive letter, such as `C:\HCL\core-editor-plugins`, because the default `/opt/HCL/core-editor-plugins` path lacks a drive letter. |
| `404` error after logging in when `core.editor.plugins.requireAuth` is `true` | Verify that the personalized home page URL still uses its original name. When `core.editor.plugins.requireAuth` is `true`, unauthenticated requests to the manifest or assets redirect to `<portal-context-root>/myportal`. |
| Application on a different origin cannot fetch the manifest or assets | Configure a reverse proxy. The Plugin Manifest Server does not send CORS headers. |

For more information, refer to [Plugin Manifest Server](plugin_manifest_server.md).

## Configuration file issues

### Features are missing or configuration file changes do not appear

If a feature is missing or changes in a configuration file do not appear in Core Editor, check the following causes and actions:

| Issue | Action |
|-------|--------|
| A feature such as tables, WCM links, WCM images, or the source code view is missing | Verify that the manifest lists `core-rte-plugins.js`. Check `plugins.include`, `plugins.exclude`, `plugins.includeBundles`, and `plugins.excludeBundles` in the application configuration file, and verify that the application supports the plugin. |
| Configuration file name does not match the application | Rename the file to the exact file name that the application uses: </br>- WCM authoring portlet: `core-editor-config-authoring.js` </br>- Site Manager: `core-editor-config-inplace.js` </br>- Content Composer: `core-editor-config-cc.js` </br>- Presentation Designer: `core-editor-config-presentation.js` |
| Manifest does not list the configuration file | Open `https://<host>/<context-root>/core-editor-plugins/v1/manifest` and confirm that the file appears in `configFiles`. If the file does not appear, refer to [Plugin or configuration file is missing from the manifest](#plugin-or-configuration-file-is-missing-from-the-manifest). |
| Editor still uses the previous configuration | Clear the browser cache, refresh the editor page, and check the browser console for configuration file messages. Editors open in other tabs or sessions continue to use the previous configuration until you refresh those pages. |
| Template or element settings override the configuration file | Check the template and element settings. </br>- In the WCM authoring portlet, **Use stylesheet, hide fonts/size/color** hides **Formatting style**, **Font family**, **Font size**, **Font color**, and **Background color**, and disables `font-color` and `background-color`. </br>- In Content Composer, **Hide font/size/color** turns off **Formatting style**, **Font family**, **Font size**, **Font color**, **Background color**, `font-color`, and `background-color`. **Disable Source Mode** turns off the `code-view` plugin. A read-only editor does not use the `word-count` plugin. |

For more information, refer to [Configuring Core Editor controls and plugins](configuring_applications.md) and [Core Editor limitations](limitations.md).

### Settings or plugin configurations are ignored

Check the browser console for the following warnings when a configuration file loads:

| Level | Console message | Description |
|-------|-----------------|-------------|
| Warning | `<file> did not set window.DxCoreEditorConfig (script error?); using the defaults` | The configuration file is empty, contains a JavaScript syntax or runtime error, or does not assign `window.DxCoreEditorConfig`. Core Editor falls back to its default settings. |
| Warning | `Ignored in <file>: <setting> (<reason>), ...` | The configuration file contains settings that Core Editor does not accept. The reason after each setting identifies the cause: </br>- `(set by the host)`: The setting is set by the application, such as `props.id` or `props.locale`. </br>- `(unknown)`: The setting does not exist, such as `props.enableNothing`. </br>- `(internal flag)`: The setting is reserved for internal use. </br>- `(must be true or false)`: The setting has a value that is not `true` or `false`, such as the string `"false"` for `props.enableBold`. </br>- `(must be a list of names)`: The setting has a value that is not a list of names, such as for `plugins.exclude`. </br></br>Core Editor ignores the listed settings and starts. |
| Warning, or Info for `plugin removed by filter` | `Settings at plugins.settings.<file> are unused; ...` or `Settings at plugins.settings.<file>.<plugin> are unused; ...` | Plugin settings do not match a loaded plugin. Verify that the outer key is the plugin bundle name (such as `core-rte-plugins`) and the inner key is the plugin name (matching the identifier used in `plugins.include` and `plugins.exclude`). For more information, refer to [Plugin settings](plugins.md#plugin-settings). |

## Behavior customization and plugin issues

### Keyboard shortcuts, emoji filters, or image uploads fail

If custom behavior settings do not work as expected, check the following causes and actions:

| Issue | Action |
|-------|--------|
| A custom keyboard shortcut in `props.featureConfig.keyboardShortcuts` does not run | Verify that `ctrlKey`, `altKey`, `shiftKey`, and `metaKey` match the exact keys that you press. Each modifier that you do not specify defaults to `false`. |
| `props.featureConfig.emoji` filters do not apply | Check the spelling of `excludesGroups` and `excludesShortcodes`, which both include an `s`. Verify that the group names match the documented group names. Group names are not case-sensitive. |
| Image upload option does not appear | Set `props.enableImageUpload` to `true` and define `props.featureConfig.image.uploadImage`. |
| Editor displays **Image upload failed. Please try again.** | Verify that `uploadImage` returns a promise that resolves to a non-empty URL string and that the selected file meets `allowedTypes` and `maxUploadSizeBytes`. |

For configuration examples and valid keys, refer to [Customizing Core Editor behavior](customizing_behavior.md).

### WCM pickers, image edits, or embedded pages do not work

If WCM plugins, image editing, or embedded pages do not work as expected, check the following causes and actions:

| Issue | Action |
|-------|--------|
| A WCM plugin button displays an error in Content Composer or does nothing in other applications | Verify that the host page provides the integration function for the plugin: </br>- `wcm-image`: `performInsertImgIntoRTF` </br>- `wcm-link`: `performInsertLinkIntoRTF` </br>- `wcm-tag`: `performInsertTagIntoField` </br>- `wcm-remote-doc-link`: `insertEcmLink` </br></br>In Content Composer, `wcm-image` appears only when you enable Digital Asset Management (DAM). For `wcm-remote-doc-link`, verify that you configured Federated Documents. |
| `edit-image` rejects an edit and displays **This image's style is too long to save in the content library together with its edits. Undo the crop, rotation, flip or a color setting and try again.** | Undo a crop, rotation, flip, or color setting, and then try again. WCM limits each image attribute to 250 bytes, and the existing `style` of the image counts toward this limit. |
| **Sharpen**, **Color levels**, or **Gamma** actions are unavailable | These actions do not support SVG images, animated images, or external images that lack CORS headers or HCL Digital Experience (DX) image proxy support, because the browser blocks access to their pixels. |
| `page-embed` displays an inactive placeholder or a generic notice instead of an embedded page | Verify the following: </br>- `enabled` is `true` in `plugins.settings['core-rte-plugins']['page-embed']`. </br>- The target host and protocol match `sourcePolicies` and `allowedProtocols`. </br>- The embed snippet includes a `title` attribute. </br>- The `frame-src` directive in your Content Security Policy (CSP) allows the host. </br>- The `frame-ancestors` directive of the target site allows framing. |

For plugin details and settings, refer to [Core Editor plugins](plugins.md).

## Custom plugin issues

### Custom plugin fails to load or throws factory errors

Check the browser console for the following messages when a custom plugin file fails to register or initialize:

| Level | Console message | Description |
|-------|-----------------|-------------|
| Warning | `No factory found at window.RtePlugins.<name>` | The factory function name registered on `window.RtePlugins` does not match the plugin file name without `.js`, or the script contains a syntax error. |
| Warning | `Plugin factory "<name>" returned nothing` or `Plugin factory "<name>" returned an unrecognized shape` | The factory function did not return an object with `plugins`, `action`, or `extension`. Core Editor skips the file. |
| Error | `Plugin factory "<name>" threw: <error>` | The factory function threw an exception during initialization. Core Editor skips only that file. |
| Warning | `Plugin name "<name>" is used by <a> and <b>. Both are kept; rename one of them` | Two plugins share the same `name` property, which can cause duplicate toolbar buttons. Assign a unique prefix to each plugin name. |

### Toolbar buttons, icons, or translations do not work

If a custom plugin button or its translated strings do not work as expected, check the following causes and actions:

| Issue | Action |
|-------|--------|
| A plugin loads without errors, but its toolbar button does not appear | Verify the following: </br>- The `plugins` setting in the configuration file does not exclude the plugin. </br>- The descriptor defines a non-empty `action.toolbarIconLabel` and `action.onToolbarActionClick`. </br>- The browser console does not show `[CoreEditor] coreEditorIntegration.js has no plugin support (an older cached copy?)`. If it does, clear the browser cache and refresh the page. |
| A custom plugin button does nothing when you select it | The page might not provide a host page function that `action.onToolbarActionClick` calls, such as `insertHtmlAtCursor`. Update the plugin code to use `typeof` to check that the function exists before calling it. |
| The toolbar displays an error icon for a custom plugin button | Verify that the descriptor defines `action.toolbarIconSrc`. |
| The toolbar displays a broken-image icon for a custom plugin button | Verify that `action.toolbarIconSrc` is a valid SVG data URI. Core Editor does not validate the value. |
| A custom plugin button does not display a pressed state | Core Editor ignores `action.isActive`, so custom buttons do not display a pressed state. |
| A custom plugin does not display translated strings | Verify that the translation file meets the following requirements: </br>- The file is directly in the root plugin directory, not in a subdirectory. </br>- The file name uses the `<plugin>.nls.<locale>.json` format, with the exact `<plugin>.js` base file name and a lowercase, hyphenated locale tag, such as `de` or `pt-br`. </br>- The file contains a flat JSON object of string values. </br></br>Core Editor ignores translation files for `core-rte-plugins.js`. |

For plugin structure requirements, refer to [Creating Core Editor plugins](creating_plugins.md).

## Plugin deployment issues

### Plugin or configuration file is missing from the manifest

If a file you placed in the plugin directory does not appear in `plugins` or `configFiles` at `/core-editor-plugins/v1/manifest`, check the following causes and actions:

| Issue | Action |
|-------|--------|
| Invalid file name or extension | Rename the file using only letters, digits, periods, hyphens, and underscores, ending with `.js` for plugins or `.nls.<locale>.json` for translations. For configuration files, use lowercase letters, digits, and hyphens for `<context>` in `core-editor-config-<context>.js`. |
| File placed in a subdirectory | Move the file directly into the root of the plugin directory (`/opt/HCL/core-editor-plugins` by default). The server ignores subdirectories. |
| File named `core-rte-plugins.js` | Remove `core-rte-plugins.js` from the plugin directory. The server serves the built-in bundle from the application and ignores any file with that name in the plugin directory. |
| Configuration file checked under `plugins` | Look under `configFiles` in the manifest JSON instead of `plugins`. Files matching `core-editor-config-<context>.js` are never listed in `plugins`. |
| Insufficient file permissions or external symbolic link | Grant read permissions to the server process user, and ensure any symbolic link resolves to a target inside the plugin directory. In container deployments, DX Core and DX Compose both run as `dx_user` (user ID `1000`). |
| Missing `items` entry or pod restart on containers | Add the file key under `items` in `configuration.core.customConfigMaps` (or `configuration.webEngine.customConfigMaps` for HCL DX Compose) and run `helm upgrade`. Files copied into a running pod with `kubectl cp` are lost when the pod restarts. |

Check the [Plugin Manifest Server logs](#checking-plugin-manifest-server-logs) for specific warning messages about skipped files.

### Deployed file fails integrity check or does not update

| Level | Console message | Description |
|-------|-----------------|-------------|
| Error | `Failed to load plugin script: <file> (<reason>)` or `Failed to load configuration file: <file> (<reason>)` | The URL of the file failed or the integrity check failed. The reason `error, or the file does not match its integrity value` means that the file changed after the manifest was read. In this case, the browser also logs `Failed to find a valid digest in the 'integrity' attribute`. Reload the page to fetch a fresh manifest and file. |

If updates to an existing plugin or configuration file do not take effect, follow the steps for your deployment type:

=== "Containers"
    Run `kubectl rollout restart` to restart the Core or WebEngine pods after you update a ConfigMap. Running pods do not pick up changes to files that `items` mounts with `subPath`.

=== "On-Premises"
    Update the file on every node that serves the editor, then refresh the browser page. Editors that are already open continue to use the previous version until you refresh their pages.

For deployment steps, refer to [Deploying Core Editor plugins](deploying_plugins.md).

## Logging and tracing

The Plugin Manifest Server writes `INFO` and `WARNING` messages to the server logs by default. Check these logs first. If the logs do not show the cause of the issue, enable trace to collect detailed `FINE` level messages.

### Checking Plugin Manifest Server logs

The Plugin Manifest Server writes messages by using loggers in the `com.hcl.dx.wcm.core.editor.plugin` package.

=== "Containers"
    - In DX Core, check the `system-out-log` sidecar container of the Core pod by running `kubectl logs <pod> -n <namespace> -c system-out-log`.

        To filter the logs for Plugin Manifest Server messages:

        ```bash
        kubectl logs <pod> -n <namespace> -c system-out-log | grep -E "CoreEditorPlu|RtePluginMani|PluginDirecto"
        ```

    - In DX Compose, check the `system-out-log` sidecar container by running `kubectl logs <pod> -n <namespace> -c system-out-log`.

        To filter DX Compose logs:

        ```bash
        kubectl logs <pod> -n <namespace> -c system-out-log | grep -E "com.hcl.dx.wcm.core.editor.plugin|CoreEditorPlu|RtePluginMani|PluginDirecto"
        ```

=== "On-Premises"
    Check `SystemOut.log` (located in `/opt/HCL/wp_profile/logs/WebSphere_Portal` by default).

    To filter `SystemOut.log` for Plugin Manifest Server messages:

    ```bash
    grep -E "CoreEditorPlu|RtePluginMani|PluginDirecto" /opt/HCL/wp_profile/logs/WebSphere_Portal/SystemOut.log
    ```

The server writes the same warning each time it scans the plugin directory, so warnings can appear multiple times for a single manifest build:

| Level | Message | Description |
|-------|---------|-------------|
| INFO | `Bundled Core RTE resource extracted to <path> (size <n> bytes, SHA-256=<value>)` | The server extracted the built-in `core-rte-plugins.js` bundle at startup. |
| INFO | `CoreEditorPluginServlet initialized` followed by the plugin root, bundled plugin root, assets base path, and `requireAuth` | The servlet initialized. Check the active plugin directory path and `requireAuth` setting in this message. |
| A | `CWWSR0221I: Application started: CoreEditorPluginServer` | The application server started the Plugin Manifest Server on DX Core. |
| A | `CWWKZ0001I: Application core-editor-plugin-server started` | The application server started the Plugin Manifest Server on DX Compose. |
| INFO | `Plugin manifest built: <n> plugin(s) and <n> configuration file(s) in <directory>` or `Plugin files changed, plugin manifest rebuilt: ...` | The server built or rebuilt the manifest. Counts include `core-rte-plugins.js`. |
| WARNING | `Skipping core bundle filename in customer plugin root: <path>` | A file named `core-rte-plugins.js` exists in the plugin directory. Remove the file. |
| WARNING | `Skipping symlink pointing outside plugin root: <file>` | A symbolic link points outside the plugin directory and was excluded from the manifest. |
| WARNING | `Skipping file that the process user cannot read: <file>` or `Plugin file is not readable by the process user: <file>` | The server process user lacks read permission for the file, so the server omits it from the manifest and returns `404` for asset requests. |
| WARNING | `Path traversal attempt blocked: <file>` | The server blocked a request resolving outside the plugin directory and returned `404`. |

### Enabling tracing for the Plugin Manifest Server

Tracing is off by default. To collect trace messages, perform the following steps:

1. Choose the trace string that matches the issue:

    | Trace string | Description |
    |--------------|-------------|
    | `com.hcl.dx.wcm.core.editor.plugin.PluginDirectoryRepository=all` | Use this trace string when a file is missing from the manifest. The server logs each listed plugin or configuration file with its SHA-256 value, files it skipped because of an unsafe name, and allowed symbolic links. |
    | `com.hcl.dx.wcm.core.editor.plugin.CoreEditorPluginServlet=all` | Use this trace string when a property such as `core.editor.plugins.root` or `core.editor.plugins.requireAuth` does not apply. The server logs details about how it reads its settings from the WCM configuration. |

2. Enable the trace string for your deployment:

    === "Containers"
        - In DX Core:

            1. Add the trace string with the `wp_profile` component to `logging.core.level` in your `custom-values.yaml` file. For the steps, refer to [Configure and Access Logs](../../../../../deployment/manage/container_configuration/troubleshooting/configure_access_helm_logs.md#setting-the-log-configuration-for-a-dx-application).
            2. Configure a sidecar container for `trace.log`. Core writes trace messages to `trace.log`. For the steps, refer to [Configure Core Sidecar Logging](../../../../../deployment/install/container/helm_deployment/preparation/optional_tasks/optional_core_sidecar_log.md#configure-custom-sidecar-containers).
            3. Run `helm upgrade`.

        - In DX Compose:

            1. Add the trace string without the `wp_profile` component to `logging.webEngine.level` in your Helm values. For the steps, refer to [Trace logging](https://help.hcl-software.com/digital-experience/dx-compose/latest/deploy_dx/manage/working_with_compose/troubleshooting/logging_and_tracing/adsyslog/#trace-logging){target="_blank"}.
            2. Run `helm upgrade`.

            You can also add the trace string in the **Enable Tracing** portlet.

    === "On-Premises"
        Add the trace string in the Integrated Solutions Console or the **Enable Tracing** portlet. For the steps, refer to [HCL Web Content Manager tracing](../../../../../deployment/manage/troubleshooting/logging_and_tracing/wcm_logs.md).

3. Reproduce the issue.
4. Check the trace messages:

    === "Containers"
        - In DX Core, check the sidecar container that you configured for `trace.log` by running `kubectl logs <pod> -n <namespace> -c <sidecar-container-name>`.
        - In DX Compose, check the `trace-log` sidecar container by running `kubectl logs <pod> -n <namespace> -c trace-log`. The WebEngine pod always includes this sidecar container.

    === "On-Premises"
        Check `trace.log`. By default, the server writes `trace.log` to the same directory as `SystemOut.log`. The server does not write trace messages to `SystemOut.log`.

5. After you collect the information, remove the trace string by using the same method that you used to add it. Trace output can consume disk space and system resources.
