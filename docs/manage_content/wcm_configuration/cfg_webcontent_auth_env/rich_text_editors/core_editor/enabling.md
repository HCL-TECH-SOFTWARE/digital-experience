# Enabling and disabling Core Editor

This topic describes how to enable and disable Core Editor in HCL Digital Experience (DX), and set it as the default rich text editor.

!!!note
    These settings apply to the HCL Web Content Manager (WCM) authoring portlet and Site Manager. Content Composer and Presentation Designer always use Core Editor.

## Enabling Core Editor

Core Editor is enabled out of the box but is not the default rich text editor until you set it. To configure Core Editor, use Helm values in container deployments or resource environment provider (REP) properties in on-premises deployments.

=== "Using Helm values (Containers)"
    1. In your `custom-values.yaml` file for DX or DX Compose, configure the following Helm values:

        ```yaml
        incubator:
          configuration:
            coreEditor:
              # If true, includes Core Editor as a rich text editor option.
              enabled: true
              # If true, sets Core Editor as the default rich text editor.
              default: false
        ```

        | Helm value | Type | Default | Description |
        |------------|------|---------|-------------|
        | `incubator.configuration.coreEditor.enabled` | boolean | `true` | Set to `true` to include Core Editor as a rich text editor option, or `false` to hide it. When Core Editor is hidden, existing selections fall back to TinyMCE. |
        | `incubator.configuration.coreEditor.default` | boolean | `false` | Set to `true` to make Core Editor the default rich text editor for the authoring portlet and for in-place editing in Site Manager. Requires `enabled` to be `true`. |

    2. Run a `helm upgrade` to apply the changes. For instructions on applying Helm value changes, refer to [Upgrading Helm Deployment](../../../../../deployment/install/container/helm_deployment/update_helm_deployment.md).

=== "Using REP properties (On-Premises)"
    1. Configure the following custom properties in the **WCM WCMConfigService** REP. For instructions on how to set these properties, refer to [Setting service configuration properties](../../../../../deployment/manage/config_portal_behavior/service_config_properties/index.md).

        | Property | Default | Description |
        |----------|---------|-------------|
        | `core.editor.enabled` | `true` | Set to `true` to include Core Editor as a rich text editor option, or `false` to hide it. When Core Editor is hidden, existing selections fall back to TinyMCE. |
        | `authoring.defaultRichTextEditor` | None | Set to `CoreEditor` to make Core Editor the default rich text editor for new or unconfigured authoring portlet instances (recommended). You can also set the value to `TinyMCE`. |
        | `inplaceEdit.defaultRichTextEditor` | None | Set to `CoreEditor` to make Core Editor the default rich text editor for in-place editing in Site Manager (recommended). You can also set the value to `TinyMCE`. |

    2. Restart the Portal server.

## Setting Core Editor as the default rich text editor

New or unconfigured authoring portlet instances and in-place editing in Site Manager use TinyMCE as the default editor.

To make Core Editor the default rich text editor:

=== "Using Helm values (Containers)"
    1. In your `custom-values.yaml` file, set `incubator.configuration.coreEditor.default` to `true`. For a description of this value, refer to [Enabling Core Editor - Using Helm values](#enabling-core-editor).
    2. Run a `helm upgrade` to apply the changes. For instructions on applying Helm value changes, refer to [Upgrading Helm Deployment](../../../../../deployment/install/container/helm_deployment/update_helm_deployment.md).

=== "Using REP properties (On-Premises)"
    1. In the **WCM WCMConfigService** REP, set both `authoring.defaultRichTextEditor` and `inplaceEdit.defaultRichTextEditor` to `CoreEditor`. For a description of these properties and instructions on how to set them, refer to [Enabling Core Editor - Using REP properties](#enabling-core-editor) and [Setting service configuration properties](../../../../../deployment/manage/config_portal_behavior/service_config_properties/index.md).
    2. Restart the Portal server.

!!!note
    The default setting takes effect only if Core Editor is enabled. If the Helm value `incubator.configuration.coreEditor.enabled` or the REP property `core.editor.enabled` is `false`, the authoring portlet and Site Manager ignore the default setting and use TinyMCE.

You can also select **Core Editor** in the **Editor Options** menu of the authoring portlet. For more information, refer to [Configuring a rich text editor](../configuring_rich_text_editor.md).

For troubleshooting steps, refer to [Troubleshooting - Core Editor is missing or not used as the default editor](troubleshooting.md#core-editor-is-missing-or-not-used-as-the-default-editor).

## Setting Core Editor as the in-place editor

In Site Manager, selecting a rich text element opens the in-place editor directly on the page.

To make Core Editor the in-place editor in Site Manager:

=== "Using Helm values (Containers)"
    1. In your `custom-values.yaml` file, set `incubator.configuration.coreEditor.default` to `true`. This value also makes Core Editor the default editor of the authoring portlet. For a description of this value, refer to [Enabling Core Editor - Using Helm values](#enabling-core-editor).
    2. Run a `helm upgrade` to apply the changes. For instructions on applying Helm value changes, refer to [Upgrading Helm Deployment](../../../../../deployment/install/container/helm_deployment/update_helm_deployment.md).

=== "Using REP properties (On-Premises)"
    1. In the **WCM WCMConfigService** REP, set `inplaceEdit.defaultRichTextEditor` to `CoreEditor`. For a description of this property and instructions on how to set it, refer to [Enabling Core Editor - Using REP properties](#enabling-core-editor) and [Setting service configuration properties](../../../../../deployment/manage/config_portal_behavior/service_config_properties/index.md).
    2. Restart the Portal server.

## Disabling Core Editor

To hide Core Editor from the rich text editor dropdown:

=== "Using Helm values (Containers)"
    1. In your `custom-values.yaml` file, set `incubator.configuration.coreEditor.enabled` to `false`. For a description of this value, refer to [Enabling Core Editor - Using Helm values](#enabling-core-editor).
    2. Run a `helm upgrade` to apply the changes. For instructions on applying Helm value changes, refer to [Upgrading Helm Deployment](../../../../../deployment/install/container/helm_deployment/update_helm_deployment.md).

=== "Using REP properties (On-Premises)"
    1. In the **WCM WCMConfigService** REP, set `core.editor.enabled` to `false`. For a description of this property and instructions on how to set it, refer to [Enabling Core Editor - Using REP properties](#enabling-core-editor) and [Setting service configuration properties](../../../../../deployment/manage/config_portal_behavior/service_config_properties/index.md).
    2. Restart the Portal server.

When Core Editor is disabled:

- Authoring portlet instances that use Core Editor revert to the **Default Editor** (TinyMCE).
- Site Manager in-place editing falls back to TinyMCE (Enhanced Editor) if `inplaceEdit.defaultRichTextEditor` is set to `CoreEditor`.
- Content Composer, Presentation Designer, and the Plugin Manifest Server are not affected.

## Next steps

After you configure Core Editor, you can customize it further:

- [Change the controls and plugins that Core Editor offers in each application](configuring_applications.md).
- [Create your own plugins](creating_plugins.md).

???+ info "Related information"
    - [Plugin Manifest Server](plugin_manifest_server.md)
    - [Editor options](../../../../wcm_authoring/authoring_portlet/auth_portlet_settings/wcm_config_authoringportlet_richtext.md)
    - [Web content authoring options](../../authoring_portlet/wcm_config_prop_authoring.md)
    - [Setting service configuration properties](../../../../../deployment/manage/config_portal_behavior/service_config_properties/index.md)
    - [Core Editor](index.md)
    - [Troubleshooting Core Editor](troubleshooting.md)
    - [Core Editor limitations](limitations.md)
