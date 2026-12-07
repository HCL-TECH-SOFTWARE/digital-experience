# Core Editor

Core Editor is a rich text editor available in the Web Content Manager (WCM) feature of HCL Digital Experience (DX). It provides support for text formatting, content structuring, and styling features. You can extend it with plugins, and you can customize it for each application with configuration files. You can use Core Editor as an alternative to the Enhanced Editor (TinyMCE).

![Core Editor with the toolbar of the included plugins and sample content](../../../../../images/core_editor_banner.png){ width="900" style="display: block; margin: 0 auto;" }

!!!warning
    When you open content from another editor, Core Editor drops content that does not match its schema, then updates the saved markup when you edit and save. Saving without edits leaves the original markup unchanged.

    - Use Core Editor primarily for new content.
    - Test existing content in Core Editor before editing it, including content opened in Content Composer.

You can use Core Editor in the following authoring applications:

- In [WCM authoring portlet](../../../../../build_sites/create_sites/authoring_tools/site_auth_portlet.md), you can edit rich text elements in the traditional authoring form.
- In [Site Manager](../../../../wcm_authoring/inline_editing/index.md), you can edit rich text content in place, directly on the rendered page.
- In [Content Composer](../../../../wcm_authoring/content_composer/index.md), you can edit rich text elements. Core Editor is the only rich text editor of Content Composer.
- In [Presentation Designer](../../../../wcm_authoring/presentation_designer/index.md), you can edit content in the **Rich text** element.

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
| Font color and background color | Sets the text color or highlight background color of selected text. When the `font-color` and `background-color` plugins are loaded, their color pickers are shown instead. They accept an administrator-defined color palette, a custom color, and the browser's eyedropper where it is available. |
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
| Content Composer (container deployments only) | All plugins are available except for specific element restrictions. For details, refer to [Configuring Content Composer](configuring_applications.md#configuring-content-composer). |
| Presentation Designer | All plugins are available and follow the same loading and filtering behavior as in other applications. You can configure them in `core-editor-config-presentation.js`. |

<!--
## Content security

Core Editor keeps only the HTML elements and attributes that match its schema, including the extensions of the plugins that are loaded. This cleaning runs in the browser of the author. It is not a substitute for server-side validation, and content that is never opened in the editor is not changed.

!!! danger "Core Editor removes content that it does not support"
    When Core Editor opens content, it drops everything that its schema and the loaded plugins do not support. If you edit the content, Core Editor saves the whole field in its own format, and the dropped content is not restored. If you make no edit, the content is saved as it was. Dropped content can include tables (which need the `table` plugin), iframes (which need the `page-embed` plugin), custom markup, and styling that other editors allow.

    Before you exclude a plugin with `plugins.exclude`, check the content that needs it.

Excluding the following plugins affects existing content:

| Plugin | Effect when you exclude it |
|--------|----------------------------|
| `table` | Tables are removed. |
| `page-embed` | Existing iframes are removed when the content is saved. |
| `accordion`, `anchor`, `media`, `page-break` | Content that needs the plugin is removed. |
| `nonbreaking` | The wrapper around the non-breaking space is removed. |
| `adv-list`, `directionality` | The list style or the text direction is lost. |
| `wcm-image` | The image stays, but you can no longer edit it with the WCM image picker. |

- **Pasted content:** The `power-paste` plugin removes Office-specific markup, event handlers, and JavaScript URLs from content that is pasted from Microsoft Word and Excel. When authors paste Markdown in the Markdown dialog, raw HTML is escaped, and `javascript:` and non-image `data:` URLs are removed.
- **iframes:** An `<iframe>` element cannot be created in Core Editor unless an administrator enables the `page-embed` plugin and lists the allowed source hosts. While the `page-embed` plugin is loaded, even if it is disabled, an `<iframe>` that already exists in content is kept unchanged, and an `<iframe>` that is pasted from another source is removed if it is not allowed. If you exclude `page-embed`, existing iframes are removed when the content is edited and saved. For the settings, refer to [page-embed](plugins.md#page-embed).
- **Policy is not enforcement:** The allowed sources are enforced in the browser of the author. They are not enforced on the server. Allow each source in the `frame-src` directive of the content security policy of the authoring pages and of the delivery pages, and validate content on the server if you need an enforcement boundary.
-->
## Overview

Use these topics to configure, extend, and troubleshoot Core Editor:

- **[Enabling and disabling Core Editor](enabling.md)**  
Learn how to enable Core Editor, set it as the in-place editor for Site Manager or as the default editor, and disable it.
- **[Plugin Manifest Server](plugin_manifest_server.md)**  
Learn how the Plugin Manifest Server serves plugins and configuration files to the editors, and how to configure and secure it.
- **[Configuring Core Editor for authoring applications](configuring_applications.md)**  
Learn how to change the controls and plugins that Core Editor offers in each application with a configuration file.
- **[Customizing Core Editor behavior](customizing_behavior.md)**  
Learn how to add keyboard shortcuts and event handlers, filter emoji, set image options, and add link actions.
- **[Core Editor plugins](plugins.md)**  
Learn what each included plugin does, where it appears in the toolbar, and how to change its settings.
- **[Creating a Core Editor plugin](creating_plugins.md)**  
Learn how to create your own plugin.
- **[Deploying Core Editor plugins](deploying_plugins.md)**  
Learn how to deploy, update, and remove plugins.
- **[Troubleshooting Core Editor](troubleshooting.md)**  
Learn how to use the messages in the browser and on the server to find the cause when Core Editor does not behave as expected.
- **[Core Editor limitations](limitations.md)**  
Learn about the limitations of Core Editor, its configuration, and its plugins.

???+ info "Related information"
    - [Editor options](../../../../wcm_authoring/authoring_portlet/auth_portlet_settings/wcm_config_authoringportlet_richtext.md)
