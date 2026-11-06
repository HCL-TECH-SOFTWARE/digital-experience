# How to verify your code can read public render parameters in the Web Content Viewer portlet

## Applies to

> HCL Digital Experience v9.5 and higher

## Introduction

You can read and display public render parameters directly in HCL Digital Experience (DX) by configuring the Web Content Viewer portlet and referencing the context keys within your presentation templates. This article explains how to verify that your code can read public render parameters in the Web Content Viewer portlet.

## Instructions

To verify that your code can read public render parameters in the Web Content Viewer portlet, perform the following steps:

### Verifying the deployment descriptor

1. Confirm the required public render parameter is defined in the Web Content Viewer portlet deployment descriptor file located at:

    ```xml
    <wp_profile_root>\installedApps\PA_WCMLRingPortJSR286.ear\ilwwcm-localrende.war\WEB-INF\portlet.xml
    ```

2. Verify the `PUBLIC_CONTEXT` definition is present:

    ```xml
    <!-- public render parameters -->
    <public-render-parameter>
        <description>WCM public context</description>
        <identifier>PUBLIC_CONTEXT</identifier>
        <qname xmlns:wcm="http://www.ibm.com/xmlns/prod/datatype/content">wcm:context</qname>       
    </public-render-parameter>
    ```

### Editing the presentation template

1. Log in to HCL DX as an administrator.
2. Navigate to **Web Content > Authoring**.
3. Select the library that contains your presentation template.
4. Select **Edit > Edit in WCM HTML Editor**.
5. In the presentation template markup, add the following tag:

    ```plugin
    Render parameter: [Plugin:RenderParam key="PUBLIC_CONTEXT" type="public"]
    ```

6. Select **Save and Close**.

### Previewing and validating the output

1. In the presentation template, select **Preview** from the toolbar.
2. In the preview window, select the portal page configured with the Web Content Viewer portlet, such as **Web Content Preview**.

    !!! note
        The selected page must contain a Web Content Viewer portlet. Configure the viewer to receive links from **Other portlets and this portlet**. Otherwise, the preview might not render.

3. If the local portal page preview option does not appear:
    
    a. Select **Preferences > Edit Shared Settings > Previewing options**.
    
    b. Under Allow authors to preview content in the local portal pages selected below, select **Content Root > Applications > Content > Web Content Preview**.
    
    c. Select **OK**.

4. Select **Preview** to display the portal page in a new browser window.

5. In the browser address bar, insert the public render parameter and a test content path as a query parameter:

    ```plaintext
    &wcm:context=web content/articles
    ```

6. Locate the presentation template markup and verify the public render parameter value:

    ```text
    Render parameter: web content/articles
    ```

    !!!note
        Another render parameter listed in `portlet.xml` allows rendering custom or arbitrary content:

        ```xml
        <public-render-parameter>
         <description>Custom context that can be used for arbitrary render state information</description>
         <identifier>CUSTOM_CONTEXT</identifier>
         <qname xmlns:wcm="http://www.ibm.com/xmlns/prod/datatype/content">wcm:custom-context</qname>
        </public-render-parameter>
        ```  
        You will need to implement a custom context pre-processor to set the property.