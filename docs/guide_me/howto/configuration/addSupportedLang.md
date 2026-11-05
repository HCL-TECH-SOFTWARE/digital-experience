# How to add a new supported locale or language to HCL DX

## Applies to

> HCL Digital Experience v9.5 and higher

## Introduction

You can configure and render localized content across your portal by registering new locales directly in HCL Digital Experience (DX). This article explains how to add a new supported locale to your HCL DX environment.

!!!note
     Before configuring the new locale, ensure that all relevant custom and standard portlets are updated to support the new language resource bundles. For more information, refer to [Adding a new language to render localized content](../../../deployment/manage/portal_admin_tools/language_support/supporting_new_language/add_newlanguage.md).

## Instructions

To register a new locale in the portal using XMLAccess, perform the following steps:

1. Create an XML file similar to the sample file below (in the example, the file adds the US Spanish locale):

     ```xml
     <request xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" type="update" xsi:noNamespaceSchemaLocation="PortalConfig_8.0.0.xsd">
          <portal action="locate">
               <language action="update" domain="rel" locale="es_US">
               <localedata locale="es_US">
               <title>US_Spanish</title>
               </localedata>
               </language>
          </portal>
     </request>
     ```

     - `locale` (in `<language>` and `<localedata>`): Change `es_US` to the identifier for your target language and region. Use a standard lowercase two-letter ISO 639-1 language code and an uppercase two-letter ISO 3166-1 country code separated by an underscore (for example, `fr_FR` for French or `ja_JP` for Japanese).
     - `<title>`: Change `US_Spanish` to the descriptive name of the language as you want it to appear in the administration lists and language selectors.
     - `domain`: Keep set to `rel` unless your environment uses a custom release database domain setup.
     - `action`: Keep `update` to add the new locale or update an existing entry.

2. To import the XML to the HCL DX server using XMLAccess:

     1. Open a command prompt and navigate to the directory containing the XMLAccess client:
          
          Windows: `wp_profile_root\PortalServer\bin`
          
          Linux: `wp_profile_root/PortalServer/bin`
     
     2. Run the `xmlaccess` command with your administrator credentials, portal URL, and the XML input file:
          
          Windows:

          ```dos
          xmlaccess.bat -user admin_user_id -pwd admin_password -url http://hostname:port/wps/config -in input_file.xml -out result.xml
          ```

          Linux:

          ```bash
          ./xmlaccess.sh -user admin_user_id -pwd admin_password -url http://hostname:port/wps/config -in input_file.xml -out result.xml
          ```
     
          - `admin_user_id`: Change to the administrator username for your portal environment.
          - `admin_password`: Change to the password associated with your administrator user account.
          - `hostname:port`: Change to the fully qualified domain name (or IP address) and the HTTP port of your HCL DX server.
          - `input_file.xml`: Change to the full or relative path to the XML file created in step 1.
          - `result.xml`: Specify the file path where XMLAccess should output execution logs and server response messages.

3. Alternatively, to import the XML file in HCL DX:
     
     1. Log in to your HCL DX environment as an administrator.
     2. Open the **Administration** menu.
     3. In the left navigation pane, select **Production > XML Import**.
     4. Under Directory, select **Choose File** and choose the XML file created in step 1.
     5. Select **Import** to apply the configuration.

For more information, refer to [Importing pages or page hierarchies by using the XML Import portlet](../../../deployment/manage/portal_admin_tools/xml_config_interface/working_xml_config_interface/using_admin_portlets_for_xml_config/adxmltsk_portlets_imp.md).  
