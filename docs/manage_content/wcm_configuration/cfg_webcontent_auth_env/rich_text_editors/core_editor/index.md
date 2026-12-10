# Core Editor

Core Editor is a rich text editor available in the Web Content Manager (WCM) feature of HCL Digital Experience (DX). It provides support for text formatting, content structuring, and styling features. You can extend it with plugins, and you can customize it for each application with configuration files. You can use Core Editor as an alternative to the Enhanced Editor (TinyMCE).

![Core Editor with the toolbar of the included plugins and sample content](../../../../../images/core_editor_banner.png){ width="900" style="display: block; margin: 0 auto;" }

!!! warning
    When you open content from another editor, Core Editor drops content that does not match its schema, then updates the saved markup when you edit and save. Saving without edits leaves the original markup unchanged.

    - Use Core Editor primarily for new content.
    - Test existing content in Core Editor before editing them, including content opened in Content Composer.

You can use Core Editor in the following authoring applications:

- In [WCM authoring portlet](../../../../../build_sites/create_sites/authoring_tools/site_auth_portlet.md), you can edit rich text elements in the traditional authoring form.
- In [Site Manager](../../../../wcm_authoring/inline_editing/index.md), you can edit rich text content in place, directly on the rendered page.
- In [Content Composer](../../../../wcm_authoring/content_composer/index.md), you can edit rich text elements. Core Editor is the only rich text editor of Content Composer.
- In [Presentation Designer](../../../../wcm_authoring/presentation_designer/index.md), you can edit content in the **Rich text** element directly on the canvas or in the Core Editor dialog.

## Features

Core Editor includes the following features:

- You can use the editor controls to format, structure, and edit content.
- You can use plugins to work with WCM content, images, tables, and code.

### Editor controls

Core Editor lets you show or hide each control for each application. The following table lists the editor controls that Core Editor supports. For more information on how to configure editor controls, refer to [Showing or hiding controls](configuring_applications.md#showing-or-hiding-controls).

| Control | Description |
|---------|-------------|
| Bold, italic, underline, strikethrough | Applies inline text emphasis and decoration styles. |
| Subscript, superscript | Applies subscript or superscript formatting to selected text. |
| Font family and font size | Changes the font family and font size of selected text. |
| Font color and background color | Sets the text color or highlight background color of selected text. When the `font-color` and `background-color` plugins are loaded, their color pickers appear instead. Authors can select a color from an administrator-defined palette, enter a custom color, or use the browser's eyedropper in supported browsers. |
| Text alignment | Aligns text to the left, center, right, or justified. |
| Bullet and ordered lists | Creates unordered (bullet) or ordered (numbered) lists. |
| Indent and outdent | Increases or decreases the indentation level of content. |
| Blockquote | Wraps selected content in a blockquote element. |
| Block formats | Applies block-level formats including heading 1 through heading 6, preformatted text, and normal paragraph. |
| Horizontal rule | Inserts a horizontal divider line between content sections. |
| Find and replace | Searches for text within the editor and optionally replaces matches. |
| Undo and redo | Reverts or reapplies recent editing actions. |
| Emoji | Inserts emoji characters from a built-in emoji picker. |
| Line height | Adjusts the line spacing of selected text. |
| Clear formatting | Removes all inline formatting from selected text. |
| Fullscreen mode | Expands the editor to fill the entire viewport. Fullscreen mode is on by default in the WCM authoring portlet and Content Composer, and off by default in Site Manager. An administrator can change it for each application. |
| Image support | Keeps images in the content. Authors insert images with the WCM image picker of the `wcm-image` plugin. Image upload is off by default. |

### Plugins

Plugins provide features such as tables, the WCM image and link pickers, code view, and the accessibility checker. The Plugin Manifest Server serves the plugins and the configuration files to the editors. You can change which plugins Core Editor offers for each application, and you can create your own plugins. For more information, refer to [Core Editor plugins](plugins.md).

Plugin availability varies by application, as described in the following table:

| Application | Plugin availability |
|-------------|---------------------|
| WCM authoring portlet | All plugins are available. WCM plugins use functions provided by the authoring page. |
| Site Manager | All plugins are available. WCM plugins use functions provided by the page.|
| Content Composer (container deployments only) | All plugins are available except for specific element restrictions. For details, refer to [Content Composer](limitations.md#content-composer). |
| Presentation Designer | All plugins are available and follow the same loading and filtering behavior as in other applications. You can configure them in `core-editor-config-presentation.js`. |

## Overview

Use these topics to configure, extend, and troubleshoot Core Editor:

- **[Enabling and disabling Core Editor](enabling.md)**  
Learn how to enable Core Editor, set it as the in-place editor for Site Manager or as the default editor, and disable it.
- **[Plugin Manifest Server](plugin_manifest_server.md)**  
Learn how the Plugin Manifest Server serves plugins and configuration files to the editors, and how to configure and secure it.
- **[Configuring Core Editor controls and plugins](configuring_applications.md)**  
Learn how to change the controls and plugins that Core Editor offers in each application with a configuration file.
- **[Customizing Core Editor behavior](customizing_behavior.md)**  
Learn how to add keyboard shortcuts and event handlers, filter emoji, set image options, and add link actions.
- **[Core Editor plugins](plugins.md)**  
Learn what each included plugin does, where it appears in the toolbar, and how to change its settings.
- **[Creating Core Editor plugins](creating_plugins.md)**  
Learn how to create your own plugins.
- **[Deploying Core Editor plugins](deploying_plugins.md)**  
Learn how to deploy, update, and remove plugins.
- **[Troubleshooting Core Editor](troubleshooting.md)**  
Learn how to use the messages in the browser and on the server to find the cause when Core Editor does not behave as expected.
- **[Core Editor limitations](limitations.md)**  
Learn about the limitations of Core Editor, its configuration, and its plugins.

???+ info "Related information"
    - [Configuring a rich text editor](../configuring_rich_text_editor.md)
    - [Editor options](../../../../wcm_authoring/authoring_portlet/auth_portlet_settings/wcm_config_authoringportlet_richtext.md)
