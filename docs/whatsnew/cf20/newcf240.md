# What's new in CF240  

The following features and updates are available to customers installing HCL Digital Experience (DX) Container Update CF240 on supported platforms:

**All Digital Experience Versions (8.5, 9.0, 9.5)**

- Blueprint updates
- Core Editor - Configurable plugins and extended application availability
- My HCLSoftware delivery portal
- New How-to articles now available

**Digital Experience 8.5 and 9.0 Versions**

- Extended Support option now available for DX versions 8.5 and 9.0
- Automatically apply 9.5 from a later CF installation

**Digital Experience 9.5 Version**

- Presentation Designer - Feature updates

**Digital Experience 9.5 Container Version**

- Deploying DX and OpenSearch using GitOps
- Helm values updates
- Expanded DAM PostgreSQL username characters
- PostgreSQL 18 support for external DAM databases
- WAS, JDK, UBI, and iFix versions

**Notices of deprecation**

- Advanced rich text editor (8.5, 9.0, and 9.5)
- Enhanced rich text editor (8.5, 9.0, and 9.5)
- IBM MobileFirst (8.5, 9.0, and 9.5)
- People Service (9.5)
- PostgreSQL 11 runtime in DAM `persistence-node` container (9.5)
- Removal of automated Pod restart on ConfigMap updates (9.5)
- Ring API (9.5)
- Woodburn Studio demo site (9.5)

