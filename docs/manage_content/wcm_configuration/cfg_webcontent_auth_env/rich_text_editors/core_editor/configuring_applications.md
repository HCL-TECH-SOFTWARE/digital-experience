# Configuring Core Editor for authoring applications

You can change which controls and plugins Core Editor offers for each application that uses it. To do this, add a configuration file for each application in the plugin directory of the Plugin Manifest Server. This configuration file sets the global object `window.DxCoreEditorConfig` and tells Core Editor which controls to show and which plugins to load for a specific application.

The following table shows the applications and their respective configuration files.

| Application | Configuration file |
|-------------|--------------------|
| WCM authoring portlet | `core-editor-config-authoring.js` |
| Site Manager (in-place editing) | `core-editor-config-inplace.js` |
| Content Composer | `core-editor-config-cc.js` |
| Presentation Designer | `core-editor-config-presentation.js` |

Each configuration file is optional and applies only to its assigned application. The editor requests only the file that the manifest lists for its application.

If a configuration file does not exist, Core Editor starts with its default settings and does not log anything. If a file is empty, contains a script error, or does not set `window.DxCoreEditorConfig`, Core Editor starts with its default settings and logs a warning to the browser console.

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

- `window.DxCoreEditorConfig`: The global object that the configuration file sets. It has two optional parts, `props` and `plugins`.
- `props`: Shows or hides the built-in controls of Core Editor and sets additional settings with `featureConfig`.
- `plugins`: Loads or excludes plugins and sets their settings.

### Showing or hiding controls

Use the `props` key to show or hide the built-in controls of Core Editor.

- Set a flag to `true` or `false`. Core Editor ignores string values such as `"false"`.
- Set only the flags in the following table. A configuration file cannot change the settings that the application sets itself, such as `id`, `content`, `readOnly`, and `locale`. Core Editor reports these settings as ignored.
- Do not use flags that start with `DEVenable`. Core Editor ignores these internal testing flags.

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

| Key | Matches | Effect |
|-----|---------|--------|
| `includeBundles` | Plugin file names without `.js` | Core Editor downloads only these files. This key takes precedence over `excludeBundles`. |
| `excludeBundles` | Plugin file names without `.js` | Core Editor does not download these files. |
| `include` | Plugin names | Core Editor loads only these plugins, so list every plugin you want to keep. If the list is empty, Core Editor does not load any plugins. This key takes precedence over `exclude`. |
| `exclude` | Plugin names | Core Editor excludes these plugins, though it still downloads the files containing them. Use `excludeBundles` to prevent the download. |

- File filters (`includeBundles` and `excludeBundles`) run before plugin filters (`include` and `exclude`).
- Values must be lists of strings. Core Editor ignores and reports other value types.
- If you omit `plugins`, Core Editor loads every plugin in the plugin directory.

!!! warning 
    Excluding a plugin also removes markup the plugin supports from existing content the next time an author edits and saves that content.

#### Configuring plugin settings

Use `plugins.settings` to configure plugin options such as spellcheck, date and time, and accessibility checker. For the format, limits, and settings of each plugin included with Core Editor, refer to [Plugin settings](plugins.md#plugin-settings).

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

To add or change a configuration file, copy it into the plugin directory using the same process as deploying a plugin. For more information, refer to [Deploying Core Editor plugins](deploying_plugins.md). To return to the default settings, remove the file and reload the page.

- The browser loads the configuration file once per page load, so you do not need to restart the server. To apply changes or return to the default settings after removing the file, reload the page (use a hard reload if the page is cached). Editor instances already open in the browser keep their current settings until you reload the page.
- If a configuration file changes after the manifest is read, the file does not run and Core Editor does not start.

!!! warning
    Because the server sends configuration files to the browser, their settings apply on the client side and do not act as a security boundary. Do not store secrets in configuration files. For more information, refer to [Endpoints](plugin_manifest_server.md#endpoints).

## Next steps

After you set up a configuration file, you can customize Core Editor further:

- [Customize Core Editor behavior](customizing_behavior.md).
- [Change the settings of the included plugins](plugins.md#plugin-settings).
- [Create your own plugins](creating_plugins.md).

???+ info "Related information"
    - [Troubleshooting Core Editor](troubleshooting.md)
    - [Core Editor limitations](limitations.md)

<!--
## Configuring the WCM authoring portlet

- Select Core Editor in the portlet settings, or set `authoring.defaultRichTextEditor` to `CoreEditor`. For instructions, refer to [Enabling and disabling Core Editor](enabling.md).
- The configuration file for the WCM authoring portlet is `core-editor-config-authoring.js`.
- If the manifest, the configuration file, or a plugin cannot be loaded, the editor does not start. The editor area shows an error message and a **Retry** button.
- In a rich text field whose authoring template has the **Use stylesheet, hide fonts/size/color** option selected, Core Editor does not show **Formatting style**, **Font family**, **Font size**, **Font color**, and **Background color**, and the `font-color` and `background-color` plugins are not used. The configuration file cannot show them again for that field. The option does not change other fields. For more information about this option, refer to [Authoring template fields](../../../../wcm_authoring/authoring_portlet/content_management_artifacts/authoring_templates/wcm_dev_auth-temp_fields.md).

## Configuring Site Manager

- Set `inplaceEdit.defaultRichTextEditor` to `CoreEditor`. For instructions, refer to [Enabling and disabling Core Editor](enabling.md).
- The configuration file for Site Manager is `core-editor-config-inplace.js`.
- As in the authoring portlet, the editor does not start if the manifest, the configuration file, or a plugin cannot be loaded.
- The **Use stylesheet, hide fonts/size/color** authoring template option does not apply in Site Manager. The formatting controls remain available.

## Configuring Content Composer

- Content Composer is available only in container deployments.
- Core Editor is the only rich text editor in Content Composer, so there is no setting to select it. Content Composer and Presentation Designer always use Core Editor, independent of `core.editor.enabled`.
- The configuration file for Content Composer is `core-editor-config-cc.js`.
- If the manifest, the configuration file, or a plugin cannot be loaded, the editor does not start. The field shows an error message that contains the URL of the manifest, and the stored value is not changed. This also applies to read-only editors.
- Content Composer applies the following rules after it reads the configuration file, and a configuration file cannot change them:
  - For an element with **Hide font/size/color** selected (Style driven), the controls for **Font family**, **Font size**, **Font color**, **Background color**, and **Formatting style** are off, and the `font-color` and `background-color` plugins are not used.
  - If **Disable Source Mode** is selected for an element, the `code-view` plugin is not used.
  - A read-only editor does not use the `word-count` plugin.
- The plugins `wcm-image`, `wcm-link`, `wcm-tag`, and `wcm-remote-doc-link` add toolbar buttons that open HCL DX dialogs. Content Composer shows these buttons in the toolbar of an editable field, except the `wcm-image` button, which it shows only when Digital Asset Management (DAM) is enabled.
- Image upload is off by default. For more information, refer to [`image`](customizing_behavior.md#image).

!!! note
    Editing and saving content from another editor in Core Editor can change its markup. For more information, refer to the warning in [Core Editor](index.md).

## Configuring Presentation Designer

- Core Editor is the rich text editor for the **Rich text** element in Presentation Designer. Authors edit the element directly on the canvas or in the Core Editor dialog.
- The configuration file for Presentation Designer is `core-editor-config-presentation.js`. It has the same format and rules as the other configuration files. Presentation Designer loads the file from the Plugin Manifest Server and applies the `props` and `plugins` settings that it contains.
- Use a separate file for each application so that you can configure Presentation Designer without changing the WCM authoring portlet, Site Manager, or Content Composer.
-->

