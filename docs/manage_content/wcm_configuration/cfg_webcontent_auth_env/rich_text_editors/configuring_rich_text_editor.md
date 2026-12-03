# Configuring a rich text editor

This topic describes how to select the rich text editor in the HCL Web Content Manager (WCM) authoring portlet, and how to set the default rich text editor for the authoring portlet and for in-place editing in Site Manager.

## Selecting the rich text editor in the authoring portlet

You can use the Enhanced Editor or Core Editor to edit rich text elements in the WCM authoring portlet. The **Core Editor** option is available only when Core Editor is enabled. For more information, refer to [Enabling and disabling Core Editor](core_editor/configuration.md).

To select the rich text editor:

1. On the authoring portlet page, go to **Preferences > Edit Shared Settings**.
2. Open the **Editor Options** menu.
3. In the **Select the rich text editor to use in rich text fields** dropdown menu, select **Enhanced Editor** or **Core Editor**.
4. Select **OK**.

!!!note
    You can also set the editor through the **Configure** mode, which sets the default for all users of that portlet instance. **Edit Shared Settings** overrides the **Configure** value when both are set. For more information, refer to [Authoring portlet settings](../../../wcm_authoring/authoring_portlet/auth_portlet_settings/index.md).

## Setting the default rich text editor

You can set the default rich text editor for the authoring portlet and for in-place editing in Site Manager by using the properties in the following table.

| Property | Default editor for | Values |
|----------|--------------------|--------|
| `authoring.defaultRichTextEditor` | New or unconfigured authoring portlet instances | - `CoreEditor`: Core Editor <br> - `TinyMCE`: Enhanced Editor |
| `inplaceEdit.defaultRichTextEditor` | In-place editing in Site Manager | - `CoreEditor`: Core Editor <br> - `TinyMCE`: Enhanced Editor |

For more information, refer to [Defining the default authoring rich text editor](../authoring_portlet/wcm_config_prop_authoring.md#defining-the-default-authoring-rich-text-editor), [Defining the editor used for in-place editing](../authoring_portlet/wcm_config_prop_authoring.md#defining-the-editor-used-for-in-place-editing), and [Setting Core Editor as the default rich text editor](core_editor/configuration.md#setting-core-editor-as-the-default-rich-text-editor).

???+ info "Related information"
    - [Enhanced Editor](wcm_config_ephox_custom.md)
    - [Core Editor](core_editor/index.md)
    - [Editor options](../../../wcm_authoring/authoring_portlet/auth_portlet_settings/wcm_config_authoringportlet_richtext.md)
