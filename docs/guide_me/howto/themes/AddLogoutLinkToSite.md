# How to add a logout link to your site / theme

## Applies to

> HCL Digital Experience v9.5 and higher

## Introduction

This document describes how to add a logout link to the page. The logout link is best added through the theme header. This way it will appear on the header for every page that uses your theme.  

## Instructions

You can add a logout link in your custom theme (dynamic content spot) in e.g. the header.

For example, in the **commonActions.jsp** file in your theme add code like the following:  

```html
<a id="logoutlink" href="<portal-navigation:url command='LogoutUser' keepNavigationalState='false'/>"><portal-fmt:text key="link.logout" bundle="nls.engine"/></a>
```

After making the change:

1. Redeploy your theme.
2. Invalidate the Cache using the theme analyzer.
3. Clear the browser cache.
4. Load a page that uses your custom theme to see the logout link.

The page should display your logout link in the header.  
