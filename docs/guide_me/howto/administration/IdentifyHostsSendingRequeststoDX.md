# How to identify which hosts are sending requests to HCL DX

## Applies to

> HCL Digital Experience v9.5 and higher  

## Introduction

Learn various methods you can use to identify where requests to the HCL Digital Experience servers are coming from.

## Instructions

You can use the following steps to identify which hosts are sending requests to your HCL DX server:

1. Enable these traces: `com.ibm.ws.webcontainer.srt.SRTServletRequest=all`.  
    Then, `grep` or search the generated `trace.log` for the string `requestURI` or `getRequestURL`.

2. You can add additional trace strings to generate more information regarding what was received on the network:  
    `com.ibm.ws.webcontainer.*=all:com.ibm.wsspi.webcontainer.*=all:TCPChannel=all:HTTPChannel=all:GenericBNF=all`  

3. An additional trace to identify Portal "request response":  
    `com.ibm.wps.logging.resolver.RequestResponseLogger=all`.  
    Then, you can search for the generated file by looking in the `trace.log` for a string that looks like this:  
    `logging to external file [..path.../2017_05_15@14_06_00@751220623053869389.zip`  

4. It is possible to configure IBM WebSphere Application Server to log the IP Address of the machine that sent the request to an access log, see [MustGather: Short performance delays in WebSphere Application Server (requires IBM.com login)](https://www.ibm.com/support/pages/mustgather-short-performance-delays-websphere-application-server){target="_blank"}.

    In the IBM Integrated Solutions Console navigate to **WebSphere application servers > WebSphere_Portal > NCSA access and HTTP error logging**, then enable globally for both access and error (set to debug level with the drop-down).  

    **Example:**  

    Command:  

    ```bash
    tail ./<wp_profile_root>/logs/WebSphere_Portal/http_error.log
    ```

    Output:

    ```log
    [Tue, 17 Sep 2019 18:43:44 GMT] [DEBUG] [10.nn.nn.nn:62083/10.nn.nn.nn:10039] Sending headers to client
    ```

    Command:  

    ```bash
    tail ./<wp_profile_root>/logs/WebSphere_Portal/http_access.log
    ```

    Output:

    ```log
    10.134.105.12 - - [17/Sep/2019:11:43:38 -0700] "GET /wps/mycontenthandler/!ut/p/digest!-fL-8R3YTvrse06ccT9cPw/?     
    uri=menu:navigationMenu&navID=Z6_00000000000000A0BR2B300GS0&rootNode=ibm.portal.page.Applications HTTP/1.1" 200 390
    ```

    To see the IP address of the machine that sent the request to the DX server, you can search the generated `http_access.log` for the specific request and see the IP address of the requestor.  

5. If you are using a custom JSP, you can generate output displaying the remote host that sent the request by using the Portal API `getRemoteHost()` which will return the client OR the last proxy. You can find more about this method in the [LogEvent class documentation](../../../manage_content/pzn/deprecated/classes_apis_for_custom_listeners/log_event_class/pzn_logevent_class.md){target="_blank"}.  
