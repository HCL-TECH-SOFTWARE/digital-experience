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

- The Plugin Manifest Server must be available. For more information, refer to [Understanding the Plugin Manifest Server](plugin_manifest_server.md).
- You need access to the plugin directory on each pod or node that serves the editor. By default, the plugin directory is `/opt/HCL/core-editor-plugins`.

## How configuration files work

- Each configuration file is optional and applies to one application only. A file for one application never changes another application.
- The file names are fixed. A file with a different name is not read as a configuration file.
- If a configuration file does not exist, the editor starts with its default settings, and nothing is logged. The editor requests only the file that the manifest lists for its application.
- If a file is empty, contains a script error, or does not set `window.DxCoreEditorConfig`, the editor starts with its default settings and writes one warning to the browser console.
- The browser loads the file once for each page. A change is applied when the page is reloaded. Use a hard reload if the browser cached the page. Editors that are already open are not changed. You do not need to restart the server.
- The manifest lists a configuration file in `configFiles` with an integrity value. A file that changes after the manifest was read is not run. The result then follows `core.editor.plugins.on.load.failure`: with `block` (the default), the editor does not start, and with `degrade`, it starts with its default settings. Content Composer does not start the editor.
- Settings that Core Editor does not recognize are ignored. Each one is reported once in the browser console as `Ignored in <file>: ...`, and the editor still starts.
- Flags with the prefix `DEVenable` are for internal testing. They are ignored in a configuration file.
- Anyone who can reach the Plugin Manifest Server can read a configuration file, unless `core.editor.plugins.requireAuth` is `true`. Do not store secrets in it.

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

You can use `props.featureConfig` to add behavior to the editor:

| Key | Description |
|-----|-------------|
| `keyboardShortcuts` | A list of keyboard shortcuts of the form `{ key, onShortcut, ctrlKey, altKey, shiftKey, metaKey, preventDefault }`. The shortcuts are added after the shortcuts of the editor. An entry needs a `key` string and an `onShortcut` function. |
| `eventHandlers` | An object of functions. The supported names are `onContentEditableFocus`, `onContentEditableBlur`, `onContentEditableKeydown`, `onContentEditableKeyup`, `onToolbarKeydown`, `onToolbarKeyup`, `onToolbarFocus`, and `onToolbarBlur`. Your function runs after the handler of the editor with the same name. If your function throws an error, the error is logged and the handler of the editor is not affected. |
| `emoji` | An object with `includeGroups`, `includeShortcodes`, `excludesGroups`, and `excludesShortcodes`. It replaces the value of the editor. |
| `image` | An object with `uploadImage`, `allowedTypes`, `maxUploadSizeBytes`, and `allowBase64`. It replaces the value of the editor. |
| `link` | An object with `actions`, a list of `{ onToolbarActionClick, toolbarIconLabel, toolbarIconSrc, overridesDefault }`. Each action needs an `onToolbarActionClick` function and a non-empty `toolbarIconLabel`, otherwise the editor ignores it. Only the first action with `overridesDefault: true` replaces the default link button. The link handling of the editor stays in place. |

The keys `clearFormatting`, `table`, `plugins`, and `customActions` are set by the application and cannot be changed. They are reported and ignored.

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

The following file hides the built-in **Bold** control and excludes the `media` and `visual-chars` plugins in the authoring portlet:

```javascript
window.DxCoreEditorConfig = {
  props: {
    enableBold: false
  },
  plugins: {
    exclude: ['visual-chars', 'media']
  }
};
```

The following file, `core-editor-config-inplace.js`, hides the built-in **Font size** control in Site Manager:

```javascript
window.DxCoreEditorConfig = {
  props: {
    enableFontSize: false
  }
};
```

The following file hides the built-in **Find and replace**, **Emoji**, and **Emoji dialog** controls:

```javascript
window.DxCoreEditorConfig = {
  props: {
    enableFindAndReplace: false,
    enableEmoji: false,
    enableEmojiDialog: false
  }
};
```

## Configuring the WCM authoring portlet

