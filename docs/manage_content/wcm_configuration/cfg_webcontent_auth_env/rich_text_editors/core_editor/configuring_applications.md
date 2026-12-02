# Configuring Core Editor for authoring applications

You can change which controls and plugins Core Editor offers for each application that uses it. You do this with a configuration file for each application, in the plugin directory of the Plugin Manifest Server. The following table shows the applications and the configuration file of each.

| Application | Configuration file |
|-------------|--------------------|
| WCM authoring portlet | `core-editor-config-authoring.js` |
| Site Manager (in-place editing) | `core-editor-config-inplace.js` |
| Content Composer | `core-editor-config-cc.js` |
| Presentation Designer | `core-editor-config-presentation.js` |

For information about how to select Core Editor as the rich text editor in the WCM authoring portlet and in Site Manager, refer to [Overview of Core Editor](index.md) and [Configuring Core Editor](configuration.md).

## Before you begin

- You need access to the plugin directory on each pod or node that serves the editor. By default, the plugin directory is `/opt/HCL/core-editor-plugins`.

## How configuration files work

- Each configuration file is optional and applies to one application only. A file for one application never changes another application.
- The file names are fixed. A file with a different name is not read as a configuration file. A `.js` file with a different name in the plugin directory is loaded as a plugin.
- If a configuration file does not exist, the editor starts with its default settings, and nothing is logged. The editor requests only the file that the manifest lists for its application.
- If a file is empty, contains a script error, or does not set `window.DxCoreEditorConfig`, the editor starts with its default settings and writes one warning to the browser console.
- The browser loads the file once for each page. A change is applied when the page is reloaded. Use a hard reload if the browser cached the page. Editors that are already open are not changed. You do not need to restart the server.
- The manifest lists a configuration file in `configFiles` with an integrity value. A file that changes after the manifest was read is not run. The editor then does not start.
- Settings that Core Editor does not recognize are ignored. Each one is reported once in the browser console as `Ignored in <file>: ...`, and the editor still starts.
- Flags with the prefix `DEVenable` are for internal testing. They are ignored in a configuration file.
- Anyone who can reach the Plugin Manifest Server can read a configuration file, unless `core.editor.plugins.requireAuth` is `true`. Do not store secrets in it.
- A configuration file is served to the browser. Its settings are client-side configuration and are not a security boundary.

