# How to configure a default fallback page for rendering WCM content

## Applies to

> HCL Digital Experience v9.5 and higher

## Introduction

You can configure a default fallback page in HCL Digital Experience (DX) to render Web Content Manager (WCM) content when no explicit mapping is found. If an unexpected page displays, the user might lack the permissions to view the intended target. In this case, the portal server redirects the user to the pre-configured fallback page. Check the fallback page configuration to verify whether the displayed page is the configured default.

This article describes how to configure a default fallback page for rendering WCM content.

## Instructions

To configure a fallback page, perform the following steps:

### Creating the fallback page

1. Log in to HCL DX as an administrator.
2. Navigate to **Administration > Site Management > Pages**.
3. Under **Select Page**, select the location where you want to create the page.
4. Select **New Page**, and then enter the following values:
    - **Title**: Enter a title for the page.
    - **Unique Name**: Enter a unique name for the page. Record this value for the next section.
5. Select **OK**.

### Configuring the fallback property

1. Log in to the IBM WebSphere Integrated Solutions Console as an administrator.
2. Navigate to **Resources > Resource Environment > Resource Environment Providers**.
3. Select **WP ConfigService**.
4. Under **Additional Properties**, select **Custom Properties**.
5. Select **New**, and then enter the following values:
    - **Name**: `wcm.fallback.page`
    - **Value**: The unique name that you assigned to the page in the previous section, or the object ID of the page.
6. Select **Apply**, and then select **Save directly to the master configuration**.

### Restarting the HCL DX server

Restart the HCL DX server (`WebSphere_Portal` JVM) by using one of the following methods.

From the command line:

1. Open a command prompt on the HCL DX server, and navigate to the `wp_profile/bin` directory.
2. Stop the server:

    ```bash
    ./stopServer.sh WebSphere_Portal -username <ADMIN_USER> -password <ADMIN_PASSWORD>
    ```

3. Start the server:

    ```bash
    ./startServer.sh WebSphere_Portal
    ```

    **Note:** On Windows, use `stopServer.bat` and `startServer.bat`.

From the WebSphere Integrated Solutions Console on an clustered environment:

1. Log in to the IBM WebSphere Integrated Solutions Console as an administrator.
2. Navigate to **Servers > Server Types > WebSphere application servers**.
3. Select **WebSphere_Portal**.
4. Select **Restart**.

???+ info "Related information"
    - For more information, refer to [Setting up a web content fallback page](../../../manage_content/wcm_delivery/deliver_webcontent_on_dx/customizing_content/mp_wcm_fallback.md)