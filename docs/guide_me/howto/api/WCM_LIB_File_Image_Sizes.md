# How to determine the size of all file components and image components in a WCM library within a specified date range

## Applies to

> HCL Digital Experience v9.5 and Later

## Introduction

This document contains a code sample that can be pasted/modified into a .jsp file and run against a specified WCM library. This will print out the total size of all image components and file components with lastModifiedDate within a specified range.

!!!note
    This code will only work on the base portal as written (not on a Virtual Portal).

## Instructions

???+ info "DISCLAIMER OF WARRANTIES"
    The enclosed code is sample code created by HCL Corporation. This sample code is provided to you solely for the purpose of assisting in troubleshooting current issues or developing your applications. The code is provided "AS IS", without warranty of any kind. HCL shall not be liable for any damages arising out of your use of the sample code, even if they have been advised of the possibility of such damages. Note that debug of custom applications is beyond the scope of the HCL Support Contract.

1. Create this file on the DX Portal file system:

    ```bash
    <wp_profile_root>\installedApps\(cell name)\wcm.ear\ilwwcm.war\jsp\html\queryFileComponentDateRange.jsp**
    ```

2. Copy and paste the code below into the file then modify the contents for the desired library name and date range to query.

    ```java
    <%@ page import="com.ibm.workplace.wcm.api.*"%>
    <%@ page import="java.util.*,javax.servlet.jsp.JspWriter,java.io.*,java.text.*"%>
    <%@ page import="com.ibm.workplace.wcm.api.query.*"%>

    <%

    try {

            byte[] filebytes = null;
            SimpleDateFormat format = new SimpleDateFormat("yyyy-MM-dd");
            Date fromDate = format.parse ( "2020-04-01" ); //<---------Modify from date
            Date toDate = format.parse ( "2024-04-30" ); //<---------Modify to date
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

3. Execute the JSP with a URL similar to this:  

    ```text
    http://<host>:<port>/wps/wcm/jsp/html/queryFileComponentDateRange.jsp
    ```
