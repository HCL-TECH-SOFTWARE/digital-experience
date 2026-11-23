# Troubleshooting Core Editor

Use the following checks if Core Editor does not behave as expected. For the supported features and limitations, refer to [Understanding Core Editor](index.md).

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

For more information, refer to [Understanding the Plugin Manifest Server](plugin_manifest_server.md) and [Creating and deploying a Core Editor plugin](creating_plugins.md).

???+ info "Related information"
    - [WCM logging and tracing](../../../../deployment/manage/troubleshooting/logging_and_tracing/wcm_logs.md)