Go to the [HCL Software Support Site/HCL DX Software Fix list](https://support.hcltechsw.com/csm?id=kb_article&sysparm_article=KB0013939&sys_kb_id=519ebc84db1c341055f38d6d13961959){target="_blank"} for the list of software fixes, including Container Update releases.

## All Digital Experience Versions (8.5, 9.0, 9.5)

### Blueprint updates

=== "Containers"
    The HCL DX Blueprint design system has been updated for CF240. For more information on the changes, improvements, and bugfixes, refer to the [Blueprint changelog](https://opensource.hcltechsw.com/dx-blueprint-storybook/latest/?path=/docs/overview-changelog--documentation){target="_blank"}.

=== "On-Premises"
    The HCL DX Blueprint design system has been updated for CF240. For more information on the changes, improvements, and bugfixes, refer to the [Blueprint changelog](https://opensource.hcltechsw.com/dx-blueprint-storybook/latest/?path=/docs/overview-changelog--documentation){target="_blank"}.

### Core Editor - Configurable plugins and extended application availability

=== "Containers"
    Core Editor now provides its editing features as plugins that the Plugin Manifest Server delivers to the editor.

    - You can use a configuration file for each application to show or hide built-in controls, load or exclude plugins, and customize editor behavior, such as keyboard shortcuts, event handlers, and image options.
    - You can create custom plugins as JavaScript files and deploy them with a ConfigMap and Helm values.

    Core Editor is now also available as the rich text editor in Content Composer and Presentation Designer. For more information, refer to [Configuring Core Editor controls and plugins](../../manage_content/wcm_configuration/cfg_webcontent_auth_env/rich_text_editors/core_editor/configuring_applications.md), and [Creating a Core Editor plugin](../../manage_content/wcm_configuration/cfg_webcontent_auth_env/rich_text_editors/core_editor/creating_plugins.md).

=== "On-Premises"
    Core Editor now provides its editing features as plugins that the Plugin Manifest Server delivers to the editor.

    - You can use a configuration file for each application to show or hide built-in controls, load or exclude plugins, and customize editor behavior, such as keyboard shortcuts, event handlers, and image options.
    - You can create custom plugins as JavaScript files and deploy them by copying them into the plugin directory.

    Core Editor is now also available as the rich text editor in Presentation Designer. For more information, refer to [Configuring Core Editor controls and plugins](../../manage_content/wcm_configuration/cfg_webcontent_auth_env/rich_text_editors/core_editor/configuring_applications.md), and [Creating a Core Editor plugin](../../manage_content/wcm_configuration/cfg_webcontent_auth_env/rich_text_editors/core_editor/creating_plugins.md).

### My HCLSoftware delivery portal

=== "Containers"
    HCL DX software is available through the [My HCLSoftware portal](https://my.hcltechsw.com/){target="_blank"} for customers licensed for the HCL Digital Experience v9.5 offering. For more information, refer to the following knowledge article and help center topics:

    - [HCL Digital Experience offerings are now available for download from the MyHCLSoftware portal](https://support.hcl-software.com/csm?id=kb_article&sysparm_article=KB0120373){target="_blank"}
    - [Downloading and installing HCL DX from a software licensing portal](../../get_started/download/software_licensing_portal/index.md)
    - [HCL Digital Experience Cloud Native 9.5 entitlement checks](../../get_started/download/software_licensing_portal/configure_entitlement_checks/index.md)
    - [Entitlement checking in the My HCLSoftware delivery portal](../../get_started/download/software_licensing_portal/configure_entitlement_checks/mhs_license_and_delivery.md)

=== "On-Premises"
    HCL DX software is available through the [My HCLSoftware portal](https://my.hcltechsw.com/){target="_blank"} for customers licensed for the HCL Digital Experience v9.5 offering. For more information, refer to the following knowledge article and help center topics:

    - [HCL Digital Experience offerings are now available for download from the MyHCLSoftware portal](https://support.hcl-software.com/csm?id=kb_article&sysparm_article=KB0120373){target="_blank"}
    - [Downloading and installing HCL DX from a software licensing portal](../../get_started/download/software_licensing_portal/index.md)
    - [HCL Digital Experience Cloud Native 9.5 entitlement checks](../../get_started/download/software_licensing_portal/configure_entitlement_checks/index.md)
    - [Entitlement checking in the My HCLSoftware delivery portal](../../get_started/download/software_licensing_portal/configure_entitlement_checks/mhs_license_and_delivery.md)

### New How-to articles now available

=== "Containers"
    A new batch of How-to articles has been migrated from the knowledge base to the HCL DX Help Center. For more information, refer to the [New and migrated articles](../../guide_me/howto/whatsnew.md#cf240) section.

=== "On-Premises"
    A new batch of How-to articles has been migrated from the knowledge base to the HCL DX Help Center. For more information, refer to the [New and migrated articles](../../guide_me/howto/whatsnew.md#cf240) section.

## Digital Experience 8.5 and 9.0 Versions

### Extended Support option now available for DX versions 8.5 and 9.0

=== "On-Premises"
    HCLSoftware announced End of Support for HCL Digital Experience versions 8.5 and 9, effective June 30, 2025. Customers are encouraged to upgrade to HCL Digital Experience version 9.5, released in a continuous delivery model. Refer to the [Deprecated features](../deprecated_features.md) page for more information.

    To accommodate the customers who might be unable to update from DX versions 8.5 and 9.0 to DX version 9.5 by that date, customers can sign up for Extended Support. For more information, see the article [Starting on August 30, 2024, Extended Support is available for HCL Digital Experience V8.5.x and 9](https://support.hcltechsw.com/csm?id=kb_article&sysparm_article=KB0115794){target="_blank"}.

### Automatically apply 9.5 from a later CF installation

=== "On-Premises"
    In CF219, a feature was introduced where [DX version 9.5 is automatically applied](../../deployment/install/traditional/cf_install/index.md) to an 8.5 or 9.0 installation if the configuration setting `install_95=true` is set. Note that a later CF might apply 9.5 by default unless you set `install_95=false`. This statement is not a guarantee of future releases or their features.

## Digital Experience 9.5 Version

### Presentation Designer - Feature updates

=== "Containers"
    The following features are now available in Presentation Designer:

    - The **Link** static element can now display an image instead of text, so users can select the image to follow the link. You can add the image from a URL or select it from HCL DAM. For more information, refer to [Display the link as an image](../../manage_content/wcm_authoring/presentation_designer/usage/user_elements/static_elements.md#display-the-link-as-an-image).
    - You can use the **Rich text** static element to display formatted content, such as headings, lists, links, and styled text, in a single element. You can edit the content inline on the canvas or in the **Static rich text** dialog, which uses the [Core Editor](../../manage_content/wcm_configuration/cfg_webcontent_auth_env/rich_text_editors/core_editor/index.md). For more information, refer to [Rich text](../../manage_content/wcm_authoring/presentation_designer/usage/user_elements/static_elements.md#rich-text).

=== "On-Premises"
    The following features are now available in Presentation Designer:

    - The **Link** static element can now display an image instead of text, so users can select the image to follow the link. You can add the image from a URL or select it from HCL DAM. For more information, refer to [Display the link as an image](../../manage_content/wcm_authoring/presentation_designer/usage/user_elements/static_elements.md#display-the-link-as-an-image).
    - You can use the **Rich text** static element to display formatted content, such as headings, lists, links, and styled text, in a single element. You can edit the content inline on the canvas or in the **Static rich text** dialog, which uses the [Core Editor](../../manage_content/wcm_configuration/cfg_webcontent_auth_env/rich_text_editors/core_editor/index.md). For more information, refer to [Rich text](../../manage_content/wcm_authoring/presentation_designer/usage/user_elements/static_elements.md#rich-text).

## Digital Experience 9.5 Container Version

### Deploying DX and OpenSearch using GitOps

=== "Containers"
    The `hcl-dx-deployment` and `hcl-dx-search` Helm charts now support offline rendering with the `global.disableHelmLookupFunctions` flag, so you can deploy HCL DX and OpenSearch by using GitOps controllers such as Argo CD. For more information, refer to [Deploying DX using GitOps](../../deployment/install/container/helm_deployment/gitops_dx_deployment.md) and [Deploying OpenSearch using GitOps](../../deployment/install/container/helm_deployment/preparation/optional_tasks/optional_gitops_opensearch.md).

### Helm values updates

=== "Containers"
    Helm value properties in HCL DX that were added, removed, deprecated, or changed for this release are documented in [DX Helm values updates](../dx_helm_values_updates.md#cf240).

### Expanded DAM PostgreSQL username characters

=== "Containers"
    DAM PostgreSQL usernames can now contain at signs (`@`), hyphens (`-`), asterisks (`*`), and periods (`.`). Previously, `Persistence DAM User Credential secret` usernames could start only with a lowercase letter or underscore and contain only lowercase letters, digits, underscores, and dollar signs. All other requirements still apply: usernames must start with a lowercase letter or an underscore, maximum of 63 characters, not begin with `pg_`, and not use the reserved names `public` or `none`.

    For full requirements and configuration examples, refer to [Digital Asset Management PostgreSQL usernames](../../deployment/install/container/helm_deployment/preparation/optional_tasks/optional_configure_credentials.md#dam-postgresql-usernames).

### PostgreSQL 18 support for external DAM databases

=== "Containers"
    DX now supports PostgreSQL 18 as an external database for Digital Asset Management (DAM). The bundled internal PostgreSQL database remains at version 16. For more information, refer to [Configuring an external database for DAM](../../manage_content/digital_assets/configuration/external_dam_database.md).

### WAS, JDK, UBI, and iFix versions

=== "Containers"
    HCL DX 9.5 CF240 contains the following:

    - [WebSphere Application Server (WAS) 9.0.5.29](../../get_started/system_requirements/traditional/supported_config.md#websphere-application-server)
    - [Java Development Kit (JDK) 8.0.8.71](../../get_started/system_requirements/traditional/supported_config.md#java-sdk)
    - [Red Hat Universal Base Image (UBI)](../../deployment/install/container/image_list.md#hcl-dx-ubi-levels):
        - Core, Remote Search, and PostgreSQL Replication Manager: 8.10-1792742827
        - Other Images: 9.8-1792742033

    For more information, refer to [WAS, JDK, UBI, and iFix versions](../../get_started/system_requirements/kubernetes/kubernetes-runtime.md#was-jdk-ubi-and-ifix-versions).

## Notices of deprecation

### Advanced rich text editor (8.5, 9.0, and 9.5)

=== "Containers"
    The Advanced rich text editor (CKEditor) component in HCL DX was deprecated on August 05, 2025 and reached End of Support (EOS) on August 04, 2026. For more information, refer to [Deprecated features](../deprecated_features.md).

=== "On-Premises"
    The Advanced rich text editor (CKEditor) component in HCL DX was deprecated on August 05, 2025 and reached End of Support (EOS) on August 04, 2026. For more information, refer to [Deprecated features](../deprecated_features.md).

### Enhanced rich text editor (8.5, 9.0, and 9.5)

=== "Containers"
    The Enhanced rich text editor (TinyMCE) component in the HCL DX software was deprecated on December 08, 2026 and will reach End of Support (EOS) on October 01, 2027. For more information, refer to [Deprecated features](../deprecated_features.md).

=== "On-Premises"
    The Enhanced rich text editor (TinyMCE) component in the HCL DX software was deprecated on December 08, 2026 and will reach End of Support (EOS) on October 01, 2027. For more information, refer to [Deprecated features](../deprecated_features.md).

### IBM MobileFirst (8.5, 9.0, and 9.5)

=== "Containers"
    The IBM MobileFirst integration in HCL DX was deprecated and reached End of Support (EOS) on December 08, 2026. The IBM MobileFirst integration topics are removed from the HCL DX Help Center. For more information, refer to [Deprecated features](../deprecated_features.md).

=== "On-Premises"
    The IBM MobileFirst integration in HCL DX was deprecated and reached End of Support (EOS) on December 08, 2026. The IBM MobileFirst integration topics are removed from the HCL DX Help Center. For more information, refer to [Deprecated features](../deprecated_features.md).

### People Service (9.5)

=== "Containers"
    HCL People Service was deprecated on December 08, 2026 and will reach End of Support (EOS) on June 08, 2027. For more information, refer to [Deprecated features](../deprecated_features.md).

### PostgreSQL 11 runtime in DAM `persistence-node` container (9.5)

=== "Containers"
    Starting from CF240, the Digital Asset Management (DAM) `persistence-node` image contains only PostgreSQL 16 and Replication Manager (repmgr) 16 runtime components. The remaining PostgreSQL 11 binaries, setup scripts, upgrade logic, and runtime version-switching support are removed.

    Deployments running CF219 or earlier must first be upgraded to CF239 to migrate the PostgreSQL 11 data before upgrading to CF240. For more information, refer to [Upgrading to CF240 from CF219 or earlier](../../get_started/plan_deployment/container_deployment/dam_persistence_architecture.md#upgrading-to-cf240-from-cf219-or-earlier) and [Recently unsupported features](../unsupported_features.md#recently-unsupported-features).

### Removal of automated Pod restart on ConfigMap updates (9.5)

=== "Containers"
    Runtime Controller triggering Pod restarts for [direct configuration changes](../../deployment/manage/container_configuration/index.md#rollout-of-configuration-changes) in ConfigMaps is removed. You must restart the appropriate Pods manually to apply the changes made to the ConfigMaps for testing configurations. For more information, see [Deprecated features](../deprecated_features.md).

### Ring API (9.5)

=== "Containers"
    The Ring API was deprecated on December 08, 2026 and will reach End of Support (EOS) on December 08, 2027. HCL DX customers can use the [REST Services for Web Content Manager (v1 and v2)](../../manage_content/wcm_development/wcm_rest/index.md) instead. For more information, refer to [Deprecated features](../deprecated_features.md).

### Woodburn Studio demo site (9.5)

=== "Containers"
    The Woodburn Studio demo site in HCL DX was deprecated on August 05, 2025 and reached End of Support (EOS) on August 04, 2026. For more information, refer to [Deprecated features](../deprecated_features.md). It has been replaced by [Nex Haven](../../build_sites/nex_haven.md).

=== "On-Premises"
    The Woodburn Studio demo site in HCL DX was deprecated on August 05, 2025 and reached End of Support (EOS) on August 04, 2026. For more information, refer to [Deprecated features](../deprecated_features.md). It has been replaced by [Nex Haven](../../build_sites/nex_haven.md).

## Access the latest HCL Digital Experience 9.5 Education Materials on HCLSoftware U

!!!note
    - Access HCLSoftware U resources for free. [Log in](https://hclsoftwareu.hcl-software.com/login-page){target="_blank"} or [Sign up](https://hclsoftwareu.hcl-software.com/hclsoftwareu-signup){target="_blank"} to get started. If you have further questions, [Contact us](https://hclsoftwareu.hcl-software.com/contactus){target="_blank"} or check the [FAQ](https://hclsoftwareu.hcl-software.com/frequently-asked-questions){target="_blank"}.
    - To learn more about the new features in CF240, take the [DX CF240 interactive lesson](https://hclsoftwareu.hcl-software.com/component/axs/?view=sso_config&id=4&forward=https%3A%2F%2Fhclsoftwareu.hcl-software.com%2Fcomponent%2Fsplms%2Flesson%2F%3Fid%3D4841){target="_blank"} on HCLSoftware U.

HCLSoftware U offers technical education for the HCLSoftware product portfolio, organized by practitioner role.

- To access Learning Journeys, events, and replays, go to the [HCL Digital Experience](https://hclsoftwareu.hcl-software.com/hcl-dx){target="_blank"} section.
- For more DX CF lessons, go to the **What's New** category of the [Courses](https://hclsoftwareu.hcl-software.com/courses?search=eyJjYXQiOiI1NSIsInRpdGxlIjoiIiwiZmlsdGVyIjoiIn0=){target="_blank"} section.
