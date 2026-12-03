# Configuring Core Editor

This topic describes how to enable Core Editor, set it as the in-place editor for Site Manager, set it as the default rich text editor, and disable it. For the supported features and limitations, refer to [Core Editor](index.md).

The settings in this topic apply to the WCM authoring portlet and to Site Manager. Content Composer and Presentation Designer always use Core Editor, independent of these settings.

To change which controls and plugins Core Editor offers in each application, refer to [Configuring Core Editor for authoring applications](configuring_applications.md). To add your own plugins, refer to [Understanding the Plugin Manifest Server](plugin_manifest_server.md) and [Creating and deploying a Core Editor plugin](plugins/creating_plugins.md).

## Enabling Core Editor

Core Editor is an optional rich text editor that is available by default. It is not set as the default editor unless explicitly configured. You can control its availability and set it as the default rich text editor using Helm values (for container deployments) or **WCM WCMConfigService** resource environment provider (REP) properties.

=== "Using Helm values (Containers)"
    1. Configure the following Helm values to control Core Editor behavior:

        ```yaml
        incubator:
          configuration:
            coreEditor:
              # If true, includes the Core Editor as a Rich Text Editor option.
              enabled: true
              # If true, sets the Core Editor as the default Rich Text Editor.
              default: false
        ```

        | Helm value | Type | Default | Description |
        |------------|------|---------|-------------|
        | `incubator.configuration.coreEditor.enabled` | boolean | `true` | If `true`, Core Editor appears as a rich text editor option in the authoring portlet and is accepted as a valid in-place editor. If `false`, Core Editor is hidden and any existing selections fall back silently to the platform default. |
        | `incubator.configuration.coreEditor.default` | boolean | `false` | If `true` (and `enabled` is also `true`), Core Editor is set as the default rich text editor for both the authoring portlet and Site Manager in-place editing. |

        These Helm values provision the corresponding **WCM WCMConfigService** REP custom properties described in the **Using REP properties (On-Premises)** tab.

        - `coreEditor.enabled` maps to `core.editor.enabled`.
        - `coreEditor.default` sets both `authoring.defaultRichTextEditor` and `inplaceEdit.defaultRichTextEditor` to `CoreEditor`.

    2. Run a `helm upgrade` to apply the changes. For instructions on applying Helm value changes, refer to [Upgrading Helm Deployment](../../../../../deployment/install/container/helm_deployment/update_helm_deployment.md).

=== "Using REP properties (On-Premises)"
    1. Configure the following custom properties in the **WCM WCMConfigService** REP. For instructions on setting service configuration properties, refer to [Setting service configuration properties](../../../../../deployment/manage/config_portal_behavior/service_config_properties/index.md).

        | Property | Default | Description |
        |----------|---------|-------------|
        | `core.editor.enabled` | `true` | If `true`, Core Editor appears as a rich text editor option in the authoring portlet and is accepted as a valid in-place editor. If `false`, Core Editor is hidden and any existing selections fall back silently to the platform default. |
        | `authoring.defaultRichTextEditor` | *(unset)* | Set to `CoreEditor` to make Core Editor the default rich text editor for new or unconfigured authoring portlet instances (recommended). You can also set the value to `TinyMCE`. |
        | `inplaceEdit.defaultRichTextEditor` | *(unset)* | Set to `CoreEditor` to make Core Editor the default rich text editor for in-place editing in Site Manager (recommended). You can also set the value to `TinyMCE`. |

    2. Restart the Portal server.

## Using Core Editor in Site Manager

You can also use Core Editor as the rich text editor for in-place editing in Site Manager. When Core Editor is set as the in-place editor, selecting a rich text element in Site Manager opens the Core Editor inline on the page.

To set Core Editor as the in-place editor:

=== "Containers"
    Set `coreEditor.default` to `true`, as described in [Setting Core Editor as the default rich text editor](#setting-core-editor-as-the-default-rich-text-editor). This value also sets Core Editor as the default editor of the authoring portlet.

=== "On-Premises"
    1. Set `inplaceEdit.defaultRichTextEditor` to `CoreEditor` in the **WCM WCMConfigService** REP.
    2. Restart the Portal server.

## Setting Core Editor as the default rich text editor

When Core Editor is set as the default, it is automatically selected for new or unconfigured authoring portlet instances and for in-place editing in Site Manager.

=== "Containers"
    1. Set `coreEditor.default` to `true` in your Helm values. This parameter provisions both `authoring.defaultRichTextEditor=CoreEditor` and `inplaceEdit.defaultRichTextEditor=CoreEditor`. Refer to [Using Helm values](#enabling-core-editor) for the configuration reference.
    2. Run a `helm upgrade` to apply the changes. For instructions on applying Helm value changes, refer to [Upgrading Helm Deployment](../../../../../deployment/install/container/helm_deployment/update_helm_deployment.md).

=== "On-Premises"
    1. Set both `authoring.defaultRichTextEditor` and `inplaceEdit.defaultRichTextEditor` to `CoreEditor` in the **WCM WCMConfigService** REP.
    2. Restart the Portal server.

!!! note
    The `core.editor.enabled` property must be `true` for the default setting to take effect. If `core.editor.enabled` is `false`, the default setting is ignored and the platform default editor is used instead.

## Disabling Core Editor

To hide Core Editor from the rich text editor dropdown:

=== "Containers"
    1. Set `coreEditor.enabled` to `false` in your Helm values. Refer to [Using Helm values](#enabling-core-editor) for the configuration reference.
    2. Run a `helm upgrade` to apply the changes. For instructions on applying Helm value changes, refer to [Upgrading Helm Deployment](../../../../../deployment/install/container/helm_deployment/update_helm_deployment.md).

=== "On-Premises"
    1. Set `core.editor.enabled` to `false` in the **WCM WCMConfigService** REP.
    2. Restart the Portal server.

When Core Editor is disabled, Core Editor does not appear in the authoring portlet rich text editor dropdown. Any authoring portlet instances previously configured to use Core Editor revert to the **Default** editor, which is the Enhanced Editor (TinyMCE). Site Manager in-place editing falls back to the Enhanced Editor (TinyMCE) if `inplaceEdit.defaultRichTextEditor` was set to `CoreEditor`.

Disabling Core Editor does not affect Content Composer and Presentation Designer. They always use Core Editor, and the Plugin Manifest Server stays available.

## Limitations

- On containers, `coreEditor.default` sets the default editor of the authoring portlet and of Site Manager together. You cannot set only one of them.

???+ info "Related information"
    - [Configuring Core Editor for authoring applications](configuring_applications.md)
    - [Understanding the Plugin Manifest Server](plugin_manifest_server.md)
    - [Editor options](../../../../wcm_authoring/authoring_portlet/auth_portlet_settings/wcm_config_authoringportlet_richtext.md)
    - [Web content authoring options](../../authoring_portlet/wcm_config_prop_authoring.md)
    - [Setting service configuration properties](../../../../../deployment/manage/config_portal_behavior/service_config_properties/index.md)
    - [Core Editor](index.md)
    - [Logging and tracing for Core Editor](logging_and_tracing.md)
