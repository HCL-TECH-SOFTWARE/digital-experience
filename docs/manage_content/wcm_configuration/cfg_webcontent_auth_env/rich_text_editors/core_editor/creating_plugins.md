# Creating a Core Editor plugin

You can add your own toolbar buttons and editor features to Core Editor by creating a plugin. A plugin file is one JavaScript file that contains one or more plugins.

!!! warning
    Plugin code runs in every author's browser with the author's session privileges and can access everything the page can access, including the content of the field that the author edits. Restrict write permissions for the plugin directory to administrators.

## Prerequisites

- Ensure you have access to the plugin directory (`/opt/HCL/core-editor-plugins` by default) on each pod or node that serves Core Editor. For more information, refer to [Plugin directory and supported files](plugin_manifest_server.md#plugin-directory-and-supported-files).
    - For container deployments, confirm that you can create a ConfigMap and update the Helm values, or use `kubectl` for testing.
    - For on-premises deployments, confirm that you have write access to the file system on each node.
- Set up a test environment to verify a plugin before deploying it to production.

## Creating a plugin

1. Choose a file name that follows these rules:
    - Use only letters, digits, dots, hyphens, and underscores in the file name, and end it with `.js`.
    - Match the file name (without `.js`) to the factory function name. For example, the file `acme-insert-date.js` registers `window.RtePlugins['acme-insert-date']`.
    - Use a unique prefix of your own for the file name, the factory function, the plugin name, and the names of TipTap extensions. Nothing stops two plugins from using the same name. If two plugins have the same plugin name, the editor writes a warning to the browser console and keeps both plugins. A button can then appear twice.
    - Do not use the names of the plugins that are included with Core Editor, for example `wcm-image`, `wcm-link`, `word-count`, or `code-view`. For the names, refer to [Core Editor plugins](plugins.md). Do not use the names of the editor's own features, for example `image`, `link`, or `bold`.
    - Do not use the file name `core-rte-plugins.js` or a name of the form `core-editor-config-<context>.js`. The server ignores the first name and treats the second as a configuration file, never as a plugin.
    - To replace a plugin included with Core Editor, exclude it in the configuration file (for example, set `plugins.exclude` to `['wcm-image']`) and add your own plugin with a different name. For more information, refer to [Configuring Core Editor controls and plugins](configuring_applications.md).
2. In the file, register a [factory function](#factory-function) that returns a [descriptor](#descriptor) for each plugin.
3. (Optional) Add [translations and settings](#translations-and-settings).

### Factory function

A plugin file registers a factory function. Core Editor calls the factory function when loading the plugin:

```javascript
window.RtePlugins['acme-my-plugin'] = function (tiptap) {
  return { name: 'acme-my-plugin', plugins: [ /* descriptors */ ] };
};
```

- Core Editor does not pass a TipTap runtime, so a plugin that adds a TipTap extension sets its own runtime as the default value of the first parameter. For more information, refer to [TipTap extensions](#tiptap-extensions).
- For the second argument, Core Editor passes an object with the form `{ locale, messages, settings }`. For more information, refer to [Translations and settings](#translations-and-settings).

The factory function can return one of the following values:

- An object with the form `{ name, plugins: [...] }` (recommended). Core Editor uses the top-level `name` only to label the plugin file in log messages.
- A single descriptor that has an `action` or `extension`.

Core Editor skips the plugin file when the factory function returns an unsupported value or throws an error:

- If the factory function returns nothing, Core Editor logs `returned nothing` to the console and skips the file.
- If the factory function returns any other unsupported value, Core Editor logs `unrecognized shape` to the console and skips the file.
- If the factory function throws an error, Core Editor skips only that file.

For troubleshooting steps, refer to [Troubleshooting - Custom plugin fails to load or throws factory errors](troubleshooting.md#custom-plugin-fails-to-load-or-throws-factory-errors).

### Descriptor

Each entry in the `plugins` list is a descriptor. A descriptor can contain the following keys:

| Key | Required | Description |
|-----|----------|-------------|
| `name` | No | Specifies the unique name of the plugin. The `include` and `exclude` lists in a configuration file match this name. You cannot exclude a plugin that does not have a name. |
| `action.group` | No | Specifies the toolbar group where Core Editor adds the button, after the built-in buttons in that group. Accepts `HISTORY`, `STYLES`, `TEXT_FORMATTING`, `ADVANCED_TEXT_FORMATTING`, `PARAGRAPH`, `STRUCTURE`, `INSERT`, `TOOLS`, `UTILITIES`, or `OTHER`. If you omit the value or specify an unlisted value, Core Editor uses `OTHER`. |
| `action.toolbarIconLabel` | Yes | Specifies the accessible label of the button. The label must not be empty. |
| `action.toolbarIconSrc` | No | Specifies the icon of the button as an SVG data URI. The toolbar displays the icon as an image and cannot change its color. Choose a color that is readable on a light background. If you omit the icon, the toolbar displays an error icon. |
| `action.onToolbarActionClick` | Yes | Runs when an author selects the button. The function receives an object with the form `{ editor, event }`, where `event` is optional. Inside the function, you can use:<br>- `window.DxActiveEditorId`, the ID of the editor where the author selected the button. Core Editor sets this ID immediately before running your click handler. If a page contains multiple rich text fields, use this ID to act on the correct field.<br>- Page functions such as `insertHtmlAtCursor(editorId, html)`, which the WCM authoring portlet and Site Manager provide, but Content Composer does not.<br>Because a page might not provide a function, check that the function exists with `typeof` before calling it. If the function does not exist, the button does nothing. |
| `action.isDisabled` | No | Returns `true` when the button is disabled. The function receives the `editor` object. |
| `extension` | No | Specifies a TipTap extension. For more information, refer to [TipTap extensions](#tiptap-extensions). |

Buttons appear in the order of the plugin file names, and then in the order defined within each file. Two buttons with the same label both appear. A plugin cannot switch off a built-in control, so a color picker or link button that your plugin adds appears next to the built-in one.

!!! note
    Core Editor ignores the `action.isActive` key. Do not use `action.isActive` to show a pressed state for a button.

For troubleshooting steps, refer to [Troubleshooting - Toolbar button, icon, or translation issues](troubleshooting.md#toolbar-button-icon-or-translation-issues).

### TipTap extensions

Core Editor does not pass a TipTap runtime to the factory function. A plugin that adds a TipTap extension must include its own TipTap runtime and set that runtime as the default value of the factory function parameter (for example, `function (tiptap = ownRuntime) { ... }`).

- Use the same `@tiptap/core` version as the plugins included with Core Editor (3.31.3 in CF240).
- Do not use `instanceof` with ProseMirror classes.
- Omit the TipTap runtime if the plugin only adds a toolbar button.

### Translations and settings

Core Editor passes `{ locale, messages, settings }` as the second argument to the factory function:

- `locale` is the language of Core Editor.
- `messages` contains the strings from the translation file that matches `locale`, if the file exists.
- `settings` contains the settings for your plugin file from `plugins.settings.<file name>` in the configuration file as a frozen object, keyed by plugin name (`settings['<plugin name>']`).

To provide settings to your plugin, add the settings to `plugins.settings` in the application configuration file. Use the plugin file name without `.js` as the first key, and the plugin `name` from its descriptor as the second key:

```javascript
window.DxCoreEditorConfig = {
  plugins: {
    settings: {
      "acme-my-plugin": {
        "acme-my-plugin": {
          enabled: true,
          label: "Review"
        }
      }
    }
  }
};
```

The settings use the same format and limits as the plugins included with Core Editor. For more information, refer to [Plugin settings](plugins.md#plugin-settings).

To translate plugin strings, add a `<plugin>.nls.<locale>.json` translation file next to the plugin file, for example `acme-insert-date.nls.de.json`. For more information about what translation files cover, refer to [Limitations - Plugins](limitations.md#plugins).

Name and format the translation file as follows:

- Set `<plugin>` to the plugin file name without `.js`.
- Set `<locale>` to a hyphenated language tag, such as `de` or `pt-br`.
- Format the file as a flat JSON object of text values.

Core Editor applies the following behavior when loading translation files:

- The manifest lists the available languages, and the browser loads at most one translation file for each plugin.
- If the exact locale is unavailable, Core Editor uses the language without the region, for example `de` for `de-AT`.
- If a translation file is invalid or unavailable, Core Editor logs the error and the plugin uses its own strings.
- Core Editor ignores translation files that you add for `core-rte-plugins.js`. Core Editor provides its own translations.

For troubleshooting steps, refer to [Troubleshooting - Toolbar button, icon, or translation issues](troubleshooting.md#toolbar-button-icon-or-translation-issues).

### Sample plugin

The following plugin adds a button to the **Insert** group. Each time an author selects the button, the plugin inserts one paragraph of placeholder text. Save the file as `acme-lorem-ipsum.js`.

```javascript
// Sample Core Editor plugin: a "Lorem ipsum" button in the INSERT group.
// Each click inserts one paragraph of placeholder text. The file name (without .js) is the factory name.
(function () {
  window.RtePlugins = window.RtePlugins || {};
  window.RtePlugins['acme-lorem-ipsum'] = function () {
    var TEXT =
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ' +
      'ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.';
    // The icon is lettering ("Lorem" over "ipsum"), so the button is easy to find in the toolbar.
    var ICON =
      'data:image/svg+xml,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="#161616" ' +
          'font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="11.5">' +
          '<text x="2" y="14" textLength="28" lengthAdjust="spacingAndGlyphs">Lorem</text>' +
          '<text x="2" y="27" textLength="28" lengthAdjust="spacingAndGlyphs">ipsum</text></svg>'
      );

    return {
      name: 'acme-lorem-ipsum',
      plugins: [
        {
          name: 'acme-lorem-ipsum',
          action: {
            group: 'INSERT',
            toolbarIconLabel: 'Insert placeholder text',
            toolbarIconSrc: ICON,
            isDisabled: function (editor) { return !editor.isEditable; },
            onToolbarActionClick: function (context) {
              context.editor.chain().focus().insertContent('<p>' + TEXT + '</p>').run();
            }
          }
        }
      ]
    };
  };
})();
```

## Next steps

After you create your plugin, [deploy it](deploying_plugins.md).

???+ info "Related information"
    - [Customizing Core Editor behavior](customizing_behavior.md)
    - [Troubleshooting Core Editor](troubleshooting.md)
    - [Core Editor limitations](limitations.md)