To add or change a configuration file, copy it into the plugin directory the same way as a plugin. For the steps, refer to [Deploy the plugin](plugins/creating_plugins.md#deploying-the-plugin). To return to the default settings, remove the file and reload the page.

## Format of a configuration file

A configuration file is a script that sets the global object `window.DxCoreEditorConfig`:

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

The object has two optional parts: `props` and `plugins`.

### Show or hide controls (`props`)

Use `props` to show or hide the built-in controls of Core Editor. Set a flag to the Boolean value `true` or `false`. A string such as `"false"` is ignored and is not converted.

| Flag | Control | Default in the authoring portlet | Default in Site Manager |
|------|---------|----------------------------------|-------------------------|
| `enableBackgroundColor` | Background color | On, if the `background-color` plugin is not loaded | On, if the `background-color` plugin is not loaded |
| `enableBlockquote` | Blockquote | On | On |
| `enableBold` | Bold | On | On |
| `enableBulletList` | Bullet list | On | On |
| `enableClearFormatting` | Clear formatting | On | On |
| `enableEmoji` | Emoji support (shortcodes and emoji rendering) | On | On |
| `enableEmojiDialog` | Emoji picker in the toolbar. When it is on, it also turns on emoji support. | On | On |
| `enableFindAndReplace` | Find and replace | On | On |
| `enableFontColor` | Font color | On, if the `font-color` plugin is not loaded | On, if the `font-color` plugin is not loaded |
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
| `enableToolbarOverflow` | Toolbar overflow menu. A responsive toolbar moves buttons that do not fit into this menu. | Off | Off |
| `enableUnderline` | Underline | On | On |
| `enableUndoRedo` | Undo and redo | On | On |

The defaults are the values that the application sets when no configuration file exists. The same flags apply in every application. Only the starting defaults differ. Content Composer uses the same defaults as the WCM authoring portlet.

The settings that the application sets itself, for example `id`, `content`, `readOnly`, and `locale`, cannot be changed in a configuration file. They are reported as ignored.

#### Additional settings (`props.featureConfig`)

Use `props.featureConfig` to add keyboard shortcuts and event handlers, to filter the emoji, to set the options for images, and to add link actions. For the keys, the accepted values, and examples, refer to [Adding behavior to Core Editor with featureConfig](plugins/feature_config.md).

### Load or exclude plugins (`plugins`)

Use `plugins` to control which plugins are used. A plugin file can contain several plugins. For example, `core-rte-plugins.js` contains the plugins that are included with Core Editor. For a description of each plugin, refer to [Plugins included with Core Editor](plugins/index.md).

| Key | Matches | Effect |
|-----|---------|--------|
| `includeBundles` | Plugin file names without `.js` | Only these files are downloaded. |
| `excludeBundles` | Plugin file names without `.js` | These files are not downloaded. |
| `include` | Plugin names | Only these plugins are used. An empty list includes none. |
| `exclude` | Plugin names | These plugins are removed. |

- `include` takes precedence over `exclude`, and `includeBundles` takes precedence over `excludeBundles`.
- File filters run first, then plugin filters. With `exclude`, the file that contains the plugin is still downloaded. Use `excludeBundles` to prevent the download.
- The values must be lists of strings. Anything else is ignored and reported.
- Without `plugins`, every plugin in the plugin directory is loaded.
- Do not use `include` unless you list every plugin that you want to keep.
- Excluding a plugin also removes the markup that the plugin supports from existing content the next time that the content is edited and saved.

#### Settings for plugins (`plugins.settings`)

A configuration file can also provide settings to plugins, in `plugins.settings`. For the format, the limits, and the settings of each plugin that is included with Core Editor, refer to [Plugin settings](plugins/index.md#plugin-settings). For the settings of a plugin that you create, refer to [Translations and settings](plugins/creating_plugins.md#translations-and-settings).

### Examples

The following file, `core-editor-config-inplace.js`, hides the built-in **Font size** control in Site Manager:

```javascript
window.DxCoreEditorConfig = {
  props: {
    enableFontSize: false
  }
};
```

The following file, `core-editor-config-authoring.js`, hides the built-in **Find and replace**, **Emoji**, and **Emoji dialog** controls in the authoring portlet:

```javascript
window.DxCoreEditorConfig = {
  props: {
    enableFindAndReplace: false,
    enableEmoji: false,
    enableEmojiDialog: false
  }
};
```

The following example removes the `media` and `page-embed` plugins, and it does not download the plugin file `acme-legacy.js`. It also sets two settings of the plugins that are included with Core Editor: the block elements are outlined when the editor opens, and the **Source Code** dialog is 900 pixels wide and 600 pixels high:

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

## Configuring the WCM authoring portlet

- **Select the editor:** Select Core Editor in the portlet settings, or set `authoring.defaultRichTextEditor` to `CoreEditor`. For instructions, refer to [Configuring Core Editor](configuration.md).
- **Configuration file:** `core-editor-config-authoring.js`.
- **Loading failure:** If the manifest, the configuration file, or a plugin cannot be loaded, the editor does not start. The editor area shows an error message and a **Retry** button.
- **Use stylesheet, hide fonts/size/color:** In a rich text field whose authoring template has this option selected, Core Editor does not show Formatting style, Font family, Font size, Font color, and Background color, and the `font-color` and `background-color` plugins are not used. The configuration file cannot show them again for that field. The option does not change other fields. For the option, refer to [Authoring template fields](../../../../wcm_authoring/authoring_portlet/content_management_artifacts/authoring_templates/wcm_dev_auth-temp_fields.md).

## Configuring Site Manager

- **Select the editor:** Set `inplaceEdit.defaultRichTextEditor` to `CoreEditor`. For instructions, refer to [Configuring Core Editor](configuration.md).
- **Configuration file:** `core-editor-config-inplace.js`.
- **Loading failure:** As in the authoring portlet, the editor does not start if the manifest, the configuration file, or a plugin cannot be loaded.
- **Use stylesheet, hide fonts/size/color:** This option of an authoring template is not applied in Site Manager. The formatting controls remain available.

## Configuring Content Composer

- **Availability:** Content Composer is available only in container deployments.
- **Select the editor:** Core Editor is the only rich text editor of Content Composer, so there is no setting to select it. Content Composer and Presentation Designer always use Core Editor, independent of `core.editor.enabled`.
- **Configuration file:** `core-editor-config-cc.js`.
- **Loading failure:** If the manifest, the configuration file, or a plugin cannot be loaded, the editor does not start. The field shows an error message that contains the URL of the manifest, and the stored value is not changed. This also applies to read-only editors.
- **Rules that a configuration file cannot change:** Content Composer applies the following rules after it reads the configuration file.
    - For an element with **Hide font/size/color** selected (Style driven), the controls for font family, font size, font color, background color, and formatting style are off, and the `font-color` and `background-color` plugins are not used.
    - If **Disable Source Mode** is selected for an element, the `code-view` plugin is not used.
    - A read-only editor does not use the `word-count` plugin.
- **WCM plugins:** The plugins `wcm-image`, `wcm-link`, `wcm-tag`, and `wcm-remote-doc-link` add toolbar buttons that open dialogs of HCL DX. Content Composer shows these buttons in the toolbar of an editable field, except the `wcm-image` button, which it shows only when Digital Asset Management (DAM) is enabled.
- **Image upload:** Image upload is off by default. For more information, refer to [image](plugins/feature_config.md#image).

!!! note
    Opening and saving content in Core Editor can change its markup. For more information, refer to the warning in [Overview of Core Editor](index.md).

## Configuring Presentation Designer

- **Where Core Editor is used:** Core Editor is the rich text editor of the **Rich text** element in Presentation Designer. Authors edit the element directly on the canvas or in the Core Editor dialog.
- **Configuration file:** `core-editor-config-presentation.js`. It has the same format and rules as the other configuration files. Presentation Designer loads the file from the Plugin Manifest Server and applies the `props` and `plugins` settings that it contains.
- **Independent configuration:** Use a separate file for each application, so that you can configure Presentation Designer without changing the WCM authoring portlet, Site Manager, or Content Composer.

## Limitations

- A configuration file cannot show the controls for formatting style, font family, font size, font color, and background color in a field that has **Hide font/size/color** selected. In Content Composer, it also cannot change the rules for **Disable Source Mode** and for read-only editors. For more information, refer to [Configuring the WCM authoring portlet](#configuring-the-wcm-authoring-portlet) and [Configuring Content Composer](#configuring-content-composer).
- Each application has one configuration file, and there are no override layers.
- You cannot modify the toolbar layout, button order, or editor appearance through configuration. You can show or hide built-in controls with `props`, and you can load or exclude plugins with `plugins`.
- Only the flags in the table of [Show or hide controls](#show-or-hide-controls-props) can be set, and only to `true` or `false`. The settings that the application sets itself cannot be changed.

???+ info "Related information"
    - [Overview of Core Editor](index.md)
    - [Configuring Core Editor](configuration.md)
    - [Understanding the Plugin Manifest Server](plugin_manifest_server.md)
    - [Adding behavior to Core Editor with featureConfig](plugins/feature_config.md)
    - [Plugins included with Core Editor](plugins/index.md)
    - [Creating and deploying a Core Editor plugin](plugins/creating_plugins.md)
    - [Authoring template fields](../../../../wcm_authoring/authoring_portlet/content_management_artifacts/authoring_templates/wcm_dev_auth-temp_fields.md)
    - [Logging and tracing for Core Editor](logging_and_tracing.md)
