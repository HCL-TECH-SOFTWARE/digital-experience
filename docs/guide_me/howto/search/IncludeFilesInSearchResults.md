# How to include the files (e.g. PDF or DOC) located in WCM File Resource Components in search results

## Applies to

> HCL Digital Experience 8.5 and higher

## Introduction

This document describe the detailed steps to include files (e.g. PDF or DOC files) located in the Web Content Management (WCM) File Resource Components in a search result.

## Instructions

The WCM Seedlist is based on WCM Content Items which implicitly provide a **rendering context** aka a path for a URL to render the content on the page. To include the files from File Resource Components it is needed to link them to content items in some manner. The options are:  

- Add a file resource element within a content item and upload the file to that element instead of using a File Resource Component
- Add a file resource reference element to the content item to point to the File Resource Component
- Use WCM API to generate URL's to all the library file resource components, then point a crawl URL to the .jsp
- Use WCM API to create one piece of content per library file resource component  
  
If the first two options above are not working as expected, check the setting for `SearchService.SearchSeed.ExcludeFileAttachments` located in:  

1) Open the Integrated Solutions Console (WebSphere Application Server admin console)

2) Go to **Resources > Resource Environment > Resource Environment Provides > WCM_SearchService > Custom properties**