# What's new in CF212

The following features and updates are available to customers installing HCL Digital Experience Container Update and CF212 on supported platforms:

**All Digital Experience Versions (8.5, 9.0, 9.5)**

- Notice of deprecation of Textbox.io Rich Text Editor
- New guidance for using Site Manager
- Additional steps in DDC for sending request body via content item

**Digital Experience 9.5 Container Version**

- Transition to use of relative hostnames
- Configuration options for DAM Staging
- Rendition Version Regeneration and Cleanup
- DAM Limitation on CF upgrades

## All Digital Experience Versions (8.5, 9.0, 9.5)

### Notice of deprecation of Textbox.io Rich Text Editor

=== "Containers"
    The Textbox.io Rich Text Editor component in the HCL Digital Experience software is deprecated effective January 31, 2023 and will End of Support (EOS) on January 31, 2024. See the Help Center topic [Deprecated features](../deprecated_features.md) for more information.

=== "On-Premises"
    The Textbox.io Rich Text Editor component in the HCL Digital Experience software is deprecated effective January 31, 2023 and will End of Support (EOS) on January 31, 2024. See the Help Center topic [Deprecated features](../deprecated_features.md) for more information.

### New guidance for using Site Manager

=== "Containers"
    Added additional documentation for using Site Manager to author and manage content in Woodburn Studio. See the topics [Site Manager](../../manage_content/wcm_authoring/inline_editing/index.md) and [Examples of using the Site Manager in Woodburn Studio](../../manage_content/wcm_authoring/inline_editing/site_manager_samples.md) for more information.

=== "On-Premises"
    Added additional documentation for using Site Manager to author and manage content in Woodburn Studio. See the topics [Site Manager](../../manage_content/wcm_authoring/inline_editing/index.md) and [Examples of using the Site Manager in Woodburn Studio](../../manage_content/wcm_authoring/inline_editing/site_manager_samples.md) for more information.

### Additional steps in DDC for sending request body via content item

=== "Containers"
    Added steps on how to send a request body through a content item in Digital Data Connector (DDC). See the topic [WCM presentation components](../../extend_dx/ddc/integrating_voltmx_foundry/index.md#wcm-presentation-components) for more information.

=== "On-Premises"
    Added steps on how to send a request body through a content item in Digital Data Connector (DDC). See the topic [WCM presentation components](../../extend_dx/ddc/integrating_voltmx_foundry/index.md#wcm-presentation-components) for more information.

## Digital Experience 9.5 Container Version

### Transition to use of relative hostnames

=== "Containers"
    We are transitioning to using relative hostnames in the configuration. This is to enable the use of multiple hostnames for Kubernetes-based deployments. This transition begins with Content Composer and Digital Asset Management having relative hostnames as their default configuration. Kubernetes-based deployments should continue to work as intended without any changes.

    !!! note "Action Required for Hybrid Deployments"

        The FQDN must be set because hybrid deployments need absolute hostnames. These deployments will fail if this is not set. The use of multiple hostnames is currently not available for any kind of hybrid deployment. See the [Hybrid Host Configurations](../../../deployment/install/container/helm_deployment/preparation/mandatory_tasks/prepare_configure_networking/#configuring-hybrid-host) for more details.

### Configuration options for DAM Staging

=== "Containers"
    We have introduced configuration options for hostname, port, and SSL details for DAM Staging. Kubernetes-based deployments should continue to work as intended without any changes. See the topic [Configure staging hostname](../../manage_content/digital_assets/configuration/staging_dam/dam_subscription_staging.md#configuring-staging-hostname) for more information.

    !!! note "Action Required for Hybrid Deployments"

        Host details must be configured for hybrid deployments. See the [DAM Staging host Configurations](../../../manage_content/digital_assets/configuration/staging_dam/dam_subscription_staging/#configuring-staging-hostname) for more information.

### Rendition Version Regeneration and Cleanup

=== "Containers"
    A new feature that allows to regenerate renditions and versions of broken assets and to clean up invalid assets is now available. For instructions on how to enable this feature, see the topic [Rendition Version Regeneration and Cleanup](../../../manage_content/digital_assets/configuration/rendition_version_regeneration_and_cleanup).

### DAM Limitation on CF upgrades

=== "Containers"
    Upgrading DAM from CF204 or below to CF208 or above has limitations. For more instructions on how to handle the upgrade, see the topic [Limitations](../../manage_content/digital_assets/limitations/index.md).

## Access the latest HCL Digital Experience 9.5 Education Materials on HCLSoftware U

!!!note
    - Access HCLSoftware U resources for free. [Log in](https://hclsoftwareu.hcl-software.com/login-page){target="_blank"} or [Sign up](https://hclsoftwareu.hcl-software.com/hclsoftwareu-signup){target="_blank"} to get started. If you have further questions, [Contact us](https://hclsoftwareu.hcl-software.com/contactus){target="_blank"} or check the [FAQ](https://hclsoftwareu.hcl-software.com/frequently-asked-questions){target="_blank"}.
    - To learn more about the new features in CF212, take the [DX CF212 interactive lesson](https://hclsoftwareu.hcl-software.com/component/axs/?view=sso_config&id=4&forward=https%3A%2F%2Fhclsoftwareu.hcl-software.com%2Fcourses%2Flesson%2F%3Fid%3D1767){target="_blank"} on HCLSoftware U.

HCLSoftware U offers technical education for the HCLSoftware product portfolio, organized by practitioner role.

- To access Learning Journeys, events, and replays, go to the [HCL Digital Experience](https://hclsoftwareu.hcl-software.com/hcl-dx){target="_blank"} section.
- For more DX CF lessons, go to the **What's New** category of the [Courses](https://hclsoftwareu.hcl-software.com/courses?search=eyJjYXQiOiI1NSIsInRpdGxlIjoiIiwiZmlsdGVyIjoiIn0=){target="_blank"} section.
