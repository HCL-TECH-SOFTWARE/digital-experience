# How to send email using the WCM mail module

## Applies to

> HCL Digital Experience v9.5 and higher

## Introduction

The Web Content Manager (WCM) mail module can be used to send out mails. This document describe the detailed steps that need to be done to send an email using the WCM Mail Module.

## Instructions

1. Configure WCM for your mail server by opening the IBM Integrated Solutions Console (WebSphere Application Server Administration Console).

2. Navigate to **Resources > Resource Environment > Resource  Environment Providers > WCM_WCMConfigService > Custom properties**.

3. Add the following properties:  
    - `connect.connector.mailconnector.defaultsmtpserver=mail.your mailserver.com`
    - `default.system-email=admin@yourmailserver.com`

4. Create a friendly URL mapping pointing to a Portal page. If you want the form to redirect to a page that uses the WCM local rendering portlet to display a `Thank You` message, append the WCM_GLOBAL_CONTEXT URL parameter to your redirect target URL.

5. Create an HTML Component in WCM containing your email form markup. Update the action attribute with your fully qualified hostname and the friendly URL mapping created in the previous step.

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

6. Map the HTML Component inside a Presentation Template to render the form on your portal page. Preview or navigate to the published page to send a test email and verify successful delivery and redirection.  
