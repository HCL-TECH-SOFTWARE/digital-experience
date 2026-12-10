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

If the console shows manifest fetch or HTTP errors, refer to [Manifest fails to load or returns errors](#manifest-fails-to-load-or-returns-errors).

### Content or markup changes after loading or saving

Core Editor validates content against its schema and the schemas of loaded plugins without writing messages to the browser console.

- When you open content created in another editor, Core Editor drops elements and attributes that do not match its schema. If you close the item without making edits, the original stored markup remains unchanged. If you edit and save the content, Core Editor overwrites the field with its own cleaned markup.
- When a plugin is not loaded, Core Editor removes markup that relies on that plugin when content loads. For example, tables require the `table` plugin, `<iframe>` elements require the `page-embed` plugin, and `<video>` and `<audio>` elements require the `media` plugin. Verify that the required plugins are loaded.
- Even when the `media` plugin is loaded, Core Editor removes existing `<video>` and `<audio>` elements that lack the `data-dx-media` attribute, such as elements created in another editor.

For more information about schema behavior and plugin requirements, refer to [Core Editor](index.md) and [Core Editor plugins](plugins.md).

## Enabling and default editor issues

### Core Editor is missing or not used as the default editor

If Core Editor does not appear in the rich text editor dropdown, or TinyMCE (Enhanced Editor) is used after you set Core Editor as the default, check the following settings:

- Verify that Core Editor is enabled. When `incubator.configuration.coreEditor.enabled` (containers) or `core.editor.enabled` (on-premises) is `false`, Core Editor is hidden and the default editor settings are ignored.
- For container deployments, verify that `incubator.configuration.coreEditor.default` is set to `true` in your Helm values and that you ran `helm upgrade`. When `true`, `incubator.configuration.coreEditor.default` sets `authoring.defaultRichTextEditor` and `inplaceEdit.defaultRichTextEditor` to `CoreEditor`.
- For on-premises deployments, verify that `authoring.defaultRichTextEditor` and `inplaceEdit.defaultRichTextEditor` are set to `CoreEditor` in the **WCM WCMConfigService** resource environment provider and that you restarted the Portal server.

For configuration steps, refer to [Enabling and disabling Core Editor](enabling.md) and [Configuring a rich text editor](../configuring_rich_text_editor.md).

## Plugin Manifest Server issues

### Manifest fails to load or returns errors

When the browser cannot retrieve or parse `/core-editor-plugins/v1/manifest`, Core Editor logs one of the following messages to the browser console and does not start:

| Level | Console message | Description |
|-------|-----------------|-------------|
| Warning | `Plugin manifest returned HTTP <status>` | The manifest request returned an error status. For `404` without a JSON body, the Plugin Manifest Server is not installed, the `CoreEditorPluginServer` application is not started, or the URL context root does not match `wcm.portalcontextroot`. For `404` with a JSON body containing `NOT_FOUND` or `ASSET_NOT_FOUND`, `NOT_FOUND` indicates that the requested endpoint path is invalid, and `ASSET_NOT_FOUND` indicates that the requested file does not exist. Open `https://<host>/<context-root>/core-editor-plugins/v1/manifest` to inspect the response. |
| Warning | `Failed to fetch plugin manifest from <URL>` or `Plugin manifest request failed: stall timeout after <n> ms` | The browser cannot reach the Plugin Manifest Server because the connection was refused or the server did not send data within 10 seconds. |
| Error | `Failed to parse plugin manifest: <error>` | The response is not valid JSON, such as a page of the portal or an error page of a proxy. Open the manifest URL in the browser and inspect the response. |

In the WCM authoring portlet and Site Manager, the editor then does not start. For the message in the editor area, refer to [Editor fails to load or start](#editor-fails-to-load-or-start).

![Browser console with the browser error Failed to load resource with a status of 404, the loader warning Plugin manifest returned HTTP 404, Plugin loading finished with 0 plugins, and the error CoreEditor Required plugin resources failed to load: plugin manifest failed: HTTP 404](../../../../../images/core_editor_log_console_required.png){ width="900" }

### Plugin directory and authentication issues

- If custom plugins and configuration files are missing while built-in plugins still load, verify that `core.editor.plugins.root` is set to a valid, readable absolute path outside the application files. On Windows, set `core.editor.plugins.root` to a path with a drive letter (such as `C:\HCL\core-editor-plugins`) because the default `/opt/HCL/core-editor-plugins` path lacks a drive letter.
- When `core.editor.plugins.requireAuth` is `true`, unauthenticated requests to the manifest or assets redirect to `<portal-context-root>/myportal`. If users receive a `404` error after logging in, verify that the personalized home page URL has not been renamed.
- If an application on a different origin cannot fetch the manifest or assets, configure a reverse proxy because the Plugin Manifest Server does not send CORS headers.

For more information, refer to [Plugin Manifest Server](plugin_manifest_server.md).

## Configuration file issues

### Configuration file has no effect

If a feature is missing or changes in a configuration file do not appear in Core Editor, verify the following items:

- If a feature such as tables, WCM links, WCM images, or the source code view is missing, verify that the manifest lists `core-rte-plugins.js`, check `plugins.include`, `plugins.exclude`, `plugins.includeBundles`, and `plugins.excludeBundles` in the application configuration file, and verify that the application supports the plugin.
- Confirm that the file name matches the exact file name assigned to the application (`core-editor-config-authoring.js`, `core-editor-config-inplace.js`, `core-editor-config-cc.js`, or `core-editor-config-presentation.js`).
- Open `https://<host>/<context-root>/core-editor-plugins/v1/manifest` and confirm that the file appears in `configFiles`.
- Hard reload the browser page containing the editor and check the browser console for messages about the configuration file. Editors already open in other tabs or sessions keep their previous configuration until reloaded.
- Check whether template or element settings override the configuration file. In the WCM authoring portlet, **Use stylesheet, hide fonts/size/color** hides **Formatting style**, **Font family**, **Font size**, **Font color**, and **Background color**, and disables `font-color` and `background-color`. In Content Composer, **Hide font/size/color** turns off **Formatting style**, **Font family**, **Font size**, **Font color**, and **Background color**, and turns off `font-color` and `background-color`. **Disable Source Mode** turns off the `code-view` plugin. A read-only editor does not use the `word-count` plugin.

For more information, refer to [Configuring Core Editor controls and plugins](configuring_applications.md) and [Core Editor limitations](limitations.md).

### Settings or plugin configurations are ignored

Check the browser console for the following warnings when a configuration file loads:

| Level | Console message | Description |
|-------|-----------------|-------------|
| Warning | `<file> did not set window.DxCoreEditorConfig (script error?); using the defaults` | The configuration file is empty, contains a JavaScript syntax or runtime error, or does not assign `window.DxCoreEditorConfig`. Core Editor falls back to its default settings. |
| Warning | `Ignored in <file>: <setting> (<reason>), ...` | The configuration file contains unsupported settings or invalid value types, such as `props.enableBold (must be true or false)` when using a string `"false"`, `props.enableNothing (unknown)` for unknown flags, or `plugins.exclude (must be a list of names)`. Core Editor ignores the listed settings and starts. |
| Warning, or Info for `plugin removed by filter` | `Settings at plugins.settings.<file> are unused; ...` or `Settings at plugins.settings.<file>.<plugin> are unused; ...` | Plugin settings did not match a loaded plugin. The text after the semicolon identifies the reason: `bundle not loaded`, `no plugin descriptor in bundle`, or `plugin removed by filter`. Verify that the outer key is the plugin file name without `.js` (such as `core-rte-plugins`) and the inner key is the plugin name. For more information, refer to [Plugin settings](plugins.md#plugin-settings). |

## Behavior customization and plugin issues

### Keyboard shortcuts, emoji filters, or image uploads fail

- If a custom keyboard shortcut in `props.featureConfig.keyboardShortcuts` does not run, verify that the modifier keys (`ctrlKey`, `altKey`, `shiftKey`, and `metaKey`) match the exact keys pressed, because each unspecified modifier defaults to `false`.
- If `props.featureConfig.emoji` filters do not apply, check the spelling of `excludesGroups` and `excludesShortcodes` (both include an `s`), and verify that group names match the documented case-insensitive group names.
- If the image upload option does not appear, set `props.enableImageUpload` to `true` alongside `props.featureConfig.image.uploadImage`. If the editor displays **Image upload failed. Please try again.**, verify that `uploadImage` returns a promise that resolves to a non-empty URL string and that the selected file meets `allowedTypes` and `maxUploadSizeBytes`.

For configuration examples and valid keys, refer to [Customizing Core Editor behavior](customizing_behavior.md).

### WCM pickers, image edits, or embedded pages do not work

- If a WCM plugin button (`wcm-image`, `wcm-link`, `wcm-tag`, or `wcm-remote-doc-link`) displays an error in Content Composer or does nothing in other applications, verify that the host page provides the required integration function (`performInsertImgIntoRTF`, `performInsertLinkIntoRTF`, `performInsertTagIntoField`, or `insertEcmLink`). In Content Composer, `wcm-image` appears only when Digital Asset Management (DAM) is enabled. For `wcm-remote-doc-link`, verify that Federated Documents is configured.
- If `edit-image` rejects a crop, resize, rotate, flip, brightness, contrast, or invert edit, the generated CSS exceeds WCM's 250-byte style attribute limit. If **Sharpen**, **Color levels**, or **Gamma** actions are unavailable, the image is an SVG, an animated image, or an external image whose pixels are blocked because it lacks CORS headers or HCL DX image proxy support.
- If `page-embed` displays an inactive placeholder or a generic notice instead of an embedded page, verify that `enabled` is `true` in `plugins.settings['core-rte-plugins']['page-embed']`, the target host and protocol match `sourcePolicies` and `allowedProtocols`, the embed snippet includes a `title` attribute, the `frame-src` directive in your CSP allows the host, and the target site's `frame-ancestors` directive allows framing.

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

### Toolbar button, icon, or translation issues

- If a plugin loads without errors but its toolbar button does not appear, verify that the `plugins` setting in the configuration file did not leave it out, verify that its descriptor defines both `action.toolbarIconLabel` (non-empty) and `action.onToolbarActionClick`, and check the browser console for the warning about an older cached copy (`[CoreEditor] coreEditorIntegration.js has no plugin support (an older cached copy?)`).
- If a custom plugin button does nothing when selected, the page might not provide a host page function that `action.onToolbarActionClick` calls (such as `insertHtmlAtCursor`). Update the plugin code to check with `typeof` that the function exists before calling it.
- If the toolbar displays an error icon for a custom plugin button, verify that `action.toolbarIconSrc` is defined. Core Editor ignores `action.isActive`, so custom buttons do not display a pressed state.
- If a custom plugin does not display translated strings, verify that `<plugin>.nls.<locale>.json` is placed directly in the root plugin directory (not in a subdirectory), uses the exact `<plugin>.js` base file name and lowercase hyphenated locale tag (such as `de` or `pt-br`), and contains a flat JSON object of string values. Core Editor ignores translation files created for `core-rte-plugins.js`.

For plugin structure requirements, refer to [Creating a Core Editor plugin](creating_plugins.md).

## Plugin deployment issues

### Plugin or configuration file is missing from the manifest

If a file you placed in the plugin directory does not appear in `plugins` or `configFiles` at `/core-editor-plugins/v1/manifest`, check the following causes and actions:

| Issue | Action |
|-------|--------|
| Invalid file name or extension | Rename the file using only letters, digits, periods, hyphens, and underscores, ending with `.js` for plugins or `.nls.<locale>.json` for translations. For configuration files, use lowercase letters, digits, and hyphens for `<context>` in `core-editor-config-<context>.js`. |
| File placed in a subdirectory | Move the file directly into the root of the plugin directory (`/opt/HCL/core-editor-plugins` by default). The server ignores subdirectories. |
| File named `core-rte-plugins.js` | Remove `core-rte-plugins.js` from the plugin directory. The server serves the built-in bundle from the application and ignores any file with that name in the plugin directory. |
| Configuration file checked under `plugins` | Look under `configFiles` in the manifest JSON instead of `plugins`. Files matching `core-editor-config-<context>.js` are never listed in `plugins`. |
| Insufficient file permissions or external symbolic link | Grant read permissions to the Portal server process user, and ensure any symbolic link resolves to a target inside the plugin directory. |
| Missing `items` entry or pod restart on containers | Add the file key under `items` in `configuration.core.customConfigMaps` (or `configuration.webEngine.customConfigMaps` for DX Compose) and run `helm upgrade`. Files copied into a running pod with `kubectl cp` are lost when the pod restarts. |

Check the [Plugin Manifest Server logs](#checking-plugin-manifest-server-logs) for specific warning messages about skipped files.

### Deployed file fails integrity check or does not update

| Level | Console message | Description |
|-------|-----------------|-------------|
| Error | `Failed to load plugin script: <file> (<reason>)` or `Failed to load configuration file: <file> (<reason>)` | The URL of the file failed or the integrity check failed. The reason `error, or the file does not match its integrity value` means that the file changed after the manifest was read. In this case, the browser also logs `Failed to find a valid digest in the 'integrity' attribute`. Reload the page to fetch a fresh manifest and file. |

If updates to an existing plugin or configuration file do not take effect:

- For container deployments, restart the Core or WebEngine pods (`kubectl rollout restart`) after updating a ConfigMap, because Kubernetes does not update files mounted with `subPath` (`items`) in running pods.
- For on-premises deployments, verify that you updated the file on every node serving the editor, then reload the browser page. Open editors keep the previous version until reloaded.

For deployment steps, refer to [Deploying Core Editor plugins](deploying_plugins.md).

## Logs and trace

### Checking Plugin Manifest Server logs

The Plugin Manifest Server writes messages using loggers in the `com.hcl.dx.wcm.core.editor.plugin` package. Messages at the `INFO` and `WARNING` levels appear in the server logs.

- On DX Core, check `SystemOut.log` (by default in `/opt/HCL/wp_profile/logs/WebSphere_Portal`). Each message contains the timestamp, the thread ID, the logger name shortened to 13 characters, the level (`I` for `INFO` and `W` for `WARNING`), and the message text.

    To filter `SystemOut.log` on DX Core for Plugin Manifest Server messages:

    ```bash
    grep -E "CoreEditorPlu|RtePluginMani|PluginDirecto" /opt/HCL/wp_profile/logs/WebSphere_Portal/SystemOut.log
    ```

- On DX Compose, check the `system-out-log` sidecar container by running `kubectl logs <pod> -n <namespace> -c system-out-log`. Each message contains the timestamp, the thread ID, the full class name of the logger, the level, and the message text.

    To filter DX Compose logs:

    ```bash
    kubectl logs <pod> -n <namespace> -c system-out-log | grep -E "com.hcl.dx.wcm.core.editor.plugin|CoreEditorPlu|RtePluginMani|PluginDirecto"
    ```

The server writes the same warning each time it scans the plugin directory, so warnings can appear multiple times for a single manifest build:

| Level | Message | Description |
|-------|---------|-------------|
| INFO | `Bundled Core RTE resource extracted to <path> (size <n> bytes, SHA-256=<value>)` | The server extracted the built-in `core-rte-plugins.js` bundle at startup. |
| INFO | `CoreEditorPluginServlet initialized` followed by the plugin root, bundled plugin root, assets base path, and `requireAuth` | The servlet initialized. Check the active plugin directory path and `requireAuth` setting in this message. |
| A | `CWWSR0221I: Application started: CoreEditorPluginServer` | The application server started the Plugin Manifest Server on DX Core. |
| INFO | `Plugin manifest built: <n> plugin(s) and <n> configuration file(s) in <directory>` or `Plugin files changed, plugin manifest rebuilt: ...` | The server built or rebuilt the manifest. Counts include `core-rte-plugins.js`. |
| WARNING | `Skipping core bundle filename in customer plugin root: <path>` | A file named `core-rte-plugins.js` exists in the plugin directory. Remove the file. |
| WARNING | `Skipping symlink pointing outside plugin root: <file>` | A symbolic link points outside the plugin directory and was excluded from the manifest. |
| WARNING | `Skipping file that the process user cannot read: <file>` or `Plugin file is not readable by the process user: <file>` | The server process user lacks read permission for the file, so the server omits it from the manifest and returns `404` for asset requests. |
| WARNING | `Path traversal attempt blocked: <file>` | The server blocked a request resolving outside the plugin directory and returned `404`. |

### Enabling trace for the Plugin Manifest Server

When you enable trace, the server writes `FINE` level diagnostic messages:

- On DX Core, the server does not write trace messages to `SystemOut.log`. By default, it writes them to `trace.log` in the same directory as `SystemOut.log`.
- On DX Compose, check the `trace-log` sidecar container for trace messages.

Choose the trace string that matches the issue you want to diagnose.

| Trace string | Description |
|--------------|-------------|
| `com.hcl.dx.wcm.core.editor.plugin.PluginDirectoryRepository=all` | Use this trace string when a file is missing from the manifest. The server logs each listed plugin or configuration file with its SHA-256 value, files it skipped because of an unsafe name, and allowed symbolic links. |
| `com.hcl.dx.wcm.core.editor.plugin.CoreEditorPluginServlet=all` | Use this trace string when a property such as `core.editor.plugins.root` or `core.editor.plugins.requireAuth` does not apply. The server logs details about how it reads its settings from the WCM configuration. |

For more information about enabling a trace string on DX Core, refer to [WCM logging and tracing](../../../../../deployment/manage/troubleshooting/logging_and_tracing/wcm_logs.md).

???+ info "Related information"
    - [Core Editor](index.md)
    - [Enabling and disabling Core Editor](enabling.md)
    - [Configuring Core Editor controls and plugins](configuring_applications.md)
    - [Plugin Manifest Server](plugin_manifest_server.md)
    - [Core Editor plugins](plugins.md)
    - [Creating a Core Editor plugin](creating_plugins.md)
    - [Deploying Core Editor plugins](deploying_plugins.md)
    - [WCM logging and tracing](../../../../../deployment/manage/troubleshooting/logging_and_tracing/wcm_logs.md)
