# Configuring Core Editor controls and plugins

You can change which controls and plugins Core Editor offers for each application that uses it. To do this, add a configuration file for each application in the plugin directory of the Plugin Manifest Server. This configuration file sets the global object `window.DxCoreEditorConfig` and tells Core Editor which controls to show and which plugins to load for a specific application.

The following table shows the applications and their respective configuration files.

| Application | Configuration file |
|-------------|--------------------|
| WCM authoring portlet | `core-editor-config-authoring.js` |
| Site Manager | `core-editor-config-inplace.js` |
| Content Composer | `core-editor-config-cc.js` |
| Presentation Designer | `core-editor-config-presentation.js` |

Each configuration file is optional and applies only to its assigned application. The editor requests only the file that the manifest lists for its application. If a configuration file does not exist, Core Editor starts with its default settings and does not log anything. If a file is empty, contains a script error, or does not set `window.DxCoreEditorConfig`, Core Editor starts with its default settings and logs a warning to the browser console.

For information about how to select Core Editor as the rich text editor in the WCM authoring portlet and Site Manager, refer to [Core Editor](index.md) and [Enabling and disabling Core Editor](enabling.md).

## Prerequisite

You must have access to the plugin directory on each pod or node that serves the editor. By default, the plugin directory is `/opt/HCL/core-editor-plugins`. For more information, refer to [Plugin directory and supported files](plugin_manifest_server.md#plugin-directory-and-supported-files).

!!! note
    Configuration files and plugins share the plugin directory. The Plugin Manifest Server identifies any file matching `core-editor-config-<context>.js` (where `<context>` contains lowercase letters, digits, and hyphens) as a configuration file, though applications read only the four exact file names in the table. Core Editor loads any other `.js` file in that directory as a plugin. For more information, refer to [Supported file types](plugin_manifest_server.md#supported-file-types) and [Directory rules](plugin_manifest_server.md#directory-rules).

## Configuration file format

```javascript
window.DxCoreEditorConfig = {
  props: {
    enableBold: false
  },
  plugins: {
    exclude: ['media']
  }
};
```

- `window.DxCoreEditorConfig`: The global object that the configuration file sets. The object accepts the optional keys `props` and `plugins`:
    - `props`: Shows or hides the built-in controls of Core Editor and sets additional settings with `featureConfig`.
    - `plugins`: Loads or excludes plugins and sets their settings with `plugins.settings`. For the format, limits, and settings of each plugin included with Core Editor, refer to [Plugin settings](plugins.md#plugin-settings).

### Showing or hiding controls

Use the `props` key to show or hide the built-in controls of Core Editor.

- Set a flag to `true` or `false`. Core Editor ignores string values such as `"false"`.
- Set only the flags in the following table. A configuration file cannot change the settings that the application sets itself, such as `id`, `content`, `readOnly`, and `locale`. Core Editor reports these settings as ignored.
- Do not use flags that start with `DEVenable`. Core Editor ignores these internal testing flags.

For the controls and settings that a configuration file cannot change in an application, refer to [Limitations - Configuring applications](limitations.md#configuring-applications).

The following table lists each flag and its default when no configuration file exists. The flags apply in every application. Content Composer uses the same defaults as the WCM authoring portlet.

| Flag | Control | Default in the authoring portlet | Default in Site Manager |
|------|---------|----------------------------------|-------------------------|
| `enableBackgroundColor` | Background color | On if the `background-color` plugin is not loaded | On, if the `background-color` plugin is not loaded |
| `enableBlockquote` | Blockquote | On | On |
| `enableBold` | Bold | On | On |
| `enableBulletList` | Bullet list | On | On |
| `enableClearFormatting` | Clear formatting | On | On |
| `enableEmoji` | Emoji support (shortcodes and emoji rendering) | On | On |
| `enableEmojiDialog` | Emoji picker in the toolbar (enables emoji support) | On | On |
| `enableFindAndReplace` | Find and replace | On | On |
| `enableFontColor` | Font color | On if the `font-color` plugin is not loaded | On, if the `font-color` plugin is not loaded |
| `enableFontFamily` | Font family | On | On |
| `enableFontSize` | Font size | On | On |
| `enableFormattingStyle` | Formatting style | On | On |
| `enableFullscreen` | Fullscreen mode | On | Off |
| `enableHorizontalRule` | Horizontal rule | On | On |
| `enableImage` | Image support | On | On |
| `enableImageUpload` | Image upload | Off | Off |
| `enableIndentOutdent` | Indent and outdent | On | On |
| `enableItalic` | Italic | On | On |
| `enableLineHeight` | Line height | On | On |
| `enableLink` | Link support | On | On |
| `enableOrderedList` | Ordered list | On | On |
| `enablePlaceholder` | Placeholder text | On | Off |
| `enableSemanticHeadings` | Semantic headings | On | On |
| `enableStrike` | Strikethrough | On | On |
| `enableSubscript` | Subscript | On | On |
| `enableSuperscript` | Superscript | On | On |
| `enableTextAlign` | Text alignment | On | On |
| `enableTextStyle` | Text style | On | On |
| `enableToolbarOverflow` | Toolbar overflow menu (moves buttons that do not fit on a responsive toolbar) | Off | Off |
| `enableUnderline` | Underline | On | On |
| `enableUndoRedo` | Undo and redo | On | On |

### Customizing Core Editor behavior

Use `props.featureConfig` to add keyboard shortcuts and event handlers, filter emoji, set image options, and add link actions. For more information about the keys, accepted values, and examples, refer to [Customizing Core Editor behavior](customizing_behavior.md).

### Loading or excluding plugins

Use the `plugins` key to control which plugins Core Editor loads. A plugin file can contain several plugins. For example, `core-rte-plugins.js` contains the plugins included with Core Editor. For a description of each plugin, refer to [Core Editor plugins](plugins.md).

| Key | Matches | Description |
|-----|---------|-------------|
| `includeBundles` | Plugin file names without `.js` | Core Editor downloads only these files. This key takes precedence over `excludeBundles`. |
| `excludeBundles` | Plugin file names without `.js` | Core Editor does not download these files. |
| `include` | Plugin names | Core Editor loads only these plugins, so list every plugin you want to keep. If the list is empty, Core Editor does not load any plugins. This key takes precedence over `exclude`. |
| `exclude` | Plugin names | Core Editor excludes these plugins, though it still downloads the files containing them. Use `excludeBundles` to prevent the download. |

- File filters (`includeBundles` and `excludeBundles`) run before plugin filters (`include` and `exclude`).
- Values must be lists of strings. Core Editor ignores and reports other value types.
- Core Editor ignores `include` and `exclude` entries that match no plugin.
- If you omit `plugins`, Core Editor loads every plugin in the plugin directory.

The following table lists the effect of excluding each plugin on existing content.

| Plugin | Description |
|--------|-------------|
| `table` | Tables are removed. |
| `page-embed` | Existing iframes are removed when the content is saved. |
| `accordion`, `anchor`, `media`, `page-break` | Content that needs the plugin is removed. |
| `nonbreaking` | The wrapper around the non-breaking space is removed. |
| `adv-list`, `directionality` | The list style or the text direction is lost. |
| `wcm-image` | The image stays, but you can no longer edit it with the WCM image picker. |

!!! warning
    Excluding a plugin also removes markup the plugin supports from existing content the next time an author edits and saves that content.

For troubleshooting steps, refer to [Troubleshooting - Settings or plugin configurations are ignored](troubleshooting.md#settings-or-plugin-configurations-are-ignored).

### Examples

- To hide the **Font size** control in Site Manager (`core-editor-config-inplace.js`):

    ```javascript
    window.DxCoreEditorConfig = {
      props: {
        enableFontSize: false
      }
    };
    ```

- To hide the **Find and replace**, **Emoji**, and **Emoji dialog** controls in the authoring portlet (`core-editor-config-authoring.js`):

    ```javascript
    window.DxCoreEditorConfig = {
      props: {
        enableFindAndReplace: false,
        enableEmoji: false,
        enableEmojiDialog: false
      }
    };
    ```

- To exclude plugins and configure the settings of included plugins:

    ```javascript
    window.DxCoreEditorConfig = {
      plugins: {
        excludeBundles: ['acme-legacy'],
        exclude: ['media', 'page-embed'],
        settings: {
          'core-rte-plugins': {
            'visual-blocks': { enabled: true },
            'code-view': { width: 900, height: 600 }
          }
        }
      }
    };
    ```

    This configuration excludes the `media` and `page-embed` plugins, prevents `acme-legacy.js` from downloading, outlines block elements when the editor opens, and sets the **Source Code** dialog to 900 by 600 pixels.

## Deploying configuration files

Deploy a configuration file by placing the file in the plugin directory of every pod or node. Choose the method that applies to your deployment.

=== "Containers"
    To add a configuration file:

    1. Create a ConfigMap for your deployment, or add the file to the ConfigMap that you created for your plugins.

        ```bash
        kubectl create configmap dx-rte-plugins --from-file=./core-editor-config-authoring.js -n <namespace>
        ```

        `<namespace>`: The namespace of your deployment.

    2. Add the file to `items` in your Helm values.

        ```yaml
        configuration:
          # For WebEngine, use configuration.webEngine.customConfigMaps with the same values.
          core:
            customConfigMaps:
              rte-plugins:
                configMapName: dx-rte-plugins
                mountPath: /opt/HCL/core-editor-plugins
                items:
                  - key: core-editor-config-authoring.js
        ```

    3. Run a `helm upgrade` to apply the changes. The pods restart and mount the file.
    4. Open the manifest at `https://<host>/<context-root>/core-editor-plugins/v1/manifest`. The file appears in `configFiles`.
    5. Reload the page that contains the editor.

    !!! note
        To change a deployed configuration file, refer to [Updating or removing a plugin](deploying_plugins.md#updating-or-removing-a-plugin).

=== "On-Premises"
    1. Copy the file to the plugin directory on the node under a temporary name.

        ```bash
        cp core-editor-config-authoring.js /opt/HCL/core-editor-plugins/.core-editor-config-authoring.js.tmp
        ```

        `/opt/HCL/core-editor-plugins`: The default plugin directory. You can change this path with the `core.editor.plugins.root` property.

        !!! note
            Do not use a temporary name that ends in `.js`. The server serves only names that end in `.js`.

    2. Rename the file so that the editor can load it:

        ```bash
        mv /opt/HCL/core-editor-plugins/.core-editor-config-authoring.js.tmp /opt/HCL/core-editor-plugins/core-editor-config-authoring.js
        ```

    3. Verify that the Portal server process can read the file.
    4. Repeat steps 1 to 3 on every node that serves the editor.
    5. Open the manifest at `https://<host>/<context-root>/core-editor-plugins/v1/manifest`. The file appears in `configFiles`.
    6. Reload the page that contains the editor.

To return to the default settings, remove the file from the plugin directory and reload the page. For when changes take effect, refer to [Plugin Manifest Server](plugin_manifest_server.md).

!!! warning
    Because the server sends configuration files to the browser, their settings apply on the client side and do not act as a security boundary. Do not store secrets in configuration files. For more information, refer to [Endpoints](plugin_manifest_server.md#endpoints).

For troubleshooting steps, refer to [Troubleshooting - Features are missing or configuration file changes do not appear](troubleshooting.md#features-are-missing-or-configuration-file-changes-do-not-appear).

## Next steps

After you set up a configuration file, you can customize Core Editor further:

- [Customize Core Editor behavior](customizing_behavior.md).
- [Change the settings of the included plugins](plugins.md#plugin-settings).
- [Create your own plugins](creating_plugins.md).
