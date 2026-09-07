# How to add a new supported locale/language to HCL DX

## Applies to

> HCL Digital Experience v9.5 and higher

## Introduction

This documentation provides step-by-step instructions on how to add a new supported locale to your HCL Digital Experience environment.

!!!note
    Before configuring the new locale, ensure that all relevant custom and standard portlets are updated to support the new language resource bundles. For details, please read [Adding a new language to render localized content](../../../deployment/manage/portal_admin_tools/language_support/supporting_new_language/add_newlanguage.md){target="_blank"}.

## Instructions

Follow these steps to register the new locale in the portal using XMLAccess:

1. Create an XML file similar to the sample file below (adds the US Spanish locale):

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

2. Import the XML to the DX server using XMLAccess or in the Portal Administration page (under **Administration > Production > Import XML**). For details, please read [Importing pages or page hierarchies by using the XML Import portlet](../../../deployment/manage/portal_admin_tools/xml_config_interface/working_xml_config_interface/using_admin_portlets_for_xml_config/adxmltsk_portlets_imp.md){target="_blank"}.  
