# How to send emails using the WCM mail module

## Applies to

> HCL Digital Experience v9.5 and higher

## Introduction

You can send emails from HCL Digital Experience (DX) by using the Web Content Manager (WCM) mail module. The module processes a form submission and sends the message through your configured SMTP server. This article describes how to send an email using the WCM mail module.

## Instructions

To send an email using the WCM mail module, perform the following steps:

### Configuring the mail server

1. Log in to the WebSphere Integrated Solutions Console as an administrator.
2. Navigate to **Resources > Resource Environment > Resource Environment Providers**.
3. Select **WCM_WCMConfigService**.
4. Under Additional Properties, select **Custom properties**.
5. Select **New**.
6. Add the following custom properties:

    For the SMTP server property:

    - Name: `connect.connector.mailconnector.defaultsmtpserver`
    - Value: `<MAIL_SERVER_HOSTNAME>` (for example, `mail.your mailserver.com`)

    For the system email property:

    - Name: `default.system-email`
    - Value: `<ADMIN_EMAIL_ADDRESS>` (for example, `admin@yourmailserver.com`)

7. Select **Apply**.
8. Restart the HCL DX server to apply the updated configuration properties.

### Creating a friendly URL mapping

1. Log in to HCL DX as an administrator.
2. Navigate to **Administration > Site Management > Pages**.
3. Select **New URL** to create a friendly URL mapping pointing to a Portal page.
4. Enter your Friendly URL name.
5. Select **A link to the following portal page** and choose the target page.
6. Select **OK**.

### Creating the email form

If you want the form to redirect to a page that uses the WCM local rendering portlet to display a `Thank You` message, append the `WCM_GLOBAL_CONTEXT` URL parameter to your redirect target URL.

1. In HCL DX, go to **Web Content > Authoring**.
2. Select **New > Component > HTML**.
3. Enter a Name for the component and select a Location library.   
4. In the HTML Markup field, enter your email form markup. Update the `action` attribute with your fully qualified hostname and the friendly URL mapping created earlier:

    ```html
    <form method = post action="http://<YOURFULLYQUALIFIEDHOST>:10038/wps/wcm/myconnect ?MOD=mail&func=mail&redirect=/wps/myportal/TestPAGE?WCM_GLOBAL_CONTEXT=/Web Content/SiteA/ SiteArea1/ThankYouPage ">
        <table>
            <tr><td>to: </td><td><input type="text" name="to" value="username"/></td></tr>
            <tr><td>from: </td><td><input type="text" name="from" value="from"/></td></tr>
            <tr><td>subject: </td><td><input type="text" name="subject" value="subject"/></td></tr>
            <tr><td>email: </td><td><textarea rows="10" cols="30" name="contents" value="contents"></textarea></td></tr>
            <tr><td></td><td><input type="submit" value="Send"></td></tr>
        </table>
    </form>
    ```

    - `<YOURFULLYQUALIFIEDHOST>`: Replace with the fully qualified hostname and port of your HCL DX server.
    - `TestPage`: Replace with the friendly URL mapping name.
    - `/Web Content/SiteA/SiteArea1/ThankYouPage`: Replace with the full WCM content path to your confirmation or `Thank You` content item.

5. Select **Save and Close**.

### Mapping form to a presentation template

Map the HTML Component inside a Presentation Template to render the form on your portal page.

1. In HCL DX, go to **Web Content > Authoring**.
2. Open an existing Presentation Template.
3. Select **Insert Tag**.
4. For tag type, select **Component** and choose the HTML component you created.  
5. Select **OK > Save and Close**.  
6. Preview or go to the published page to send a test email and verify successful delivery and redirection.  
