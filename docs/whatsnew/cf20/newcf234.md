# What's new in CF234 

The following features and updates are available to customers installing HCL Digital Experience (DX) Container Update CF234 on supported platforms:

**All Digital Experience Versions (8.5, 9.0, 9.5)**

- Blueprint updates
- My HCLSoftware delivery portal
- New How-to articles now available
- Presentation Designer - Canvas Context Preview
- WCM AI Analysis - Additional configuration options for custom AI providers
- Woodburn Studio demo site installation removed 

**Digital Experience 8.5 and 9.0 Versions**

- Extended Support option now available for DX versions 8.5 and 9.0
- Automatically apply 9.5 from a later CF installation

**Digital Experience 9.5 Version**

- HCL Doc IQ chatbot for the DX Help Center
- Presentation Designer - Canvas Context Preview

**Digital Experience 9.5 Container Version**

- DAM - New actions available in Database Analysis
- Helm values updates
- Search V2 - Expanded support for Certificate DNs

**Notices of deprecation**

- CKEditor Rich Text Editor (8.5, 9.0, and 9.5)
- Removal of automated Pod restart on ConfigMap updates (9.5)
- Woodburn Studio demo site (9.5)

Go to the [HCL Software Support Site/HCL DX Software Fix list](https://support.hcltechsw.com/csm?id=kb_article&sysparm_article=KB0013939&sys_kb_id=519ebc84db1c341055f38d6d13961959){target="_blank"} for the list of software fixes, including Container Update releases.

## All Digital Experience Versions (8.5, 9.0, 9.5)

### Blueprint updates

=== "Containers"
    The HCL DX Blueprint design system has been updated for CF234. For more information on the changes, improvements, and bugfixes, refer to the [Blueprint changelog](https://opensource.hcltechsw.com/dx-blueprint-storybook/234.0.0/?path=/docs/overview-changelog--documentation){target="_blank"}.

=== "On-Premises"
    The HCL DX Blueprint design system has been updated for CF234. For more information on the changes, improvements, and bugfixes, refer to the [Blueprint changelog](https://opensource.hcltechsw.com/dx-blueprint-storybook/234.0.0/?path=/docs/overview-changelog--documentation){target="_blank"}.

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
    A new batch of How-to articles has been migrated from the knowledge base to the HCL DX Help Center. For more information, refer to the [New and migrated articles](../../guide_me/howto/whatsnew.md#cf234) section.

=== "On-Premises"
    A new batch of How-to articles has been migrated from the knowledge base to the HCL DX Help Center. For more information, refer to the [New and migrated articles](../../guide_me/howto/whatsnew.md#cf234) section.

### Presentation Designer - Canvas Context Preview

=== "Containers"
    The Canvas Context Preview feature in Presentation Designer lets you preview how presentation templates render with Web Content Manager (WCM) content items. Visualizing templates with real data helps you verify layouts and data mapping across different device views before publishing. For more information on this feature, refer to [Canvas Context Preview in Presentation Designer](../../manage_content/wcm_authoring/presentation_designer/usage/context_preview.md).

=== "On-Premises"
    The Canvas Context Preview feature in Presentation Designer lets you preview how presentation templates render with Web Content Manager (WCM) content items. Visualizing templates with real data helps you verify layouts and data mapping across different device views before publishing. For more information on this feature, refer to [Canvas Context Preview in Presentation Designer](../../manage_content/wcm_authoring/presentation_designer/usage/context_preview.md).

### WCM AI Analysis - Additional configuration options for custom AI providers

=== "Containers"
    You can now use two additional configuration parameters to connect the default AI provider to alternative, OpenAI-compatible services: `OPENAI_HOST` and `OPENAI_SCHEME`. Use `OPENAI_HOST` to connect to a different AI analysis host. Use `OPENAI_SCHEME` to set the protocol scheme for AI calls. For more information on these configuration options, refer to [OpenAI ChatGPT specific custom configurations](../../get_started/plan_deployment/traditional_deployment/wcm_env/wcm_ai_analysis.md#openai-chatgpt-specific-custom-configurations).

=== "On-Premises"
    You can now use two additional configuration parameters to connect the default AI provider to alternative, OpenAI-compatible services: `OPENAI_HOST` and `OPENAI_SCHEME`. Use `OPENAI_HOST` to connect to a different AI analysis host. Use `OPENAI_SCHEME` to set the protocol scheme for AI calls. For more information on these configuration options, refer to [OpenAI ChatGPT specific custom configurations](../../get_started/plan_deployment/traditional_deployment/wcm_env/wcm_ai_analysis.md#openai-chatgpt-specific-custom-configurations).

### Woodburn Studio demo site installation removed (9.5)

=== "Containers"
     Starting with CF234, the Woodburn Studio demo site in HCL DX will no longer be available for installation. [Woodburn Studio demo site](../../build_sites/woodburn_studio/index.md). 

=== "On-Premises"
     Starting with CF234, the Woodburn Studio demo site in HCL DX will no longer be available for installation. [Woodburn Studio demo site](../../build_sites/woodburn_studio/index.md).

## Digital Experience 8.5 and 9.0 Versions

### Extended Support option now available for DX versions 8.5 and 9.0

=== "On-Premises"
    HCLSoftware announced End of Support for HCL Digital Experience versions 8.5 and 9, effective June 30, 2025. Customers are encouraged to upgrade to HCL Digital Experience version 9.5, released in a continuous delivery model. Refer to the [Deprecated features](../deprecated_features.md) page for more information.

    To accommodate the customers who might be unable to update from DX versions 8.5 and 9.0 to DX version 9.5 by that date, customers can sign up for Extended Support. For more information, see the article [Starting on August 30, 2024, Extended Support will be available for HCL Digital Experience V8.5.x and 9](https://support.hcltechsw.com/csm?id=kb_article&sysparm_article=KB0115794){target="_blank"}. Extended support will be offered from June 30, 2025 until June 30, 2026.

### Automatically apply 9.5 from a later CF installation

=== "On-Premises"
    In CF219, a feature was introduced where [DX version 9.5 is automatically applied](../../deployment/install/traditional/cf_install/index.md) to an 8.5 or 9.0 installation if the configuration setting `install_95=true` is set. Note that a later CF might apply 9.5 by default unless you set `install_95=false`. This statement is not a guarantee of future releases or their features.

## Digital Experience 9.5 Version

### HCL Doc IQ chatbot for the DX Help Center

=== "Containers"
    The HCL Doc IQ chatbot is now available in the DX Help Center. This AI tool answers product-related questions, summarizes information, and provides direct links to relevant documentation. To try this out yourself, select the chat bubble icon ![DOC IQ logo](./../../assets/dociq_logo.png){ width="24" } on the lower right corner of any DX Help Center page. To provide feedback, select the thumbs-up or thumbs-down button. If you select thumbs-down, a prompt appears asking for your name and the reason for your feedback.

    !!!note 
        - Doc IQ is currently in Feature Preview, with continued improvements planned for future releases.
        - The chatbot takes up to 24 hours after release day to display information related to the latest CF.

    For more information on how to use the chatbot, refer to [HCL Doc IQ chatbot (Preview)](../../get_started/product_overview/doc_iq_chatbot.md).

=== "On-Premises"
    The HCL Doc IQ chatbot is now available in the DX Help Center. This AI tool answers product-related questions, summarizes information, and provides direct links to relevant documentation. To try this out yourself, select the chat bubble icon ![DOC IQ logo](./../../assets/dociq_logo.png){ width="24" } on the lower right corner of any DX Help Center page. To provide feedback, select the thumbs-up or thumbs-down button. If you select thumbs-down, a prompt appears asking for your name and the reason for your feedback.

    !!!note 
        - Doc IQ is currently in Feature Preview, with continued improvements planned for future releases.
        - The chatbot takes up to 24 hours after release day to display information related to the latest CF.

    For more information on how to use the chatbot, refer to [HCL Doc IQ chatbot (Preview)](../../get_started/product_overview/doc_iq_chatbot.md).

### Presentation Designer - Canvas Context Preview

=== "Containers"
    The Canvas Context Preview feature in Presentation Designer lets you preview how presentation templates render with Web Content Manager (WCM) content items. Visualizing templates with real data helps you verify layouts and data mapping across different device views before publishing. For more information on this feature, refer to [Canvas Context Preview](../../manage_content/wcm_authoring/presentation_designer/usage/context_preview.md).

=== "On-Premises"
    The Canvas Context Preview feature in Presentation Designer lets you preview how presentation templates render with Web Content Manager (WCM) content items. Visualizing templates with real data helps you verify layouts and data mapping across different device views before publishing. For more information on this feature, refer to [Canvas Context Preview](../../manage_content/wcm_authoring/presentation_designer/usage/context_preview.md).

## Digital Experience 9.5 Container Version

### DAM - New actions available in Database Analysis

=== "Containers"
    New actions are now available in the Database Analysis feature of HCL Digital Asset Management (DAM). You can now retrigger failed operations, generate access references, and move orphaned media items into your desired collections. For more information on these new actions, refer to [Operations Metrics](../../manage_content/digital_assets/usage/managing_dam/database_analysis.md#operations-metrics), [Collections Missing Access Reference ID](../../manage_content/digital_assets/usage/managing_dam/database_analysis.md#collections-missing-access-reference-id), and [Media Items not in Collection](../../manage_content/digital_assets/usage/managing_dam/database_analysis.md#media-items-not-in-collection).

### Helm values updates

=== "Containers"
    Helm value properties in HCL DX that were added, removed, or changed for this release are documented in [DX Helm values updates](../dx_helm_values_updates.md#cf234).

### Search V2 - Expanded support for Certificate DNs

=== "Containers"
    The Search V2 backend now supports comprehensive Distinguished Name (DN) validation and role mapping for administrative certificates. This update ensures compatibility with complex organizational security standards by supporting seven core attribute types: `CN`, `OU`, `O`, `L`, `ST`, `C`, and `DC`.

    The OpenSearch entrypoint script now automatically parses the Common Name (CN) from your `adminDN` and maps it to the `all_access` administrative role in the security configuration. For more information refer to [Installing the Search V2 backend](../../deployment/install/container/helm_deployment/preparation/optional_tasks/optional_install_new_search.md#preparing-certificates-for-inter-service-communication).

### WAS, JDK, and iFix versions

=== "Containers"
    HCL DX 9.5 CF23 contains the following:

    - [WebSphere Application Server 9.0.5.26](../../get_started/system_requirements/traditional/supported_config.md#websphere-application-server)
    - [Java Development Kit 8.0.8.55](../../get_started/system_requirements/traditional/supported_config.md#java-sdk)
    - iFix PH68243
    - iFix PH68418

## Notices of deprecation

### Advanced Rich Text Editor (CKEditor) (8.5, 9.0, and 9.5)

=== "Containers"
    The Advanced Rich Text Editor (CKEditor) component in HCL DX was deprecated on August 05, 2025 and will reach End of Support (EOS) on August 04, 2026. For more information, refer to [Deprecated features](../deprecated_features.md).

=== "On-Premises"
    The Advanced Rich Text Editor (CKEditor) component in HCL DX was deprecated on August 05, 2025 and will reach End of Support (EOS) on August 04, 2026. For more information, refer to [Deprecated features](../deprecated_features.md).

### Removal of automated Pod restart on ConfigMap updates (9.5)

=== "Containers"
    Runtime Controller triggering Pod restarts for [direct configuration changes](../../deployment/manage/container_configuration/index.md#rollout-of-configuration-changes) in ConfigMaps is removed. You must restart the appropriate Pods manually to apply the changes made to the ConfigMaps for testing configurations. For more information, see [Deprecated features](../deprecated_features.md).

### Woodburn Studio demo site (9.5)

=== "Containers"
    The Woodburn Studio demo site in HCL DX has been deprecated on August 05, 2025 and will reach End of Support (EOS) on August 04, 2026. For more information, refer to [Deprecated features](../deprecated_features.md). It has been replaced by [Nex Haven](../../build_sites/nex_haven.md).

=== "On-Premises"
    The Woodburn Studio demo site in HCL DX has been deprecated on August 05, 2025 and will reach End of Support (EOS) on August 04, 2026. For more information, refer to [Deprecated features](../deprecated_features.md). It has been replaced by [Nex Haven](../../build_sites/nex_haven.md).

## Access the latest HCL Digital Experience 9.5 Education Materials on HCLSoftware U

The HCLSoftware U offers technical education for the HCL Software portfolio of products, organized by practitioner role. See the [HCL Digital Experience](https://hclsoftwareu.hcl-software.com/hcl-dx){target="_blank"} section of HCLSoftware U and the [What’s New for Digital Experience](https://hclsoftwareu.hcl-software.com/courses?search=eyJjYXQiOiI1NSIsInRpdGxlIjoiIiwiZmlsdGVyIjoiIn0=){target="_blank"} section for more information.
