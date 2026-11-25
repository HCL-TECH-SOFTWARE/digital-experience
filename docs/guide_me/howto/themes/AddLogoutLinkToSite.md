# How to add a logout link to your site theme

## Applies to

> HCL Digital Experience v9.5 and higher

## Introduction

You can display a logout link across every page of your site by adding to your custom HCL Digital Experience (DX) theme. Placing the link inside a dynamic content spot applies the change globally to all pages using that theme. This article explains how to add a logout link to your custom theme.

## Instructions

To add a logout link to the header of your theme, perform the following steps:

1. Open the JSP file mapped to your theme's header dynamic spot.
    - For example, `commonActions.jsp` which is found in the standard HCL DX themes.

2. Add the following code to the file:

    ```html
    <a id="logoutlink" href="<portal-navigation:url command='LogoutUser' keepNavigationalState='false'/>"><portal-fmt:text key="link.logout" bundle="nls.engine"/></a>
    ```

    - `<portal-navigation:url>`: Generates the portal action URL for the anchor tag's `href` attribute.
    - `command='LogoutUser'`: Triggers the portal logout command to end the current user session.
    - `keepNavigationalState='false'`: Clears the user's current navigational state upon logging out so session data does not persist.
    - `<portal-fmt:text>`: Retrieves the localized display text for the logout link using the link.logout key from the nls.engine resource bundle.

3. Save the file and redeploy your theme.
4. Invalidate the cache with the theme analyzer. Alternatively, select **Themes** \> **Analyzer** \> **Utilities** \> **Control Center** \> **Invalidate cache**. <!--should we expand the instructions? for step 4 can't test out the theme analyzer, can you assist where i can find this? I found the steps in another article-->
5. Clear the browser cache.
6. Load a page that uses your custom theme to see the logout link.