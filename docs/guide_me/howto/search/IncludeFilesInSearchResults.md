# How to include files located in WCM File Resource Components in search results

## Applies to

> HCL Digital Experience 8.5 and higher

## Introduction

You can index and surface document files, such as PDF or DOC formats, stored in Web Content Management (WCM) File Resource Components directly within HCL Digital Experience (DX) search results. Because the WCM seedlist relies on content items to establish a rendering context URL, files stored in components must be linked to content items to be crawled. This article explains how to include files from WCM File Resource Components in search results.

## Instructions

The WCM seedlist indexes WCM content items, which provide the required rendering context path for content URLs. To include files from File Resource Components in search results, associate the components with content items using one of the following methods:

- Add a file resource element within a content item and upload the file directly to that element instead of using a File Resource Component.
- Add a file resource reference element to the content item that references the existing File Resource Component.
- Use the WCM API to generate URLs to all library file resource components, then point a crawl URL to the custom JSP.
- Use the WCM API to create one content item per library file resource component.
  
If files linked through content items do not appear in search results, verify that attachment indexing is enabled in the search service properties:

1. Log in to the IBM WebSphere Integrated Solutions Console as an administrator.

    Example:

    ```url
    https://yourserver:10041/ibm/console
    ```

2. Navigate to **Resources > Resource Environment > Resource Environment Providers**.
3. Select **WCM_SearchService > Custom properties**.  
4. Locate the custom property `SearchService.SearchSeed.ExcludeFileAttachments` and verify its value:

    - `true`: File attachments (such as PDF or DOC files) are excluded from the search seed.
    - `false`: File attachments are indexed and included in search results. Set the property to `false` if attachments must be indexed.

5. Set the property to `false` if attachments must be indexed.
6. Select **Apply**.

!!!note
    For more information, refer to [Configuring Web Content Manager search options](../../../build_sites/search/cfg_dx_search/wcm_config_search.md){target="_blank"}.  
