# Troubleshooting Core Editor

Use the messages that Core Editor writes in the browser and on the server to find the cause when Core Editor does not behave as expected. The topic describes where to find the messages, what they mean, and how to switch on trace. For the supported features and limitations, refer to [Core Editor](index.md).

## Core Editor is not available

If Core Editor does not appear in the rich text editor dropdown, or the platform default editor is used although Core Editor is set as the default, check that `core.editor.enabled` is not set to `false`. When `core.editor.enabled` is `false`, Core Editor is hidden and the default setting is ignored. For more information, refer to [Enabling Core Editor](enabling.md#enabling-core-editor) and [Setting Core Editor as the default rich text editor](enabling.md#setting-core-editor-as-the-default-rich-text-editor).

<!--Moved verbatim from configuration.md (Enabling Core Editor, Helm tab) on 2026-12-03. To rework: "the Using REP properties tab" does not exist on this page, and the behavior of the REP properties when coreEditor.default is false is not verified (SME).-->
These Helm values correspond to the **WCM WCMConfigService** REP custom properties that the **Using REP properties** tab describes:

- `coreEditor.enabled` sets `core.editor.enabled` to the same value.
- When `true`, `coreEditor.default` sets `authoring.defaultRichTextEditor` and `inplaceEdit.defaultRichTextEditor` to `CoreEditor`.

<!--Moved verbatim from configuration.md (Setting Core Editor as the default rich text editor, Helm tab) on 2026-12-03. To rework or drop: "This parameter" has no antecedent on this page, and it repeats the bullet above. The reference sentence that followed it ("Refer to Using Helm values for the configuration reference.") was dropped because the step now gives the full key.-->
This parameter provisions both `authoring.defaultRichTextEditor=CoreEditor` and `inplaceEdit.defaultRichTextEditor=CoreEditor`.

## Core Editor does not load or behave unexpectedly

Collect the information in the browser, and then look up the messages in [Messages in the browser console](#messages-in-the-browser-console).

1. Open the developer tools of the browser (F12 or Ctrl+Shift+I), and then open the **Console** tab.
2. Reload the page, reproduce the issue, and note the JavaScript exceptions and the messages that start with `[CoreEditor]`, `[WCMCoreEditor]`, or `[DxRtePluginLoader]`.
3. Open the **Network** tab and check that the following requests succeed with the status `200`, or `304` when the browser reuses a cached file:

    - `<context-root>/core-editor-plugins/v1/manifest`
    - The files in `<context-root>/core-editor-plugins/v1/assets/`
    - `rte-plugin-loader.js`
    - `editor-js-wrapper.js`

## Messages in the browser console

Messages of the loader of plugins and configuration files start with `[DxRtePluginLoader]`. Messages of the editor itself start with `[CoreEditor]` or `[WCMCoreEditor]`. Messages without a prefix come from the browser, for example `Failed to load resource`. Chrome shows debug messages, for example `Loaded plugin bundle`, only if you select the level **Verbose** in the console.

### Start of Core Editor

| Level | Console message | Meaning |
|-------|-----------------|---------|
| Info | `Plugin loading finished in <n> ms: <used> plugin(s)` or `Plugin loading finished in <n> ms: <used> of <total> plugin(s) used` | The normal message of a page. The form `<used> of <total>` means that the `plugins` setting of the configuration file left out some plugins. |
| Debug | `Loaded plugin bundle "<file>" with <n> plugin(s)` | A plugin file was loaded. Use this message to check that a new plugin file was loaded. |
| Debug | `Left out by the plugin filters (<n>): <names>` | The `plugins` setting of the configuration file left out these plugins. |

**Browser console: the configuration file limits the plugins (all log levels shown)**

![Browser console with the messages Loaded plugin bundle, Settings for page-embed are unused because the plugin was removed by a filter, Left out by the plugin filters, and Plugin loading finished in 246 ms: 1 of 33 plugins used](../../../../../images/core_editor_log_console_filtered.png){ width="900" }

### The manifest cannot be loaded

| Level | Console message | Meaning |
|-------|-----------------|---------|
| Warning | `Plugin manifest returned HTTP <status>` | The request for the manifest returned an error status. For `404`, the Plugin Manifest Server is not installed or not started, or the context root is wrong. Open `https://<host>/<context-root>/core-editor-plugins/v1/manifest` to check the response. |
| Warning | `Failed to fetch plugin manifest from <URL>` or `Plugin manifest request failed: stall timeout after <n> ms` | The Plugin Manifest Server cannot be reached, for example because the connection is refused, or it did not send data for 10 seconds. |
| Error | `Failed to parse plugin manifest: <error>` | The response is not JSON, for example a page of the portal or an error page of a proxy. Open the manifest URL in the browser and check the response. |

In the WCM authoring portlet and Site Manager, the editor then does not start. For the message in the editor area, refer to [Messages of the editor](#messages-of-the-editor).

**Browser console, WCM authoring portlet: the manifest is not available (all log levels shown)**

The first message is from the browser. It reports the failed request. The warning is from the plugin loader. The last message is from the editor.

![Browser console with the browser error Failed to load resource with a status of 404, the loader warning Plugin manifest returned HTTP 404, Plugin loading finished with 0 plugins, and the error CoreEditor Required plugin resources failed to load: plugin manifest failed: HTTP 404](../../../../../images/core_editor_log_console_required.png){ width="900" }

### A file cannot be loaded

| Level | Console message | Meaning |
|-------|-----------------|---------|
| Error | `Failed to load plugin script: <file> (<reason>)` or `Failed to load configuration file: <file> (<reason>)` | The URL of the file failed, or the integrity check failed. The reason `error, or the file does not match its integrity value` means that the file changed after the manifest was read. In this case, the browser also writes the message `Failed to find a valid digest in the 'integrity' attribute`. Reload the page. |

### The configuration file

| Level | Console message | Meaning |
|-------|-----------------|---------|
| Warning | `<file> did not set window.DxCoreEditorConfig (script error?); using the defaults` | The configuration file is empty, has a script error, or does not set `window.DxCoreEditorConfig`. The editor uses its default settings. |
| Warning | `Ignored in <file>: <setting> (<reason>), ...` | The configuration file contains settings that are not supported. The message names each setting and the reason, for example `props.enableBold (must be true or false)`, `props.enableNothing (unknown)`, or `plugins.exclude (must be a list of names)`. The settings are ignored and the editor still starts. |
| Warning, or Info for `plugin removed by filter` | `Settings at plugins.settings.<file> are unused; ...` or `Settings at plugins.settings.<file>.<plugin> are unused; ...` | The settings do not reach a plugin. The text after the semicolon gives the reason: `bundle not loaded`, `no plugin descriptor in bundle`, or `plugin removed by filter`. The first key must be the file name without `.js`, and the second key must be the plugin name. For more information, refer to [Plugin settings](plugins.md#plugin-settings). |

**Browser console: a configuration file with settings that are not supported (all log levels shown)**

![Browser console with the loader warning Ignored in core-editor-config-presentation.js for enableBold, enableNothing, and plugins.exclude, and Plugin loading finished with 33 plugins](../../../../../images/core_editor_log_console_config_ignored.png){ width="900" }

### The plugins

| Level | Console message | Meaning |
|-------|-----------------|---------|
| Warning | `No factory found at window.RtePlugins.<name>` | The name in `window.RtePlugins['<name>']` does not match the file name without `.js`, or the script has a syntax error. |
| Warning | `Plugin factory "<name>" returned nothing` or `Plugin factory "<name>" returned an unrecognized shape` | The factory function returned nothing, or a value that has no `plugins`, `action`, or `extension`. The file is skipped. |
| Error | `Plugin factory "<name>" threw: <error>` | The factory function threw an error. Only that file is skipped. |
| Warning | `Plugin name "<name>" is used by <a> and <b>. Both are kept; rename one of them` | Two plugins have the same name. Both are kept, and a button can appear twice. Use a unique name. |

**Browser console: plugins with mistakes (all log levels shown)**

![Browser console with the loader messages for a plugin name that two plugins use, a script without a factory function, factory functions that returned nothing or an unrecognized shape, and a factory function that threw an error](../../../../../images/core_editor_log_console_problems.png){ width="900" }

### Messages of the editor

| Level | Console message | Meaning |
|-------|-----------------|---------|
| Error | `[CoreEditor] Required plugin resources failed to load: <details>` | A required resource failed to load. The details name the resource and the reason, for example `plugin manifest: <URL> failed: HTTP 404`. In Site Manager, they start with `inplace plugin preload`. The editor area shows the message **Core Editor could not load required plugins. Retry to try again.** and a **Retry** button. Fix the cause that the other messages name, and then select **Retry** or reload the page. This applies to the WCM authoring portlet and Site Manager. |
| Error | `[CoreEditor] Failed to load script: <URL>` or `[WCMCoreEditor] rte-plugin-loader.js is not loaded; the editor starts without plugins.` | A script of the editor, for example `rte-plugin-loader.js`, could not be loaded. Check the request for `<URL>` in the **Network** tab. The message `[CoreEditor] Required plugin resources failed to load: Required Core Editor plugin loader is unavailable.` follows. This applies to the WCM authoring portlet. |
| Warning | `[CoreEditor] coreEditorIntegration.js has no plugin support (an older cached copy?)` | The browser uses an old cached copy of a script of the editor, so plugins and their buttons do not work. The message `[CoreEditor] Required plugin resources failed to load: Core Editor plugin loader is unavailable.` follows it. Clear the cache of the browser and hard reload the page. This applies to the WCM authoring portlet. |

**WCM authoring portlet: the message in the editor area**

![The editor area of a rich text field in the WCM authoring portlet with the message Core Editor could not load required plugins. Retry to try again. and a Retry button](../../../../../images/core_editor_ui_required_plugins.png){ width="900" }

## Problems without a message in the console

| Symptom | Cause and action |
|---------|------------------|
| Content is changed or removed after you open it in Core Editor | Core Editor removes content that does not match its schema when the content is loaded or saved. A plugin that is not loaded cannot keep its markup. For example, tables need the `table` plugin, iframes need the `page-embed` plugin, and video and audio need the `media` plugin. Check that the plugin is loaded. For more information, refer to [Core Editor](index.md). |
| No manifest entry for your file | The file name is not valid, the file is in a subdirectory, the file is a configuration file, which the manifest lists in `configFiles` and not in `plugins`, the Portal server process cannot read the file, the file is a symbolic link that points outside the plugin directory, or the file is named `core-rte-plugins.js`. For the reason, check the [log of the Plugin Manifest Server](#plugin-manifest-server). |
| A plugin loaded but no button appears | The plugin was left out by the `plugins` setting of the configuration file. Or its descriptor lacks `toolbarIconLabel` or `onToolbarActionClick`, so that the editor ignores the button. Or the message about an older cached copy appears. |
| A plugin button does nothing | The page does not provide a function that the plugin calls: `performInsertImgIntoRTF` for `wcm-image`, `performInsertLinkIntoRTF` for `wcm-link`, `performInsertTagIntoField` for `wcm-tag`, and `insertEcmLink` for `wcm-remote-doc-link`. In Content Composer, the button shows an error message when the dialog cannot be opened. |
| A feature such as tables, WCM links, WCM images, or the source code view is missing | The plugin is not loaded. Check that the manifest lists `core-rte-plugins.js`, and check `plugins.include`, `plugins.exclude`, `plugins.includeBundles`, and `plugins.excludeBundles` in the configuration file of the application. Some plugins are not offered in every application. For more information, refer to [Configuring Core Editor for authoring applications](configuring_applications.md). |
| A configuration file has no effect | The name of the file is not the name of the application, for example `core-editor-config-cc.js` for Content Composer, the manifest does not list the file in `configFiles`, or the page was not reloaded after the change. Hard reload the page, and check the console for the messages about the configuration file. For the names of the files, refer to [Configuring Core Editor for authoring applications](configuring_applications.md). |
| An embedded page is not available or is not shown | The `page-embed` plugin is disabled, the host is not in `sourcePolicies`, or the protocol is not in `allowedProtocols`. The `frame-src` directive of the content security policy can also block the page. In this case, the editor shows a generic notice. For more information, refer to [page-embed](plugins.md#page-embed). |
| Content Composer shows **The rich text editor was not started because its plugins or configuration could not be loaded from <URL>. Reload the page to try again.** | The Plugin Manifest Server answers with an error or is not installed, a plugin or the configuration file failed its integrity check, or loading took too long. Content Composer does not start Core Editor without its plugins and has no **Retry** button. Open `https://<host>/<context-root>/core-editor-plugins/v1/manifest`, fix the cause, and reload the page. |

## Plugin Manifest Server

The Plugin Manifest Server writes messages with the logger names of the package `com.hcl.dx.wcm.core.editor.plugin`. The messages at the levels INFO and WARNING are in the log of the server:

- **HCL DX Core:** `SystemOut.log`, which is by default in `/opt/HCL/wp_profile/logs/WebSphere_Portal`. A message has the following parts: the timestamp, the ID of the thread, the logger name that is shortened to 13 characters, the level (`I` for INFO and `W` for WARNING), and the text.
- **WebEngine (container deployments):** The log of WebEngine has the timestamp, the ID of the thread, the full class name of the logger, the level, and the text.

In container deployments, logging sidecar containers show the logs of the server. To read the messages, run `kubectl logs <pod> -n <namespace> -c system-out-log`.

### Messages in the log

The server writes the same warning each time that it scans the plugin directory, so a warning can appear several times for one manifest build.

| Level | Message | Meaning |
|-------|---------|---------|
| INFO | `Bundled Core RTE resource extracted to <path> (size <n> bytes, SHA-256=<value>)` | The built-in plugins file `core-rte-plugins.js` was extracted when the server started. |
| INFO | `CoreEditorPluginServlet initialized` followed by the plugin root, the bundled plugin root, the assets base path, and `requireAuth` | The server started. Check the plugin directory and `requireAuth` in this message. |
| A | `CWWSR0221I: Application started: CoreEditorPluginServer` | The application server started the Plugin Manifest Server. Use this message to check that the application started. HCL DX Core only. |
| INFO | `Plugin manifest built: <n> plugin(s) and <n> configuration file(s) in <directory>` or `Plugin files changed, plugin manifest rebuilt: ...` | The manifest was built, or rebuilt after a file in the plugin directory changed. The counts include `core-rte-plugins.js`. |
| WARNING | `Skipping core bundle filename in customer plugin root: <path>` | The file `core-rte-plugins.js` is in the plugin directory. The server ignores it. Remove it. |
| WARNING | `Skipping symlink pointing outside plugin root: <file>` | A symbolic link points to a location outside the plugin directory. The server does not list it. |
| WARNING | `Skipping file that the process user cannot read: <file>` or `Plugin file is not readable by the process user: <file>` | The Portal server process cannot read the file. The server does not list it, and a request for it answers with `404`. Change the permissions of the file. |
| WARNING | `Path traversal attempt blocked: <file>` | A request for a file whose path leads outside the plugin directory, for example through a symbolic link. The server answers with `404`. |

**HCL DX Core: messages of the Plugin Manifest Server in `SystemOut.log`**

The image shows the messages of a start of the server, and later in the log, the warnings about files in the plugin directory. It leaves out the repeated warnings.

![SystemOut.log with the messages of the Plugin Manifest Server: the extracted built-in plugins file, the initialized servlet, the started application, the built manifest, and the warnings about the file core-rte-plugins.js in the plugin directory, a symbolic link that points outside the plugin directory, a file that the process cannot read, the rebuilt manifest, and requests that the server rejected](../../../../../images/core_editor_log_server.png){ width="1000" }

**WebEngine in a container deployment: log of the `system-out-log` container**

![Log of the system-out-log container of the WebEngine pod with the messages of the Plugin Manifest Server: the extracted built-in plugins file, the initialized servlet, and the built manifest](../../../../../images/core_editor_log_server_liberty.png){ width="1000" }

### Trace

The server writes the messages at the level FINE only when trace is enabled. On HCL DX Core, these messages are not in `SystemOut.log`. By default, they are in `trace.log` in the same directory as `SystemOut.log`. The WebEngine pod has the sidecar container `trace-log`, which shows the trace log.

To trace the Plugin Manifest Server, enable one of the following trace strings. In the WebSphere Integrated Solutions Console, go to **Troubleshooting > Logs and trace**. For more information, refer to [WCM logging and tracing](../../../../../deployment/manage/troubleshooting/logging_and_tracing/wcm_logs.md).

| Trace string | Use it to find out | Additional messages |
|--------------|--------------------|---------------------|
| `com.hcl.dx.wcm.core.editor.plugin.PluginDirectoryRepository=all` | Why a file is not in the manifest | Each listed plugin or configuration file with its SHA-256 value, files that were skipped because of an unsafe name, and symbolic links that are allowed. |
| `com.hcl.dx.wcm.core.editor.plugin.CoreEditorPluginServlet=all` | Why a property such as `core.editor.plugins.root` or `core.editor.plugins.requireAuth` is not applied | Details about how the server reads its settings from the WCM configuration. |

### Finding the messages

`SystemOut.log` shortens the logger names to 13 characters. To find the messages of the Plugin Manifest Server, run the following command. It also lists the messages of the application server about the start and stop of the `CoreEditorPluginServer` application:

```bash
grep -E "CoreEditorPlu|RtePluginMani|PluginDirecto" /opt/HCL/wp_profile/logs/WebSphere_Portal/SystemOut.log
```

In container deployments, run the following command. It finds the messages with the shortened and full logger names:

```bash
kubectl logs <pod> -n <namespace> -c system-out-log | grep -E "com.hcl.dx.wcm.core.editor.plugin|CoreEditorPlu|RtePluginMani|PluginDirecto"
```

???+ info "Related information"
    - [Core Editor](index.md)
    - [Enabling and disabling Core Editor](enabling.md)
    - [Configuring Core Editor for authoring applications](configuring_applications.md)
    - [Plugin Manifest Server](plugin_manifest_server.md)
    - [Core Editor plugins](plugins.md)
    - [Creating a Core Editor plugin](creating_plugins.md)
    - [Deploying Core Editor plugins](deploying_plugins.md)
    - [WCM logging and tracing](../../../../../deployment/manage/troubleshooting/logging_and_tracing/wcm_logs.md)
