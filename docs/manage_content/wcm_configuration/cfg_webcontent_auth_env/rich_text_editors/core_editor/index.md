# Overview of Core Editor

This topic describes Core Editor in HCL Web Content Manager (WCM), including its supported features, plugins, and content security. For instructions on enabling and configuring Core Editor, refer to [Configuring Core Editor](configuration.md).

Core Editor is a rich text editor (RTE) available in HCL Digital Experience (DX). It provides support for text formatting, content structuring, and styling features. You can extend it with plugins, and you can customize it for each application with configuration files. You can use Core Editor as an alternative to the Enhanced Editor (TinyMCE).

![Core Editor with the toolbar of the included plugins and sample content](../../../../../images/core_editor_banner.png){ width="900" }

Core Editor is available in the following applications:

- **[WCM authoring portlet](../../../../../build_sites/create_sites/authoring_tools/site_auth_portlet.md)**: Used for editing rich text elements in the traditional authoring form.
- **[Site Manager](../../../../wcm_authoring/inline_editing/index.md)**: Used for in-place editing of rich text content directly on the rendered page.
- **[Content Composer](../../../../wcm_authoring/content_composer/index.md)**: Used for editing rich text elements. Core Editor is the only rich text editor of Content Composer.
- **[Presentation Designer](../../../../wcm_authoring/presentation_designer/index.md)**: Used by the **Rich text** element.

Many of the features that are described in this topic are provided by plugins. The plugins and the configuration files are served to the editors by the Plugin Manifest Server. For more information, refer to [Understanding the Plugin Manifest Server](plugin_manifest_server.md).

