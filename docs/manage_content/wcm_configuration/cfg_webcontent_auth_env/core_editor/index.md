# Understanding Core Editor

This topic describes Core Editor in HCL Web Content Manager (WCM), including its supported features, content security, and limitations. For instructions on enabling and configuring Core Editor, refer to [Configuring Core Editor](configuration.md).

## Overview

Core Editor is a rich text editor (RTE) available in HCL Digital Experience (DX). It provides support for text formatting, content structuring, and styling features. You can use Core Editor as an alternative to the Enhanced Editor (TinyMCE) and Advanced Editor (CKEditor).

Core Editor is available in two contexts:

- **[WCM Authoring Portlet](../../../../build_sites/create_sites/authoring_tools/site_auth_portlet.md)**: Used for editing rich text elements in the traditional authoring form.
- **[Site Manager](../../../wcm_authoring/inline_editing/index.md)**: Used for in-place editing of rich text content directly on the rendered page.

!!! warning
    Opening and saving rich text elements or rich text components that were originally created using another editor (Enhanced or Advanced) in Core Editor will transform the saved markup, even if no visible changes are made. HTML elements and styling that are unsupported by Core Editor (such as tables, images, iframes, and custom markup) may be removed.

    It is recommended to use Core Editor only for new content. For existing content, review the [Limitations](#limitations) and [Content security](#content-security) sections before switching editors to avoid unintended markup and styling changes.

## Using Core Editor in the WCM authoring portlet

You can use Core Editor in the WCM authoring portlet to edit rich text elements.

To set Core Editor as the RTE:

1. On the authoring portlet page, go to **Preferences > Edit Shared Settings**.
2. Open the **Editor Options** menu.
3. In the **Select the rich text editor to use in rich text fields** dropdown menu, select **Core Editor**.
4. Select **OK**.

!!! note
    You can also set the editor through the **Configure** mode, which sets the default for all users of that portlet instance. **Edit Shared Settings** overrides the **Configure** value when both are set. For more information, refer to [Authoring portlet settings](../../../wcm_authoring/authoring_portlet/auth_portlet_settings/index.md).

## Supported features

Core Editor supports the following editing features:

| Feature | Description |
|---------|-------------|
| Bold, italic, underline, strikethrough | Applies inline text emphasis and decoration styles. |
| Subscript, superscript | Applies subscript or superscript formatting to selected text. |
| Font family and font size | Changes the font family and font size of selected text. |
| Font color and background color | Sets the text color or highlight background color of selected text. |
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
| Fullscreen mode | Expands the editor to fill the entire viewport. |

## Content security

Core Editor enforces content security through its schema-based architecture. Only HTML elements and attributes that correspond to registered editor extensions are accepted. Content that does not match the editor schema is removed when the content is loaded or saved.

`<iframe>` elements are not accepted by Core Editor due to its current content security settings. Embedded frames are removed from content when loaded or saved in the editor.

## Limitations

The following limitations apply to Core Editor:

- Link insertion through the toolbar is not supported. Pasted URLs appear as hyperlinks in the content area, but there is no toolbar button for creating or editing links. The WCM link picker for inserting managed content links, component reference links, and other WCM-specific link types is not available.
- Image insertion is not supported. The WCM image picker for browsing and inserting images from Digital Asset Management (DAM) collections or WCM libraries is not available.
- Table creation and editing are not supported.
- An HTML source view mode is not available. Content can only be edited through the visual rich text interface.
- A dedicated spell check service (such as TinyMCEServices for the Enhanced Editor) is not included. Browser-native spell checking is supported.
- You cannot modify the toolbar layout, button order, or editor appearance through configuration. You can show or hide built-in controls and load or exclude plugins by using configuration files and plugins. For more information, refer to [Configuring Core Editor for authoring applications](configuring_applications.md) and [Creating and deploying a Core Editor plugin](creating_plugins.md).

???+ info "Related information"
    - [Configuring Core Editor](configuration.md)
    - [Understanding the Plugin Manifest Server](plugin_manifest_server.md)
    - [Configuring Core Editor for authoring applications](configuring_applications.md)
    - [Creating and deploying a Core Editor plugin](creating_plugins.md)
    - [Troubleshooting Core Editor](troubleshooting.md)
    - [Editor options](../../../wcm_authoring/authoring_portlet/auth_portlet_settings/wcm_config_authoringportlet_richtext.md)
    - [Web content authoring options](../wcm_config_prop_authoring.md)
    - [Authoring template fields](../../../wcm_authoring/authoring_portlet/content_management_artifacts/authoring_templates/wcm_dev_auth-temp_fields.md)
    - [Adding a rich text element to a template](../../../wcm_authoring/authoring_portlet/content_management_artifacts/elements/richtext_element/wcm_dev_elements_rich-text_add_template.md)
    - [WebSphere Integrated Solutions Console](../../../../deployment/manage/portal_admin_tools/WebSphere_Integrated_Solutions_Console.md)
    - [WCM logging and tracing](../../../../deployment/manage/troubleshooting/logging_and_tracing/wcm_logs.md)
