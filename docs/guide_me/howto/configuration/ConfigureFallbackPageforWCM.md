# How to configure a default fallback page for rendering WCM content

## Applies to

> HCL Digital Experience 9.5 and higher

## Introduction

This document explains how to configure a default fallback page to render Web Content Manager (WCM) content when no explicit mapping is found.  

If an unexpected page displays, the user may lack the required permissions to view the intended target, causing the portal server to redirect to a pre-configured fallback page. Check the fallback page configuration settings described below to verify whether the displayed page is the configured default.

## Instructions

To configure a fallback page:

1. Create the target page and verify that a unique name has been assigned to it.  

2. Log in to the IBM WebSphere Integrated Solutions Console as administrator.

3. In the menu navigate to **Resources > Resource Environment > Resource Environment Providers**.  

4. Click to **WP ConfigService**.  

5. Under Additional Properties, click **Custom Properties**.

6. Click the **New** button and enter the property name `wcm.fallback.page`. Set the string value to the unique name or object ID of the DX page that you created as the fallback page.

7. Save the changes to the master configuration.

8. Restart the HCL DX server (WebSphere_Portal JVM).

???+ info "Related information"
    - [Setting up a web content fallback page](../../../manage_content/wcm_delivery/deliver_webcontent_on_dx/customizing_content/mp_wcm_fallback.md){target="_blank"}  
