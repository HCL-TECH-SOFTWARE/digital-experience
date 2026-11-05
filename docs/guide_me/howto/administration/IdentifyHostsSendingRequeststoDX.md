# How to identify which hosts are sending requests to HCL DX

## Applies to

> HCL Digital Experience v9.5 and higher  

## Introduction

You can track client network traffic and incoming connections to HCL Digital Experience (DX) servers by enabling diagnostic traces, server access logs, and servlet API calls. This article explains how to identify hosts sending requests to HCL DX.

## Instructions

To identify which hosts are sending requests to your HCL DX server, perform the following steps:

1. Enable the following trace string:

    ```text
    com.ibm.ws.webcontainer.srt.SRTServletRequest=all
    ```

2. Search the generated `trace.log` for the strings `requestURI` or `getRequestURL`.

    ```bash
    grep -E "requestURI|getRequestURL" <wp_profile_root>/logs/WebSphere_Portal/trace.log
    ```

3. Add additional trace strings to capture incoming network-level details:

    ```plaintext
    com.ibm.ws.webcontainer.*=all:com.ibm.wsspi.webcontainer.*=all:TCPChannel=all:HTTPChannel=all:GenericBNF=all
    ```

4. Enable the Portal request and response logger trace string:

    ```plaintext
    com.ibm.wps.logging.resolver.RequestResponseLogger=all
    ```

5. Locate the generated output file by searching `trace.log` for an entry similar to the following:

    ```plaintext
    logging to external file [..path.../2017_05_15@14_06_00@751220623053869389.zip]
    ```

<!--updated steps below, is this correct?-->
6. Configure IBM WebSphere Application Server (WAS) to record client IP addresses in an access log. For more information, refer to [MustGather: Short performance delays in WebSphere Application Server (requires IBM.com login)](https://www.ibm.com/support/pages/mustgather-short-performance-delays-websphere-application-server){target="_blank"}.

    1. Log in to the WebSphere Integrated Solutions Console as an administrator.
    2. Go to **Servers > Server Types > WebSphere application servers> WebSphere_Portal**.
    3. Under Troubleshooting, select **NCSA access and HTTP error logging**.
    4. Under General Properties, select the **Enable logging service at server start-up** box.
    5. Under Error logging, select the **Enable error logging** box.
    6. From the Error logging level list, select **DEBUG**.
    7. Select **Apply** and save the changes to the master configuration.

    **Example:**  

    `http_error.log`: Use the `tail` command to view the last 10 entries of the HTTP error log (`http_error.log`), which records low-level channel errors, debug events, and source-to-destination port transmissions:

    Command:  

    ```bash
    tail ./<wp_profile_root>/logs/WebSphere_Portal/http_error.log
    ```

    Output:

    ```log
    [Tue, 17 Sep 2019 18:43:44 GMT] [DEBUG] [10.nn.nn.nn:62083/10.nn.nn.nn:10039] Sending headers to client
    ```

    `http_access.log`: Use the `tail` command to view the last 10 incoming HTTP requests recorded in NCSA format inside the HTTP access log (`http_access.log`):

    Command:  

    ```bash
    tail ./<wp_profile_root>/logs/WebSphere_Portal/http_access.log
    ```

    Output:

    ```log
    10.134.105.12 - - [17/Sep/2019:11:43:38 -0700] "GET /wps/mycontenthandler/!ut/p/digest!-fL-8R3YTvrse06ccT9cPw/?     
    uri=menu:navigationMenu&navID=Z6_00000000000000A0BR2B300GS0&rootNode=ibm.portal.page.Applications HTTP/1.1" 200 390
    ```

    To identify the client IP address, search `http_access.log` for the matching request path and review the leading IP address in the log entry.  

7. If you use a custom JSP, call the `getRemoteHost()` API method to return the client IP address or the hostname of the immediate proxy. For more information about this method, refer to [LogEvent class documentation](../../../manage_content/pzn/deprecated/classes_apis_for_custom_listeners/log_event_class/pzn_logevent_class.md){target="_blank"}.  
