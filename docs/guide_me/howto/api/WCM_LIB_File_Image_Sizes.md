# How to determine the size of file and image components in a WCM library within a specified date range

## Applies to

> HCL Digital Experience v9.5 and higher

## Introduction

You can determine the total size of file and image components in a Web Content Manager (WCM) library in HCL Digital Experience (DX) by running a JSP code. This article describes how to determine the size of all file components and image components in a WCM library `lastModifiedDate` within a specified date range.

!!!note
    This code only works on the base portal as written and will not work on a Virtual Portal.

## Instructions

???+ info "DISCLAIMER OF WARRANTIES"
    The enclosed code is sample code created by HCL Corporation. This sample code is provided to you solely for the purpose of assisting in troubleshooting current issues or developing your applications. The code is provided "AS IS", without warranty of any kind. HCL shall not be liable for any damages arising out of your use of the sample code, even if they have been advised of the possibility of such damages. Note that debug of custom applications is beyond the scope of the HCL Support Contract.

To determine the size of all file and image components in a WCM library within a specified date range, perform the following steps:

1. Create the following file on the server where HCL DX is installed:

    ```bash
    <wp_profile_root>\installedApps\(cell name)\wcm.ear\ilwwcm.war\jsp\html\queryFileComponentDateRange.jsp
    ```

    - `<wp_profile_root>`: The HCL DX profile root directory.
    - `(cell name)`: The name of your cell.

2. Copy the following code into the file, and then modify the library name and the date range to query:

    ```java
    <%@ page import="com.ibm.workplace.wcm.api.*"%>
    <%@ page import="java.util.*,javax.servlet.jsp.JspWriter,java.io.*,java.text.*"%>
    <%@ page import="com.ibm.workplace.wcm.api.query.*"%>

    <%

    try {

            byte[] filebytes = null;
            SimpleDateFormat format = new SimpleDateFormat("yyyy-MM-dd");
            Date fromDate = format.parse ( "2020-04-01" ); //<---------Modify from date
            Date toDate = format.parse ( "2026-04-30" ); //<---------Modify to date
            long total = 0;
            Workspace myworkspace = WCM_API.getRepository().getSystemWorkspace();
            myworkspace.login();

            Library lib = myworkspace.getDocumentLibrary("jdrLibrary"); //<--------Modify library name
            QueryService queryService = myworkspace.getQueryService();
            //FILE COMPONENTS *****************************
            out.println("FILE COMPONENTS:<BR>");
            Query query = queryService.createQuery();
            query.addSelector(Selectors.libraryEquals(lib));
            query.addSelector(Selectors.typeEquals(LibraryFileComponent.class));
            query.addSelector(HistorySelectors.modifiedSince(fromDate));
            query.addSelector(HistorySelectors.modifiedBefore(toDate));
            ResultIterator results = queryService.execute(query);

            while (results.hasNext())
            {
                LibraryFileComponent fc = (LibraryFileComponent) results.next();
                out.println("<br>FileComponent: " + fc.getName());
                filebytes = fc.getFile();
                out.println(" ....Attached file size = " + filebytes.length);
                total += filebytes.length;
            }

            out.println("<br><br>Size of all files within file components in this library: " + total);
            //IMAGE COMPONENTS *****************************
            total = 0;
            out.println("<BR><BR><BR>IMAGE COMPONENTS:<BR>");
            Query query2 = queryService.createQuery();
            query2.addSelector(Selectors.libraryEquals(lib));
            query2.addSelector(Selectors.typeEquals(LibraryImageComponent.class));
            ResultIterator results2 = queryService.execute(query2);

            while (results2.hasNext())
            {
                LibraryImageComponent ic = (LibraryImageComponent) results2.next();
                out.println("<br>ImageComponent: " + ic.getName());
                filebytes = ic.getImage();
                out.println(" ....Attached image size = " + filebytes.length);
                total += filebytes.length;
            }

            out.println("<br><br>Size of all images within image components in this library: " + total);
            myworkspace.logout();
    }
    catch (Exception e) {
        out.println("Exception " + e.getMessage());
        e.printStackTrace();
    }
    %>
    ```

    - `Date fromDate = format.parse ( "2020-04-01" )`: The start date of the range to query, in the yyyy-MM-dd format.
    - `Date toDate = format.parse ( "2026-04-30" )`: The end date of the range to query, in the yyyy-MM-dd format.
    - `Library lib = myworkspace.getDocumentLibrary("jdrLibrary")`: The name of the WCM library to query.

3. Run the JSP by opening a URL similar to the following in a browser:

    ```text
    http://<host>:<port>/wps/wcm/jsp/html/queryFileComponentDateRange.jsp
    ```

    - `<host>`: The host name or IP address of the HCL DX server.
    - `<port>`: The port number of the HCL DX server.  
