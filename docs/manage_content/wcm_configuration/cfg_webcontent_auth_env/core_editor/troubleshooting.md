# Troubleshooting and logging for Core Editor

Use the following checks if Core Editor does not behave as expected. The topic also describes the logging and tracing that you can use to collect information. For the supported features and limitations, refer to [Overview of Core Editor](index.md).

## Core Editor is not available

If Core Editor does not appear in the rich text editor dropdown, or the platform default editor is used although Core Editor is set as the default, check that `core.editor.enabled` is not set to `false`. When `core.editor.enabled` is `false`, Core Editor is hidden and the default setting is ignored. For more information, refer to [Enabling Core Editor](configuration.md#enabling-core-editor) and [Setting Core Editor as the default RTE](configuration.md#setting-core-editor-as-the-default-rte).

## Core Editor does not load or behaves unexpectedly

Client-side tracing is required. When you reproduce the issue, note any JavaScript exceptions in the browser and collect browser-side information to capture the requests that are sent.

1. Check the browser developer console for errors that are prefixed with `[CoreEditor]` or `[DxRtePluginLoader]`.
2. Verify that `editor-js-wrapper.js` loads successfully in the Network tab.
3. Collect the browser-side information by using one of the following methods:

    - Browser developer tools Network tab (F12 or Ctrl+Shift+I)
    - [The JavaScript console of the browser](https://www.w3schools.com/jsref/met_console_log.asp){target="_blank"}
    - [Fiddler](https://www.telerik.com/fiddler){target="_blank"}
    - [Firefox HTTP Header Live](https://addons.mozilla.org/en-US/firefox/addon/http-header-live/){target="_blank"}

## Messages from the plugin loader

Messages from the loader of plugins and configuration files start with `[DxRtePluginLoader]`.

| Console message or symptom | Meaning |
|----------------------------|---------|
| `Plugin manifest returned HTTP 404` | The Plugin Manifest Server is not installed, `core.editor.enabled` is `false`, or the context root is wrong. |
| `Failed to fetch plugin manifest` or `Plugin manifest request timed out` | The Plugin Manifest Server cannot be reached. With `core.editor.plugins.on.load.failure` set to `block`, Core Editor does not start in the WCM authoring portlet and Site Manager. With `degrade`, it starts without plugins. |
| The editor area shows an error message and a **Retry** button | A resource failed to load in `block` mode. Fix the cause, and then select **Retry** or reload the page. |
| No manifest entry for your file | The file name is not valid, the file is in a subdirectory, or the file is a configuration file. |
| `Failed to load plugin script: <file>` | The URL of the file failed, the integrity check failed, or the script has a syntax error. |
| `No factory found` | The name in `window.RtePlugins['<name>']` does not match the file name without `.js`. |
| `returned nothing` or `returned an unrecognized shape` | The factory function returned nothing, or a value that has no `plugins`, `action`, or `extension`. |
| `Plugin factory "<name>" threw` | The factory function threw an error. Only that file is skipped. |
| `Plugin name "<name>" is used by <a> and <b>` | Two plugins have the same name. Both are kept, and a button can appear twice. Use a unique name. |
| `Ignored in <file>: ...` | A configuration file contains a setting that is not supported. The setting is ignored. |
| A plugin loaded but no button appears | The editor does not support plugin buttons, or a descriptor lacks `toolbarIconLabel` or `onToolbarActionClick`, or has an unknown `group`. |
| A plugin button does nothing and a message says that a function is not available | The page does not provide a function that the plugin calls. |
| Content Composer shows an error that names the plugin manifest URL | The Plugin Manifest Server answers with an error (for example `core.editor.enabled` is `false` or the server is not installed), a plugin or the configuration file failed its integrity check, or loading took too long. Content Composer does not start Core Editor without its plugins, and it has no **Retry** button. Open `https://<host>/wps/core-editor-plugins/v1/manifest`, fix the cause, and reload the page. |
| `core-editor-config-cc.js` has no effect in Content Composer | The manifest does not list the file, or the file has a mistake. Check `configFiles` in the manifest and the console messages that start with `[DxRtePluginLoader]`. Copy the file into the plugin directory and reload the page. |
| A feature such as tables, WCM links, WCM images, or the source code view is missing | The plugin is not loaded. Check that the manifest lists `core-rte-plugins.js`, and check `plugins.include`, `plugins.exclude`, `plugins.includeBundles`, and `plugins.excludeBundles` in the configuration file of the application. Some plugins are not offered in every application. For more information, refer to [Configuring Core Editor for authoring applications](configuring_applications.md). |
| An embedded page is not available or is not shown | The `page-embed` plugin is disabled, the host is not in `sourcePolicies`, or the protocol is not in `allowedProtocols`. The `frame-src` directive of the content security policy can also block the page. In this case, the editor shows a generic notice. For more information, refer to [page-embed](plugins/index.md#page-embed). |

For more information, refer to [Understanding the Plugin Manifest Server](plugin_manifest_server.md) and [Creating and deploying a Core Editor plugin](plugins/creating_plugins.md).

## Logging and tracing

### Browser

- The messages of Core Editor in the browser console start with `[CoreEditor]`. The messages of the loader of plugins and configuration files start with `[DxRtePluginLoader]`.
- Some messages are debug messages, for example `Loaded plugin bundle` and `Left out by the plugin filters`. Chrome hides them unless you set the console level to **Verbose**.
- In the **Network** tab, check the requests to `/wps/core-editor-plugins/v1/manifest`, to the files in `/wps/core-editor-plugins/v1/assets/`, and to `editor-js-wrapper.js`.

### Plugin Manifest Server

The Plugin Manifest Server writes messages with the logger names of the package `com.hcl.dx.wcm.core.editor.plugin`. On HCL DX Core, the messages are in `SystemOut.log`.

| Level | Messages |
|-------|----------|
| INFO | The server started, the built-in plugins were extracted, and the manifest was built or rebuilt after a change. |
| WARNING | The plugin directory cannot be used, a file cannot be read, a symbolic link points outside the plugin directory, or a path was rejected. |
| FINE | Each listed plugin or configuration file with its SHA-256 value, files that were skipped because of an unsafe name, and symbolic links that are allowed. |

To trace the Plugin Manifest Server, enable one of the following trace strings. In the WebSphere Integrated Solutions Console, go to **Troubleshooting > Logs and trace**. For more information, refer to [WCM logging and tracing](../../../../deployment/manage/troubleshooting/logging_and_tracing/wcm_logs.md).

| Trace string | Purpose |
|--------------|---------|
| `com.hcl.dx.wcm.core.editor.plugin.*=all` | All components of the Plugin Manifest Server. |
| `com.hcl.dx.wcm.core.editor.plugin.CoreEditorPluginServlet=all` | Request handling, settings, and plugin directory checks. |
| `com.hcl.dx.wcm.core.editor.plugin.RtePluginManifestService=all` | Manifest generation. |
| `com.hcl.dx.wcm.core.editor.plugin.PluginDirectoryRepository=all` | Directory scanning and file validation. |

`SystemOut.log` shortens the logger names to 13 characters. To find the messages of the Plugin Manifest Server, run the following command:

```bash
grep -E "CoreEditorPlu|RtePluginMani|PluginDirecto" /opt/HCL/wp_profile/logs/WebSphere_Portal/SystemOut.log
```

???+ info "Related information"
    - [Overview of Core Editor](index.md)
    - [Understanding the Plugin Manifest Server](plugin_manifest_server.md)
    - [Creating and deploying a Core Editor plugin](plugins/creating_plugins.md)
    - [WCM logging and tracing](../../../../deployment/manage/troubleshooting/logging_and_tracing/wcm_logs.md)