- **Select the editor:** Select Core Editor in the portlet settings, or set `authoring.defaultRichTextEditor` to `CoreEditor`. For instructions, refer to [Configuring Core Editor](configuration.md).
- **Configuration file:** `core-editor-config-authoring.js`.
- **Loading failure:** If the manifest, the configuration file, or a plugin cannot be loaded, the value of `core.editor.plugins.on.load.failure` applies. For more information, refer to [Understanding the Plugin Manifest Server](plugin_manifest_server.md#when-the-plugin-manifest-server-is-not-available).
- **Use stylesheet, hide fonts/size/color:** In a rich text field whose authoring template has this option selected, Core Editor does not show Formatting style, Font family, Font size, Font color, and Background color, and the `font-color` and `background-color` plugins are not used. The configuration file cannot show them again for that field. The option does not change other fields. For the option, refer to [Authoring template fields](../../../wcm_authoring/authoring_portlet/content_management_artifacts/authoring_templates/wcm_dev_auth-temp_fields.md).

## Configuring Site Manager

- **Select the editor:** Set `inplaceEdit.defaultRichTextEditor` to `CoreEditor`. For instructions, refer to [Configuring Core Editor](configuration.md).
- **Configuration file:** `core-editor-config-inplace.js`.
- **Loading failure:** The value of `core.editor.plugins.on.load.failure` applies, as in the authoring portlet.
- **Use stylesheet, hide fonts/size/color:** This option of an authoring template is not applied in Site Manager. The formatting controls remain available.

## Configuring Content Composer

- **Availability:** Content Composer is available only in container deployments.
- **Select the editor:** Core Editor is the only rich text editor of Content Composer, so there is no setting to select it. Content Composer ignores `core.editor.enabled`.
- **Configuration file:** `core-editor-config-cc.js`.
- **Loading failure:** Content Composer does not use `core.editor.plugins.on.load.failure`. If the Plugin Manifest Server, the manifest, the configuration file, or a plugin cannot be loaded, the editor does not start. The field shows an error message that contains the URL of the manifest, and the stored value is not changed. This also applies to read-only editors. If `core.editor.enabled` is `false` or the Plugin Manifest Server is not installed, every rich text field in Content Composer shows this error.
- **Rules that a configuration file cannot change:** Content Composer applies the following rules after it reads the configuration file.
    - For an element with **Hide font/size/color** selected (Style driven), the controls for font family, font size, font color, background color, and formatting style are off, and the `font-color` and `background-color` plugins are not used.
    - If **Disable Source Mode** is selected for an element, the `code-view` plugin is not used.
    - A read-only editor does not use the `word-count` plugin.
- **WCM plugins:** The plugins `wcm-image`, `wcm-link`, `wcm-tag`, and `wcm-remote-doc-link` open dialogs of HCL DX. An editable editor in Content Composer has the buttons of these plugins. If the author selects a button and the dialog cannot be opened, Content Composer shows a message that the dialog is not available. `wcm-link` and `wcm-tag` need the Web Content Authoring page of the portal, and `wcm-image` opens the **Insert Image** dialog of that page, or the media library (DAM) when the page cannot be read and DAM is enabled. `wcm-remote-doc-link` needs the remote document dialog of the portal. Content Composer must run on the same origin as the portal.
- **Image upload:** Image upload is off in Content Composer.

!!! note
    Opening and saving content in Core Editor can change its markup. For more information, refer to the warning in [Overview of Core Editor](index.md).

## Configuring Presentation Designer

- **Where Core Editor is used:** Core Editor is the rich text editor of the **Rich text** element in Presentation Designer. Authors edit the element directly on the canvas or in the Core Editor dialog.
- **Configuration file:** `core-editor-config-presentation.js`. It has the same format and rules as the other configuration files. Presentation Designer loads the file from the Plugin Manifest Server and applies the `props` and `plugins` settings that it contains.
- **Independent configuration:** Use a separate file for each application, so that you can configure Presentation Designer without changing the WCM authoring portlet, Site Manager, or Content Composer.

## Differences between the WCM authoring portlet, Site Manager, and Content Composer

| | WCM authoring portlet | Site Manager | Content Composer |
|---|---|---|---|
| Configuration file | `core-editor-config-authoring.js` | `core-editor-config-inplace.js` | `core-editor-config-cc.js` |
| Selected by | Portlet setting or `authoring.defaultRichTextEditor` | `inplaceEdit.defaultRichTextEditor` | Not selectable. Core Editor is the only editor. |
| `core.editor.plugins.on.load.failure` applies | Yes | Yes | No. The editor does not start if loading fails. |
| `enableFullscreen` default | On | Off | On |
| `enablePlaceholder` default | On | Off | On |
| Style-driven setting applies | Yes | No | Yes |

## Limitations

- Each application has one configuration file, and there are no override layers.
- You cannot modify the toolbar layout, button order, or editor appearance through configuration. You can show or hide built-in controls with `props`, and you can load or exclude plugins with `plugins`.
- Only the flags in the table of [Show or hide controls](#show-or-hide-controls-props) can be set, and only to `true` or `false`. The settings that the application sets itself cannot be changed.
- A configuration file is served to the browser. Settings are client-side configuration and not a security boundary. Do not store secrets in a configuration file.
- In Content Composer, a configuration file cannot override the rules for **Hide font/size/color**, **Disable Source Mode**, and read-only editors. For the loading failure behavior and for image upload, refer to [Configuring Content Composer](#configuring-content-composer).

???+ info "Related information"
    - [Overview of Core Editor](index.md)
    - [Configuring Core Editor](configuration.md)
    - [Understanding the Plugin Manifest Server](plugin_manifest_server.md)
    - [Creating and deploying a Core Editor plugin](plugins/creating_plugins.md)
    - [Troubleshooting and logging for Core Editor](troubleshooting.md)
