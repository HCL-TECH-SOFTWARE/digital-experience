# Troubleshooting and logging for Core Editor

Use the following checks if Core Editor does not behave as expected. The topic also describes the messages that Core Editor writes in the browser and on the server. For the supported features and limitations, refer to [Overview of Core Editor](index.md).

## Core Editor is not available

If Core Editor does not appear in the rich text editor dropdown, or the platform default editor is used although Core Editor is set as the default, check that `core.editor.enabled` is not set to `false`. When `core.editor.enabled` is `false`, Core Editor is hidden and the default setting is ignored. For more information, refer to [Enabling Core Editor](configuration.md#enabling-core-editor) and [Setting Core Editor as the default RTE](configuration.md#setting-core-editor-as-the-default-rte).

## Core Editor does not load or behaves unexpectedly

Collect the information in the browser, and then look up the messages in [Messages in the browser console](#messages-in-the-browser-console).

1. Open the developer tools of the browser (F12 or Ctrl+Shift+I), and then open the **Console** tab.
2. Reload the page, reproduce the issue, and note the JavaScript exceptions and the messages that start with `[CoreEditor]` or `[DxRtePluginLoader]`.
3. Open the **Network** tab and check that the following requests succeed with the status `200`:

    - `/wps/core-editor-plugins/v1/manifest`
    - The files in `/wps/core-editor-plugins/v1/assets/`
    - `rte-plugin-loader.js`
    - `editor-js-wrapper.js`

## Messages in the browser console

Core Editor writes the following messages to the browser console. Messages of the loader of plugins and configuration files start with `[DxRtePluginLoader]`. Messages of the editor itself start with `[CoreEditor]`. The table lists the text of each message in the order in which the problems occur.

| Console message or symptom | Meaning and action |
|----------------------------|--------------------|
| `Plugin manifest returned HTTP <status>` | The request for the manifest returned an error status. For `404`, the Plugin Manifest Server is not installed, `core.editor.enabled` is `false`, or the context root is wrong. Open `https://<host>/wps/core-editor-plugins/v1/manifest` to check the response. |
| `Failed to fetch plugin manifest from <URL>` or `Plugin manifest request failed: stall timeout after <n> ms` | The Plugin Manifest Server cannot be reached, or it did not send data in time. |
| `Plugin manifest has an invalid shape` or `Failed to parse plugin manifest` | The response is not a valid manifest, for example an error page of a proxy. Open the manifest URL in the browser and check the response. |
| The editor area shows **Core Editor could not load required plugins. Retry to try again.** and a **Retry** button, and the console shows `[CoreEditor] Required plugin resources failed to load:` | A required resource failed to load, and `core.editor.plugins.on.load.failure` is `block`. This applies to the WCM authoring portlet and Site Manager. Fix the cause that the other messages name, and then select **Retry** or reload the page. For more information, refer to [When the Plugin Manifest Server is not available](plugin_manifest_server.md#when-the-plugin-manifest-server-is-not-available). |
| `Degrading after <request> failed (<reason>)` | `core.editor.plugins.on.load.failure` is `degrade`. The editor starts without the resources that failed. Fix the cause that `<request>` names. |
| `Hard cap of <n> ms exceeded; ...` | Loading all files took longer than the maximum loading time, which is 60 seconds by default. The result depends on `core.editor.plugins.on.load.failure`. |
| `Failed to load plugin script: <file> (<reason>)` or `Failed to load configuration file: <file> (<reason>)` | The URL of the file failed, or the integrity check failed. The reason `error, or the file does not match its integrity value` means that the file changed after the manifest was read or that something between the server and the browser changed it. Reload the page. |
| `<file> did not set window.DxCoreEditorConfig (script error?); using the defaults` | The configuration file is empty, has a script error, or does not set `window.DxCoreEditorConfig`. The editor uses its default settings. |
| `Ignored in <file>: <setting> (<reason>), ...` | The configuration file contains settings that are not supported. The message names each setting and the reason, for example `props.enableBold (must be true or false)`, `props.enableNothing (unknown)`, or `plugins.exclude (must be a list of names)`. The settings are ignored and the editor still starts. |
| `No factory found at window.RtePlugins.<name>` | The name in `window.RtePlugins['<name>']` does not match the file name without `.js`, or the script has a syntax error. |
| `Plugin factory "<name>" returned nothing` or `Plugin factory "<name>" returned an unrecognized shape` | The factory function returned nothing, or a value that has no `plugins`, `action`, or `extension`. The file is skipped. |
| `Plugin factory "<name>" threw: <error>` | The factory function threw an error. Only that file is skipped. |
| `Plugin name "<name>" is used by <a> and <b>. Both are kept; rename one of them` | Two plugins have the same name. Both are kept, and a button can appear twice. Use a unique name. |
| `Settings at plugins.settings.<file>.<plugin> are unused; ...` | The settings do not reach a plugin. The text after the semicolon gives the reason: `plugin removed by filter`, `no plugin descriptor in bundle`, or `bundle not loaded`. The first key must be the file name without `.js`, and the second key must be the plugin name. For more information, refer to [Plugin settings](plugins/index.md#plugin-settings). |
| `Plugin loading finished in <n> ms: <used> of <total> plugin(s) used` | The normal message of a page. The form `<used> of <total>` means that the `plugins` setting of the configuration file left out some plugins. The debug message `Left out by the plugin filters` lists them. |
| `[CoreEditor] Failed to load script: <URL>` | A script of the editor could not be loaded, for example `editor-js-wrapper.js` or `rte-plugin-loader.js`. Check the request for `<URL>` in the **Network** tab. |
| `[CoreEditor] Failed to create editor:` | The editor could not be created. The error that follows names the cause. |
| `[CoreEditor] coreEditorIntegration.js has no plugin support (an older cached copy?)` | The browser uses an old cached copy of a script of the editor, so plugins and their buttons do not work. Clear the cache of the browser and hard reload the page. |
| No manifest entry for your file | The file name is not valid, the file is in a subdirectory, the file is a configuration file, the Portal server process cannot read the file, the file is a symbolic link that points outside the plugin directory, or the file is named `core-rte-plugins.js`. For the reason, check the [log of the Plugin Manifest Server](#plugin-manifest-server). |
| A plugin loaded but no button appears | The plugin was left out by the `plugins` setting of the configuration file. Or its descriptor lacks `toolbarIconLabel` or `onToolbarActionClick`, so that the editor ignores the button. Or the previous message about an older cached copy appears. |
| A plugin button does nothing | The page does not provide a function that the plugin calls: `performInsertImgIntoRTF` for `wcm-image`, `performInsertLinkIntoRTF` for `wcm-link`, `performInsertTagIntoField` for `wcm-tag`, and `insertEcmLink` for `wcm-remote-doc-link`. |
| Content Composer shows **The rich text editor was not started because its plugins or configuration could not be loaded from <URL>. Reload the page to try again.** | The Plugin Manifest Server answers with an error (for example `core.editor.enabled` is `false` or the server is not installed), a plugin or the configuration file failed its integrity check, or loading took too long. Content Composer does not start Core Editor without its plugins, and it has no **Retry** button. Open `https://<host>/wps/core-editor-plugins/v1/manifest`, fix the cause, and reload the page. |
| `core-editor-config-cc.js` has no effect in Content Composer | The manifest does not list the file, or the file has a mistake. Check `configFiles` in the manifest and the console messages that start with `[DxRtePluginLoader]`. Copy the file into the plugin directory and reload the page. |
| A feature such as tables, WCM links, WCM images, or the source code view is missing | The plugin is not loaded. Check that the manifest lists `core-rte-plugins.js`, and check `plugins.include`, `plugins.exclude`, `plugins.includeBundles`, and `plugins.excludeBundles` in the configuration file of the application. Some plugins are not offered in every application. For more information, refer to [Configuring Core Editor for authoring applications](configuring_applications.md). |
| An embedded page is not available or is not shown | The `page-embed` plugin is disabled, the host is not in `sourcePolicies`, or the protocol is not in `allowedProtocols`. The `frame-src` directive of the content security policy can also block the page. In this case, the editor shows a generic notice. For more information, refer to [page-embed](plugins/index.md#page-embed). |

For more information, refer to [Understanding the Plugin Manifest Server](plugin_manifest_server.md) and [Creating and deploying a Core Editor plugin](plugins/creating_plugins.md).

## Logging and tracing

### Browser

The messages of Core Editor in the browser console have one of the following levels. Chrome shows the debug messages only if you select the level **Verbose** in the console.

| Level | Messages |
|-------|----------|
| Error | A file failed to load, the manifest is not valid, or a factory function threw an error. |
| Warning | A request for the manifest failed, a setting is not supported, a plugin has no factory function or returned nothing, or a plugin name is used twice. |
| Info | `Plugin loading finished`, which is the one message of a normal page, and the message that settings are unused because a filter removed the plugin. |
| Debug | `Loaded plugin bundle` and `Left out by the plugin filters`. |

The following image shows the messages of a normal start. The `Loaded plugin bundle` message is a debug message, so it appears only at the level **Verbose**.

![Browser console with the messages Loaded plugin bundle core-rte-plugins with 33 plugins and Plugin loading finished in 244 ms: 33 plugins](../../../../images/core_editor_log_console_loaded.png){ width="900" }

The following image shows the messages for a configuration file with unsupported settings and for plugins with mistakes. It shows a warning for the unsupported settings, a warning for a script without a factory function, an error for a factory function that threw an error, a warning for a factory function that returned nothing, and a warning for a plugin name that two plugins use.

![Browser console with warnings and an error from the plugin loader: unsupported settings, no factory found, a factory function that threw an error, a factory function that returned nothing, and a plugin name that is used twice](../../../../images/core_editor_log_console_problems.png){ width="900" }

### Plugin Manifest Server

The Plugin Manifest Server writes messages with the logger names of the package `com.hcl.dx.wcm.core.editor.plugin`. The messages at the levels INFO and WARNING are in `SystemOut.log`, which is by default in `/opt/HCL/wp_profile/logs/WebSphere_Portal`. In container deployments, the Core container also writes the messages to its standard output, so that you can read them with `kubectl logs <core-pod> -c core -n <namespace>`.

A message in `SystemOut.log` has the following parts: the time stamp, the ID of the thread, the logger name that is shortened to 13 characters, the level (`I` for INFO and `W` for WARNING), and the text. The following image shows the messages of a start of HCL DX Core. A WARNING appears there because the file `core-rte-plugins.js` was copied into the plugin directory.

![SystemOut.log with the messages of the Plugin Manifest Server: the extracted built-in plugins file, the initialized servlet, the started application, a warning about a skipped file, and the built manifest](../../../../images/core_editor_log_server.png){ width="1000" }

The following table describes the messages.

| Level | Message | Meaning |
|-------|---------|---------|
| INFO | `Bundled Core RTE resource extracted to <path> (size <n> bytes, SHA-256=<value>)` | The built-in plugins file `core-rte-plugins.js` was extracted when the server started. |
| INFO | `CoreEditorPluginServlet initialized` followed by the plugin root, the assets base path, and `requireAuth` | The server started. Check the plugin directory and `requireAuth` in this message. |
| INFO | `Plugin manifest built: <n> plugin(s) and <n> configuration file(s) in <directory>` or `Plugin files changed, plugin manifest rebuilt: ...` | The manifest was built, or rebuilt after a file in the plugin directory changed. The counts are those of the manifest, which always lists `core-rte-plugins.js` as a plugin. If the plugin directory cannot be used, the message ends with `no usable plugin directory`. |
| INFO | `Created the plugin directory <directory>` | The plugin directory did not exist and the server created it. |
| WARNING | `Skipping core bundle filename in customer plugin root: <path>` | The file `core-rte-plugins.js` is in the plugin directory. The server ignores it. Remove it. |
| WARNING | `Skipping file that the process user cannot read: <file>` or `Skipping plugin file that the process user cannot read: <file>` | The Portal server process cannot read the file. Change the permissions of the file. |
| WARNING | `Skipping symlink pointing outside plugin root: <file>` | A symbolic link points to a location outside the plugin directory. The server does not use it. |
| WARNING | `core.editor.plugins.root is empty; no plugins are served` or `core.editor.plugins.root must be an absolute path, got: <value>` | The value of `core.editor.plugins.root` is not valid. The plugins that you create are not available. |
| WARNING | `core.editor.plugins.root must not be inside the application's own files: <value>` | The plugin directory is inside the files of the application, so the server does not use it. |
| WARNING | `core.editor.plugins.root is not a directory: <value>; no plugins are served` or `The plugin directory <value> is not readable by the process user` | The path is not a directory, or the Portal server process cannot read it. |
| WARNING | `The plugin directory <value> does not exist and could not be created` | The directory does not exist, and the Portal server process cannot create it. |
| WARNING | `Path traversal attempt blocked: <name>` | A request asked for a file outside the plugin directory. The server rejected it. |
| WARNING | `Cannot read plugin asset <file>: <reason>` | A file that the manifest lists could not be read when the browser requested it. |
| WARNING | `Could not rebuild the plugin manifest; serving the previous one` | The server could not read the plugin directory after a change. It keeps the previous manifest. |

The server writes the messages at the level FINE only when trace is enabled. These messages are not in `SystemOut.log`. By default, they are in `trace.log` in the same directory as `SystemOut.log`.

To trace the Plugin Manifest Server, enable one of the following trace strings. In the WebSphere Integrated Solutions Console, go to **Troubleshooting > Logs and trace**. For more information, refer to [WCM logging and tracing](../../../../deployment/manage/troubleshooting/logging_and_tracing/wcm_logs.md).

| Trace string | Additional messages |
|--------------|---------------------|
| `com.hcl.dx.wcm.core.editor.plugin.PluginDirectoryRepository=all` | Each listed plugin or configuration file with its SHA-256 value, files that were skipped because of an unsafe name, and symbolic links that are allowed. Use this string to find out why a file is not in the manifest. |
| `com.hcl.dx.wcm.core.editor.plugin.CoreEditorPluginServlet=all` | Details about how the server reads its settings from the WCM configuration. |
| `com.hcl.dx.wcm.core.editor.plugin.*=all` | The messages of both classes. |

The class `RtePluginManifestService` writes only the INFO and WARNING messages that are in the table, so tracing it adds no messages.

`SystemOut.log` shortens the logger names to 13 characters. To find the messages of the Plugin Manifest Server, run the following command. It also lists the messages of the application server about the start and stop of the `CoreEditorPluginServer` application:

```bash
grep -E "CoreEditorPlu|RtePluginMani|PluginDirecto" /opt/HCL/wp_profile/logs/WebSphere_Portal/SystemOut.log
```

???+ info "Related information"
    - [Overview of Core Editor](index.md)
    - [Understanding the Plugin Manifest Server](plugin_manifest_server.md)
    - [Creating and deploying a Core Editor plugin](plugins/creating_plugins.md)
    - [WCM logging and tracing](../../../../deployment/manage/troubleshooting/logging_and_tracing/wcm_logs.md)
