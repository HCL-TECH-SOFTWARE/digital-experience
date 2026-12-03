# Core Editor limitations

## Enabling and setting the default editor

- On containers, `coreEditor.default` sets the default editor of the authoring portlet and of Site Manager together. You cannot set only one of them.

## Configuration for the applications

- A configuration file cannot show the controls for formatting style, font family, font size, font color, and background color in a field that has **Hide font/size/color** selected. In Content Composer, it also cannot change the rules for **Disable Source Mode** and for read-only editors. For more information, refer to [Configuring the WCM authoring portlet](configuring_applications.md#configuring-the-wcm-authoring-portlet) and [Configuring Content Composer](configuring_applications.md#configuring-content-composer).
- Each application has one configuration file, and there are no override layers.
- You cannot modify the toolbar layout, button order, or editor appearance through configuration. You can show or hide built-in controls with `props`, and you can load or exclude plugins with `plugins`.
- Only the flags in the table of [Show or hide controls](configuring_applications.md#show-or-hide-controls-props) can be set, and only to `true` or `false`. The settings that the application sets itself cannot be changed.

## Plugins

- Only the plugins that are listed in [Plugin settings](plugins/index.md#plugin-settings) have settings. You can only include or exclude the other plugins.
- A dedicated spell check service (such as TinyMCEServices for the Enhanced Editor) is not included. Browser-native spell checking is supported, and the `spellcheck` plugin switches it on or off.
- Plugin labels, dialogs, messages, and accessible names are provided in English unless a translation is available. Missing messages use English text. Right-to-left languages set the matching direction in the plugin dialogs. Host editor controls are not translated by the plugins.

## Plugin Manifest Server

- The Plugin Manifest Server is read-only. You add, change, and remove files by placing files in the plugin directory.
- The server serves only `.js` files and `.nls.<locale>.json` translation files. A plugin cannot use style sheets or other files from the plugin directory.
- The server serves only files that are directly in the plugin directory. It ignores subdirectories.
- The file `core-rte-plugins.js` cannot be replaced. To replace an included plugin, exclude it and add your own plugin with a different name.
- The server does not send CORS headers. An application on a different origin needs a reverse proxy.

## Custom plugins

- A plugin is one `.js` file. A plugin cannot use style sheets or other files from the plugin directory. Use inline SVG for icons.
- The `action.isActive` field is ignored.
- The toolbar shows the icon of a plugin as an image, so the icon cannot change its color.
- A plugin that uses TipTap must contain its own TipTap runtime.
