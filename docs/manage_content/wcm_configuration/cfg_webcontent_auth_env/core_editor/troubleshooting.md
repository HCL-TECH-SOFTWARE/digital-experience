# Troubleshooting and logging for Core Editor

Use the following checks if Core Editor does not behave as expected. The topic also describes the messages that Core Editor writes in the browser and on the server. For the supported features and limitations, refer to [Overview of Core Editor](index.md).

## Core Editor is not available

If Core Editor does not appear in the rich text editor dropdown, or the platform default editor is used although Core Editor is set as the default, check that `core.editor.enabled` is not set to `false`. When `core.editor.enabled` is `false`, Core Editor is hidden and the default setting is ignored. For more information, refer to [Enabling Core Editor](configuration.md#enabling-core-editor) and [Setting Core Editor as the default RTE](configuration.md#setting-core-editor-as-the-default-rte).

## Core Editor does not load or behaves unexpectedly

Collect the information in the browser, and then look up the messages in [Messages in the browser console](#messages-in-the-browser-console).

1. Open the developer tools of the browser (F12 or Ctrl+Shift+I), and then open the **Console** tab.
2. Reload the page, reproduce the issue, and note the JavaScript exceptions and the messages that start with `[CoreEditor]`, `[WCMCoreEditor]`, or `[DxRtePluginLoader]`.
3. Open the **Network** tab and check that the following requests succeed with the status `200`, or `304` when the browser reuses a cached file:

    - `/wps/core-editor-plugins/v1/manifest`
    - The files in `/wps/core-editor-plugins/v1/assets/`
    - `rte-plugin-loader.js`
    - `editor-js-wrapper.js`

## Messages in the browser console

Messages of the loader of plugins and configuration files start with `[DxRtePluginLoader]`. Messages of the editor itself start with `[CoreEditor]` or `[WCMCoreEditor]`. Messages without a prefix come from the browser, for example `Failed to load resource`. The messages have one of the following levels. Chrome shows the debug messages only if you select the level **Verbose** in the console.

| Level | Messages |
|-------|----------|
| Error | A file failed to load, the manifest is not valid, or a factory function threw an error. |
| Warning | The manifest cannot be loaded, a setting is not supported, a plugin has no factory function or returned nothing, or a plugin name is used twice. |
| Info | `Plugin loading finished`, which is the one message of a normal page, and the message that settings are unused because a filter removed the plugin. |
| Debug | `Loaded plugin bundle` and `Left out by the plugin filters`. |

### Start of Core Editor

| Level | Console message | Meaning |
|-------|-----------------|---------|
| Info | `Plugin loading finished in <n> ms: <used> plugin(s)` or `Plugin loading finished in <n> ms: <used> of <total> plugin(s) used` | The normal message of a page. The form `<used> of <total>` means that the `plugins` setting of the configuration file left out some plugins. |
| Debug | `Loaded plugin bundle "<file>" with <n> plugin(s)` | A plugin file was loaded. |
| Debug | `Left out by the plugin filters (<n>): <names>` | The `plugins` setting of the configuration file left out these plugins. |
| Info | `Settings at plugins.settings.<file>.<plugin> are unused; plugin removed by filter` | The configuration file has settings for a plugin that the `plugins` setting left out. |

**Browser console: Core Editor starts normally (all log levels shown)**

![Browser console with the messages Loaded plugin bundle core-rte-plugins with 33 plugins and Plugin loading finished in 4335 ms: 33 plugins](../../../../images/core_editor_log_console_loaded.png){ width="900" }

**Browser console: the configuration file limits the plugins (all log levels shown)**

![Browser console with the messages Loaded plugin bundle, Settings for page-embed are unused because the plugin was removed by a filter, Left out by the plugin filters, and Plugin loading finished in 246 ms: 1 of 33 plugins used](../../../../images/core_editor_log_console_filtered.png){ width="900" }

### The manifest cannot be loaded

| Level | Console message | Meaning |
|-------|-----------------|---------|
| Warning | `Plugin manifest returned HTTP <status>` | The request for the manifest returned an error status. For `404`, the Plugin Manifest Server is not installed, `core.editor.enabled` is `false`, or the context root is wrong. Open `https://<host>/wps/core-editor-plugins/v1/manifest` to check the response. |
| Warning | `Failed to fetch plugin manifest from <URL>` | The Plugin Manifest Server cannot be reached, for example because the connection is refused. |
| Warning | `Plugin manifest request failed: stall timeout after <n> ms` | The Plugin Manifest Server did not send data for 10 seconds. |
| Error | `Failed to parse plugin manifest: <error>` | The response is not JSON, for example a page of the portal or an error page of a proxy. Open the manifest URL in the browser and check the response. |
| Warning | `Degrading after <request> failed (<reason>)` | `core.editor.plugins.on.load.failure` is `degrade`. The editor starts without the resources that failed. Fix the cause that `<request>` names. |

In the WCM authoring portlet and in Site Manager, `core.editor.plugins.on.load.failure` is `block` by default. The editor then does not start. For more information, refer to [When the Plugin Manifest Server is not available](plugin_manifest_server.md#when-the-plugin-manifest-server-is-not-available).

**Browser console: the manifest is not available (all log levels shown)**

The first message is from the browser. It reports the failed request. The warning is from the plugin loader.

![Browser console with the browser error Failed to load resource with a status of 404, the loader warning Plugin manifest returned HTTP 404, and Plugin loading finished in 274 ms: 0 plugins](../../../../images/core_editor_log_console_manifest.png){ width="900" }

**Browser console: the Plugin Manifest Server cannot be reached (all log levels shown)**

The last message is from the browser.

![Browser console with the loader warning Failed to fetch plugin manifest, Plugin loading finished with 0 plugins, and the browser error Failed to load resource with net::ERR_CONNECTION_REFUSED](../../../../images/core_editor_log_console_unreachable.png){ width="900" }

**Browser console: the response is not a manifest (all log levels shown)**

![Browser console with the loader error Failed to parse plugin manifest, Unexpected token, is not valid JSON, and Plugin loading finished with 0 plugins](../../../../images/core_editor_log_console_invalid.png){ width="900" }

**Browser console: the editor starts without the plugins because of the setting degrade (all log levels shown)**

![Browser console with the browser error 404, the loader warnings Plugin manifest returned HTTP 404 and Degrading after plugin manifest failed, and Plugin loading finished with 0 plugins](../../../../images/core_editor_log_console_degrade.png){ width="900" }

### A file cannot be loaded

| Level | Console message | Meaning |
|-------|-----------------|---------|
| Error | `Failed to load plugin script: <file> (<reason>)` or `Failed to load configuration file: <file> (<reason>)` | The URL of the file failed, or the integrity check failed. The reason `error, or the file does not match its integrity value` means that the file changed after the manifest was read. In this case, the browser also writes the message `Failed to find a valid digest in the 'integrity' attribute`. Reload the page. |

**Browser console: a plugin file changed after the manifest was read (all log levels shown)**

The first message is from the browser.

![Browser console with the browser error Failed to find a valid digest in the integrity attribute, the loader error Failed to load plugin script acme-nothing.js, and Plugin loading finished with 0 plugins](../../../../images/core_editor_log_console_integrity.png){ width="900" }

### The configuration file

| Level | Console message | Meaning |
|-------|-----------------|---------|
| Warning | `<file> did not set window.DxCoreEditorConfig (script error?); using the defaults` | The configuration file is empty, has a script error, or does not set `window.DxCoreEditorConfig`. The editor uses its default settings. |
| Warning | `Ignored in <file>: <setting> (<reason>), ...` | The configuration file contains settings that are not supported. The message names each setting and the reason, for example `props.enableBold (must be true or false)`, `props.enableNothing (unknown)`, or `plugins.exclude (must be a list of names)`. The settings are ignored and the editor still starts. |
| Warning | `Settings at plugins.settings.<file> are unused; bundle not loaded` or `Settings at plugins.settings.<file>.<plugin> are unused; no plugin descriptor in bundle` | The settings do not reach a plugin. The first key must be the file name without `.js`, and the second key must be the plugin name. For more information, refer to [Plugin settings](plugins/index.md#plugin-settings). |

**Browser console: the configuration file sets nothing (all log levels shown)**

![Browser console with the loader warning that the configuration file did not set window.DxCoreEditorConfig and that the defaults are used](../../../../images/core_editor_log_console_config_empty.png){ width="900" }

**Browser console: the configuration file contains settings that are not supported (all log levels shown)**

![Browser console with the loader warning Ignored in core-editor-config-presentation.js for enableBold, enableNothing, and plugins.exclude, and Plugin loading finished with 33 plugins](../../../../images/core_editor_log_console_config_ignored.png){ width="900" }

**Browser console: settings that do not reach a plugin (all log levels shown)**

![Browser console with the loader warnings that settings for the bundle no-such-file and for the plugin no-such-plugin are unused, and Plugin loading finished with 33 plugins](../../../../images/core_editor_log_console_config_settings.png){ width="900" }

### The plugins

| Level | Console message | Meaning |
|-------|-----------------|---------|
| Warning | `No factory found at window.RtePlugins.<name>` | The name in `window.RtePlugins['<name>']` does not match the file name without `.js`, or the script has a syntax error. |
| Warning | `Plugin factory "<name>" returned nothing` or `Plugin factory "<name>" returned an unrecognized shape` | The factory function returned nothing, or a value that has no `plugins`, `action`, or `extension`. The file is skipped. |
| Error | `Plugin factory "<name>" threw: <error>` | The factory function threw an error. Only that file is skipped. |
| Warning | `Plugin name "<name>" is used by <a> and <b>. Both are kept; rename one of them` | Two plugins have the same name. Both are kept, and a button can appear twice. Use a unique name. |

**Browser console: plugins with mistakes (all log levels shown)**

![Browser console with the loader messages for a plugin name that two plugins use, a script without a factory function, factory functions that returned nothing or an unrecognized shape, and a factory function that threw an error](../../../../images/core_editor_log_console_problems.png){ width="900" }

### Messages of the editor

| Level | Console message | Meaning |
|-------|-----------------|---------|
| Error | `[CoreEditor] Required plugin resources failed to load: <details>` | A required resource failed to load, and `core.editor.plugins.on.load.failure` is `block`. The details name the resource and the reason, for example `plugin manifest: <URL> failed: HTTP 404`. In Site Manager, they start with `inplace plugin preload`. The editor area shows the message **Core Editor could not load required plugins. Retry to try again.** and a **Retry** button. Fix the cause that the other messages name, and then select **Retry** or reload the page. This applies to the WCM authoring portlet and Site Manager. |
| Error | `[CoreEditor] Failed to load script: <URL>` | A script of the editor could not be loaded, for example `rte-plugin-loader.js`. Check the request for `<URL>` in the **Network** tab. This applies to the WCM authoring portlet. |
| Error | `[WCMCoreEditor] rte-plugin-loader.js is not loaded; the editor starts without plugins.` | The script of the plugin loader is not available. The message `[CoreEditor] Required plugin resources failed to load: Required Core Editor plugin loader is unavailable.` follows it. |
| Warning | `[CoreEditor] coreEditorIntegration.js has no plugin support (an older cached copy?)` | The browser uses an old cached copy of a script of the editor, so plugins and their buttons do not work. The message `[CoreEditor] Required plugin resources failed to load: Core Editor plugin loader is unavailable.` follows it. Clear the cache of the browser and hard reload the page. This applies to the WCM authoring portlet. |

**WCM authoring portlet: the message in the editor area**

![The editor area of a rich text field in the WCM authoring portlet with the message Core Editor could not load required plugins. Retry to try again. and a Retry button](../../../../images/core_editor_ui_required_plugins.png){ width="900" }

**Browser console, WCM authoring portlet: the manifest is not available (all log levels shown)**

The first message is from the browser.

![Browser console with the browser error Failed to load resource with a status of 404, the loader warning Plugin manifest returned HTTP 404, Plugin loading finished with 0 plugins, and the error CoreEditor Required plugin resources failed to load: plugin manifest failed: HTTP 404](../../../../images/core_editor_log_console_required.png){ width="900" }

**Browser console, Site Manager: the manifest is not available (all log levels shown)**

![Browser console in Site Manager with the loader warning Plugin manifest returned HTTP 404, Plugin loading finished with 0 plugins, and the error CoreEditor Required plugin resources failed to load: inplace plugin preload plugin manifest failed: HTTP 404](../../../../images/core_editor_log_console_sitemanager.png){ width="900" }

**Browser console, WCM authoring portlet: the script of the plugin loader cannot be loaded (all log levels shown)**

The first message is from the browser.

![Browser console with the browser error net::ERR_FAILED and the errors CoreEditor Failed to load script rte-plugin-loader.js, WCMCoreEditor rte-plugin-loader.js is not loaded, and CoreEditor Required plugin resources failed to load: Required Core Editor plugin loader is unavailable](../../../../images/core_editor_log_console_script.png){ width="900" }

**Browser console, WCM authoring portlet: an older cached copy of a script of the editor (all log levels shown)**

![Browser console with the warning CoreEditor coreEditorIntegration.js has no plugin support, an older cached copy, and the error CoreEditor Required plugin resources failed to load: Core Editor plugin loader is unavailable](../../../../images/core_editor_log_console_cached.png){ width="900" }

## Problems without a message in the console

| Symptom | Cause and action |
|---------|------------------|
| No manifest entry for your file | The file name is not valid, the file is in a subdirectory, the file is a configuration file, which the manifest lists in `configFiles` and not in `plugins`, the Portal server process cannot read the file, the file is a symbolic link that points outside the plugin directory, or the file is named `core-rte-plugins.js`. For the reason, check the [log of the Plugin Manifest Server](#plugin-manifest-server). |
| A plugin loaded but no button appears | The plugin was left out by the `plugins` setting of the configuration file. Or its descriptor lacks `toolbarIconLabel` or `onToolbarActionClick`, so that the editor ignores the button. Or the message about an older cached copy appears. |
| A plugin button does nothing | The page does not provide a function that the plugin calls: `performInsertImgIntoRTF` for `wcm-image`, `performInsertLinkIntoRTF` for `wcm-link`, `performInsertTagIntoField` for `wcm-tag`, and `insertEcmLink` for `wcm-remote-doc-link`. In Content Composer, a message says that the dialog is not available. |
| Content Composer shows **The rich text editor was not started because its plugins or configuration could not be loaded from <URL>. Reload the page to try again.** | The Plugin Manifest Server answers with an error (for example `core.editor.enabled` is `false` or the server is not installed), a plugin or the configuration file failed its integrity check, or loading took too long. Content Composer does not start Core Editor without its plugins, and it has no **Retry** button. Open `https://<host>/wps/core-editor-plugins/v1/manifest`, fix the cause, and reload the page. |
| `core-editor-config-cc.js` has no effect in Content Composer | The manifest does not list the file, or the file has a mistake. Check `configFiles` in the manifest and the console messages that start with `[DxRtePluginLoader]`. Copy the file into the plugin directory and reload the page. |
| A feature such as tables, WCM links, WCM images, or the source code view is missing | The plugin is not loaded. Check that the manifest lists `core-rte-plugins.js`, and check `plugins.include`, `plugins.exclude`, `plugins.includeBundles`, and `plugins.excludeBundles` in the configuration file of the application. Some plugins are not offered in every application. For more information, refer to [Configuring Core Editor for authoring applications](configuring_applications.md). |
| An embedded page is not available or is not shown | The `page-embed` plugin is disabled, the host is not in `sourcePolicies`, or the protocol is not in `allowedProtocols`. The `frame-src` directive of the content security policy can also block the page. In this case, the editor shows a generic notice. For more information, refer to [page-embed](plugins/index.md#page-embed). |

For more information, refer to [Understanding the Plugin Manifest Server](plugin_manifest_server.md) and [Creating and deploying a Core Editor plugin](plugins/creating_plugins.md).

## Logging and tracing

### Plugin Manifest Server

The Plugin Manifest Server writes messages with the logger names of the package `com.hcl.dx.wcm.core.editor.plugin`. The messages at the levels INFO and WARNING are in the log of the server:

- **HCL DX Core:** `SystemOut.log`, which is by default in `/opt/HCL/wp_profile/logs/WebSphere_Portal`. A message has the following parts: the time stamp, the ID of the thread, the logger name that is shortened to 13 characters, the level (`I` for INFO and `W` for WARNING), and the text.
- **WebEngine (container deployments):** The log of the WebEngine has the time stamp, the ID of the thread, the full class name of the logger, the level, and the text.

In container deployments, logging sidecar containers show the logs of the server. To read the messages, run `kubectl logs <pod> -n <namespace> -c system-out-log`. The pod of the WebEngine also has the sidecar container `trace-log`, which shows the trace log.

#### Start of the server

| Level | Message | Meaning |
|-------|---------|---------|
| INFO | `Bundled Core RTE resource extracted to <path> (size <n> bytes, SHA-256=<value>)` | The built-in plugins file `core-rte-plugins.js` was extracted when the server started. |
| INFO | `CoreEditorPluginServlet initialized` followed by the plugin root, the bundled plugin root, the assets base path, and `requireAuth` | The server started. Check the plugin directory and `requireAuth` in this message. |
| A | `CWWSR0221I: Application started: CoreEditorPluginServer` | The application server started the Plugin Manifest Server. HCL DX Core only. |
| INFO | `Plugin manifest built: <n> plugin(s) and <n> configuration file(s) in <directory>` | The manifest was built. The counts are those of the manifest, which includes `core-rte-plugins.js` as a plugin. |

**HCL DX Core: start of the Plugin Manifest Server in `SystemOut.log`**

![SystemOut.log with the messages of the Plugin Manifest Server at the start of HCL DX Core: the extracted built-in plugins file, the initialized servlet, the started application, and the built manifest](../../../../images/core_editor_log_server.png){ width="1000" }

**WebEngine in a container deployment: log of the `system-out-log` container**

![Log of the system-out-log container of the WebEngine pod with the messages of the Plugin Manifest Server: the extracted built-in plugins file, the initialized servlet, and the built manifest](../../../../images/core_editor_log_server_liberty.png){ width="1000" }

#### Files in the plugin directory

The server writes the same warning each time that it scans the plugin directory, so it can appear several times for one manifest build.

| Level | Message | Meaning |
|-------|---------|---------|
| WARNING | `Skipping core bundle filename in customer plugin root: <path>` | The file `core-rte-plugins.js` is in the plugin directory. The server ignores it. Remove it. |
| WARNING | `Skipping symlink pointing outside plugin root: <file>` | A symbolic link points to a location outside the plugin directory. The server does not list it. |
| WARNING | `Skipping file that the process user cannot read: <file>` | The Portal server process cannot read the file. The server does not list it. Change the permissions of the file. |
| INFO | `Plugin files changed, plugin manifest rebuilt: <n> plugin(s) and <n> configuration file(s) in <directory>` | The manifest was rebuilt after a file in the plugin directory changed. |
| WARNING | `Plugin file is not readable by the process user: <file>` | A request for a file that the Portal server process cannot read. The server answers with `404`. |
| WARNING | `Path traversal attempt blocked: <file>` | A request for a file whose path leads outside the plugin directory, for example through a symbolic link. The server answers with `404`. |

**HCL DX Core: files in the plugin directory that cannot be used in `SystemOut.log`**

The image leaves out the repeated lines.

![SystemOut.log with warnings of the Plugin Manifest Server about the file core-rte-plugins.js in the plugin directory, a symbolic link that points outside the plugin directory, a file that the process cannot read, the rebuilt manifest, and a blocked request](../../../../images/core_editor_log_server_files.png){ width="1000" }

#### Trace

The server writes the messages at the level FINE only when trace is enabled. On HCL DX Core, these messages are not in `SystemOut.log`. By default, they are in `trace.log` in the same directory as `SystemOut.log`.

To trace the Plugin Manifest Server, enable one of the following trace strings. In the WebSphere Integrated Solutions Console, go to **Troubleshooting > Logs and trace**. For more information, refer to [WCM logging and tracing](../../../../deployment/manage/troubleshooting/logging_and_tracing/wcm_logs.md).

| Trace string | Additional messages |
|--------------|---------------------|
| `com.hcl.dx.wcm.core.editor.plugin.PluginDirectoryRepository=all` | Each listed plugin or configuration file with its SHA-256 value, files that were skipped because of an unsafe name, and symbolic links that are allowed. Use this string to find out why a file is not in the manifest. |
| `com.hcl.dx.wcm.core.editor.plugin.CoreEditorPluginServlet=all` | Details about how the server reads its settings from the WCM configuration. |
| `com.hcl.dx.wcm.core.editor.plugin.*=all` | The messages of both classes. |

The class `RtePluginManifestService` writes only the INFO and WARNING messages that are in the tables, so tracing it adds no messages.

#### Finding the messages

`SystemOut.log` shortens the logger names to 13 characters. To find the messages of the Plugin Manifest Server, run the following command. It also lists the messages of the application server about the start and stop of the `CoreEditorPluginServer` application:

```bash
grep -E "CoreEditorPlu|RtePluginMani|PluginDirecto" /opt/HCL/wp_profile/logs/WebSphere_Portal/SystemOut.log
```

In container deployments, run the following command. It finds the messages with the shortened and with the full logger names:

```bash
kubectl logs <pod> -n <namespace> -c system-out-log | grep -E "com.hcl.dx.wcm.core.editor.plugin|CoreEditorPlu|RtePluginMani|PluginDirecto"
```

???+ info "Related information"
    - [Overview of Core Editor](index.md)
    - [Configuring Core Editor](configuration.md)
    - [Configuring Core Editor for authoring applications](configuring_applications.md)
    - [Understanding the Plugin Manifest Server](plugin_manifest_server.md)
    - [Plugins included with Core Editor](plugins/index.md)
    - [Creating and deploying a Core Editor plugin](plugins/creating_plugins.md)
    - [WCM logging and tracing](../../../../deployment/manage/troubleshooting/logging_and_tracing/wcm_logs.md)
