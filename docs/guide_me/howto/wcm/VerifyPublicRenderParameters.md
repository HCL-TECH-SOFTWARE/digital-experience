# How to verify your code can read public render parameters in the Web Content Viewer portlet

## Applies to

> HCL Digital Experience v9.5 and higher

## Introduction

This document provides a simple test to verify your code is able to read public render parameters in the Web Content Viewer Portlet.

## Instructions

When using the Web Content Viewer Portlet, you can check for any missing public render parameters defined in it's portlet.xml located here:  `<wp_profile_root>\installedApps\\PA_WCMLRingPortJSR286.ear\ilwwcm-localrende.war\WEB-INF\portlet.xml`

Note this parameter:

```xml
<!-- public render parameters -->
<public-render-parameter>
    <description>WCM public context</description>
    <identifier>PUBLIC_CONTEXT</identifier>
    <qname xmlns:wcm="http://www.ibm.com/xmlns/prod/datatype/content">wcm:context</qname>       
</public-render-parameter>
```

1. To read/display this parameter, edit a presentation template to add this line:  

   ```plugin
   Render parameter: [Plugin:RenderParam key="PUBLIC_CONTEXT" type="public"]
   ```

2. Preview the presentation template on a local portal page that is configured with a Web Content Viewer Portlet. Use the page **Web Content Preview** option. If you do not see the option to preview on a Portal page when you click the **Preview** button, click on **Preferences** in the left column of the Authoring Portlet.

    1. Go to **Edit Shared Settings > Previewing options**
    2. On the **Allow authors to preview content in the local portal pages selected below**, select the page **Content Root > Applications > Content > Web Content Preview**.
    3. Click **OK**.  
3. Verify the public render parameter is printed. It should look something like this:  

    ```text
    Render parameter: web content/articles
    ```

    !!!note
        There is another render parameter listed in **portlet.xml** that allows you to render **custom/arbitrary** content:
        ```xml
        <public-render-parameter>
         <description>Custom context that can be used for arbitrary render state information</description>
         <identifier>CUSTOM_CONTEXT</identifier>
         <qname xmlns:wcm="http://www.ibm.com/xmlns/prod/datatype/content">wcm:custom-context</qname>
        </public-render-parameter>
        ```  
        You will need to implement a custom context pre-processor to set the property.  
