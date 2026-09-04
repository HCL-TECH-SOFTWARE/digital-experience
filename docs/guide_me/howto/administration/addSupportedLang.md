# How to add a new supported locale / language to Portal

## Applies to

> HCL Digital Experience v9.5 and higher

## Introduction

This documentation provides step-by-step instructions on how to add a new supported locale to your HCL Digital Experience / WebSphere Portal environment.

!!!note
    Before configuring the new locale at the portal level, ensure that all relevant custom and standard portlets are updated to support the new language resource bundles.
    [Adding a new language to render localized content](../../../deployment/manage/portal_admin_tools/language_support/supporting_new_language/add_newlanguage.md){target="_blank"}

## Instructions

Follow these steps to register the new locale in the portal using XMLAccess:

Create an XML file similar to the sample file below (adds the US Spanish Locale):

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

Import the XML to the portal server using XMLAccess or Administration >  Import XML.