!!! warning "Content can change when it is opened in Core Editor"
    Content that does not match the editor schema is removed when the content is loaded or saved. Opening and saving a rich text element or a rich text component that was created with another editor (Enhanced or Advanced) in Core Editor therefore transforms the saved markup, even if no visible changes are made.

    Use Core Editor for new content, or test existing content in it first. Core Editor is the only rich text editor of Content Composer, so test existing content before you open it there. For more information, refer to [Content security](#content-security) and [Limitations](#limitations).

## Using Core Editor in the WCM authoring portlet

You can use Core Editor in the WCM authoring portlet to edit rich text elements.

To set Core Editor as the RTE:

1. On the authoring portlet page, go to **Preferences > Edit Shared Settings**.
2. Open the **Editor Options** menu.
3. In the **Select the rich text editor to use in rich text fields** dropdown menu, select **Core Editor**.
4. Select **OK**.

!!! note
    You can also set the editor through the **Configure** mode, which sets the default for all users of that portlet instance. **Edit Shared Settings** overrides the **Configure** value when both are set. For more information, refer to [Authoring portlet settings](../../../../wcm_authoring/authoring_portlet/auth_portlet_settings/index.md).

## Supported features

### Built-in features

Core Editor supports the following editing features:

| Feature | Description |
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
| Fullscreen mode | Expands the editor to fill the entire viewport. Fullscreen mode is on by default in the WCM authoring portlet and in Content Composer, and off by default in Site Manager. An administrator can change it for each application. |
| Image support | Keeps images in the content. Authors insert images with the WCM image picker of the `wcm-image` plugin. Image upload is off by default. For more information, refer to [image](plugins/feature_config.md#image). |

### Plugins

Core Editor includes the following plugins. The plugins are loaded from the Plugin Manifest Server. For a detailed description of each plugin, refer to [Plugins included with Core Editor](plugins/index.md). You can remove a plugin for an application with the `plugins.exclude` setting of its configuration file, and you can add your own plugins. For more information, refer to [Configuring Core Editor for authoring applications](configuring_applications.md) and [Creating and deploying a Core Editor plugin](plugins/creating_plugins.md).

| Plugin | Description |
|--------|-------------|
| [`wcm-image`](plugins/index.md#wcm-image) | Inserts an image with the WCM image picker, which gives access to WCM libraries and to Digital Asset Management (DAM). |
| [`wcm-link`](plugins/index.md#wcm-link) | Inserts or edits a link with the WCM link picker, which can link to managed content. |
| [`wcm-tag`](plugins/index.md#wcm-tag) | Inserts a WCM tag. |
| [`wcm-remote-doc-link`](plugins/index.md#wcm-remote-doc-link) | Inserts a link to a remote document. |
| [`edit-image`](plugins/index.md#edit-image) | Crops, resizes, rotates, and flips the selected image, and applies filters such as brightness, contrast, and invert. |
| [`table`](plugins/index.md#table) | Inserts and edits tables, including cell, row, and column actions, sorting, table properties, and resizing. |
| [`code-view`](plugins/index.md#code-view) | Opens a dialog in which authors view and edit the HTML source of the content. |
| [`accordion`](plugins/index.md#accordion) | Inserts an expandable section that uses the `details` and `summary` elements. |
| [`anchor`](plugins/index.md#anchor) | Inserts a named anchor or wraps content in one. |
| [`media`](plugins/index.md#media) | Inserts video or audio. |
| [`page-embed`](plugins/index.md#page-embed) | Embeds a page in an `iframe`. Disabled until an administrator enables it. |
| [`insertdatetime`](plugins/index.md#insertdatetime) | Inserts the date or time in a format that the author selects. |
| [`charmap`](plugins/index.md#charmap) | Inserts special characters from a searchable list that includes recently used characters. |
| [`nonbreaking`](plugins/index.md#nonbreaking) | Inserts a non-breaking space. |
| [`page-break`](plugins/index.md#page-break) | Inserts a page break for printing. |
| [`case-change`](plugins/index.md#case-change) | Changes the selected text to upper case, lower case, title case, or sentence case. |
| [`format-painter`](plugins/index.md#format-painter) | Copies the formatting of one piece of text and applies it to another. |
| [`font-color`](plugins/index.md#font-color-and-background-color), [`background-color`](plugins/index.md#font-color-and-background-color) | Provide the color pickers. |
| [`adv-list`](plugins/index.md#adv-list) | Provides menus for the list styles. |
| [`directionality`](plugins/index.md#directionality) | Switches the text direction of a block, for example for right-to-left languages. |
| [`inline-code`](plugins/index.md#inline-code) | Marks text as inline code. |
| [`code-block`](plugins/index.md#code-block) | Converts text blocks to a code block. |
| [`markdown`](plugins/index.md#markdown) | Copies the selected content as Markdown and inserts content that is pasted as Markdown. |
| [`power-paste`](plugins/index.md#power-paste) | Cleans content that is pasted from Microsoft Word and Excel. |
| [`spellcheck`](plugins/index.md#spellcheck) | Switches the spell check of the browser on or off. |
| [`accessibility-checker`](plugins/index.md#accessibility-checker) | Checks the content in the editor against a subset of WCAG 2.2 AA. |
| [`visual-blocks`](plugins/index.md#visual-blocks) | Outlines the block elements in the editor. |
| [`visual-chars`](plugins/index.md#visual-chars) | Marks non-breaking spaces and soft hyphens in the editor. |
| [`code-authoring-styles`](plugins/index.md#code-authoring-styles) | Applies editor-only styles to code blocks and inline code. No styles are saved in the content. |
| [`word-count`](plugins/index.md#word-count) | Shows the word count below the editor. |
| [`help`](plugins/index.md#help) | Shows the keyboard shortcuts. |
| [`block-cursors`](plugins/index.md#block-cursors) | Lets the cursor sit between blocks and shows a drop indicator while a block is dragged. |

Some plugins are not available in every application. For example, Content Composer does not use `word-count` in a read-only editor. For more information, refer to [Availability in the applications](plugins/index.md#availability-in-the-applications).

## Content security

Core Editor keeps only the HTML elements and attributes that match its schema, including the extensions of the plugins that are loaded. This cleaning runs in the browser of the author. It is not a substitute for server-side validation, and content that is never opened in the editor is not changed.

!!! danger "Content that does not match the editor schema is removed when the content is loaded or saved"
    Core Editor keeps only the HTML elements and attributes that its schema and the loaded plugins support. It removes everything else, and the removed markup is not restored when the content is saved. Removed content can include tables (which need the `table` plugin), iframes (which need the `page-embed` plugin), custom markup, and styling that other editors allow.

    Before you exclude a plugin with `plugins.exclude`, check the content that needs it.

- **Pasted content:** The `power-paste` plugin removes Office-specific markup, event handlers, and JavaScript URLs from content that is pasted from Microsoft Word and Excel. When authors paste Markdown in the Markdown dialog, raw HTML is escaped, and `javascript:` and non-image `data:` URLs are removed.
- **iframes:** An `<iframe>` element cannot be created in Core Editor unless an administrator enables the `page-embed` plugin and lists the allowed source hosts. While the `page-embed` plugin is loaded, even if it is disabled, an `<iframe>` that already exists in content is kept unchanged, and an `<iframe>` that is pasted from another source is removed if it is not allowed. If you exclude `page-embed`, existing iframes are removed when the content is edited and saved. For the settings, refer to [page-embed](plugins/index.md#page-embed).
- **Policy is not enforcement:** The allowed sources are enforced in the browser of the author. They are not enforced on the server. Allow each source in the `frame-src` directive of the content security policy of the authoring pages and of the delivery pages, and validate content on the server if you need an enforcement boundary.

## Limitations

The limitations of Core Editor are described in the topic of the area that they apply to. Refer to the Limitations sections of [enabling and setting the default editor](configuration.md#limitations), [the plugins](plugins/index.md#limitations-of-the-plugins), [the configuration for the applications](configuring_applications.md#limitations), [custom plugins](plugins/creating_plugins.md#limitations), and [the Plugin Manifest Server](plugin_manifest_server.md#limitations).

???+ info "Related information"
    - [Configuring Core Editor](configuration.md)
    - [Configuring Core Editor for authoring applications](configuring_applications.md)
    - [Adding behavior to Core Editor with featureConfig](plugins/feature_config.md)
    - [Understanding the Plugin Manifest Server](plugin_manifest_server.md)
    - [Plugins included with Core Editor](plugins/index.md)
    - [Creating and deploying a Core Editor plugin](plugins/creating_plugins.md)
    - [Logging and tracing for Core Editor](logging_and_tracing.md)
    - [Editor options](../../../../wcm_authoring/authoring_portlet/auth_portlet_settings/wcm_config_authoringportlet_richtext.md)
