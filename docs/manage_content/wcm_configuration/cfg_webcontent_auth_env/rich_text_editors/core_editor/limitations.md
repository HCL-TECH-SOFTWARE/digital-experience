# Core Editor limitations

## Default editor settings

- On container deployments, `incubator.configuration.coreEditor.default` sets the default editor of the authoring portlet and Site Manager together. You cannot set the default editor for each application independently.

## Configuring applications

- Core Editor supports only one configuration file per application without override layers.
- You cannot modify the toolbar layout, button order, or editor appearance in the configuration file.
- You cannot change settings that the application sets itself, such as `id`, `content`, `readOnly`, and `locale` in `props`, or the reserved `clearFormatting`, `table`, `plugins`, and `customActions` keys in `props.featureConfig`. For the settings you can configure, refer to [Showing or hiding controls](configuring_applications.md#showing-or-hiding-controls) and [Customizing Core Editor behavior](customizing_behavior.md).

### WCM authoring portlet

When an authoring template has the **Use stylesheet, hide fonts/size/color** option selected for a rich text field:

- Core Editor hides **Formatting style**, **Font family**, **Font size**, **Font color**, and **Background color**, and does not use the `font-color` and `background-color` plugins.
- The configuration file cannot show those controls or plugins for that field.
- The option does not affect other fields.

For more information about this option, refer to [Authoring template fields](../../../../wcm_authoring/authoring_portlet/content_management_artifacts/authoring_templates/wcm_dev_auth-temp_fields.md).

### Site Manager

- The **Use stylesheet, hide fonts/size/color** authoring template option does not apply in Site Manager. Core Editor keeps the formatting controls available.

### Content Composer

Content Composer applies the following rules after it reads the configuration file, and the configuration file cannot override them:

- When an element has **Hide font/size/color** (Style driven) selected, Core Editor hides **Font family**, **Font size**, **Font color**, **Background color**, and **Formatting style**, and does not use the `font-color` and `background-color` plugins.
- When an element has **Disable Source Mode** selected, Core Editor does not use the `code-view` plugin.
- In a read-only editor, Core Editor does not use the `word-count` plugin.

## Content

- Core Editor cleans content only in the author's browser and does not replace server-side validation.

## Plugins

- Only the plugins in [Plugin settings](plugins.md#plugin-settings) support configuration settings.
- Core Editor does not include a dedicated spell check service (such as TinyMCEServices for the Enhanced Editor). Instead, Core Editor relies on browser-native spell checking. The `spellcheck` plugin switches browser-native spell checking on or off.
- A plugin does not translate host editor controls.

## Plugin Manifest Server

- The Plugin Manifest Server is read-only and provides no endpoints to write, upload, or delete files. You must manage plugin, translation, and configuration files in the plugin directory on-premises or through a ConfigMap on container deployments.
- The server serves only JavaScript files (`<plugin>.js`, `core-rte-plugins.js`, and `core-editor-config-<context>.js`) and `.nls.<locale>.json` translation files, so a plugin cannot load external style sheets, images, or other asset files from the plugin directory.
- The server serves only files directly in the plugin directory and ignores subdirectories.
- You cannot replace the `core-rte-plugins.js` plugin file. To replace an included plugin, you must exclude that plugin and add a custom plugin with a different name in a separate plugin file.
- The server does not send CORS headers, so an application on a different origin requires a reverse proxy.

## Custom plugins

- Core Editor ignores the `action.isActive` key, so a custom plugin cannot use `action.isActive` to show a pressed state for a button.
- Core Editor displays a plugin icon in the toolbar as an image, so a custom plugin cannot change its icon color.
- A custom plugin that uses TipTap must contain its own TipTap runtime.
- A custom plugin cannot switch off a built-in control. Only the `font-color`, `background-color`, and `wcm-link` plugins switch off the built-in color pickers and link dialog, so another plugin that adds a color picker or link button appears next to the built-in control.
