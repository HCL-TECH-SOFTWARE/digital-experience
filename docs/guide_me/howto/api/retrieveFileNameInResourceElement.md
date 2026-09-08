# How to retrieve the file name of a file stored in File Resource Element

## Applies to

> HCL Digital Experience v9.5 and higher

## Introduction

This document provide a WCM API sample code to retrieve the file name of a file stored in the file resource element.

## Instructions

???+ info "Disclaimer of warranties"
    The following code sample was created by HCL Corporation. It is provided solely to help you develop your applications. This sample is provided as is, without warranties of any kind. HCL is not liable for any damages that result from your use of this sample, even if HCL has been advised of the possibility of such damages.

```java
// Find the document id of the content items that match by name
DocumentIdIterator docIdIterator = ws.findByName(DocumentTypes.Content, "testcontent");
DocumentId docId;
Content currentContent;
 
//Loop through the document id's found in the iterator
while(docIdIterator.hasNext())
{
    docId = (DocumentId)docIdIterator.next();
    //Get the current content item
    currentContent = (Content)ws.getById(docId);
    standard out log message
    System.out.println("Log: Testing WCM API: Retrieved content name = " + (String)currentContent.getName());
    //Get the content's component reference element by name
    ContentComponent myCmpnt =(ContentComponent) currentContent.getComponent("MyComponent");
    System.out.println("Log: Testing WCM API: My Component getName = " + (String)myCmpnt.getName());
    //Typecast using ReferenceComponent in order to access the library component
    //Stored in the content's component reference element
    ReferenceComponent myRefCmpnt;
    myRefCmpnt = (ReferenceComponent)myCmpnt;
    //Get the LibraryComponent which your content is referencing
    LibraryComponent myLibCmpnt = myRefCmpnt.getComponentRef() ;
    System.out.println("Log: Testing WCM API: My Library Component name = " + myLibCmpnt.getName());
    //Use the instanceof method to confirm the library component type.
    //For example, this checks if your component is a Library File Component.
    if (myLibCmpnt instanceof LibraryFileComponent)
    {
        //In this example, the component reference holds a LibraryFileComponent.
        //This will get the file name of the file stored in the LibraryFileComponent.
        LibraryFileComponent fileCmpnt;
        fileCmpnt= (LibraryFileComponent)myLibCmpnt;
        //Standard out log message  
        System.out.println("Log: Testing WCM API: My Library File Component: File name = " + fileCmpnt.getFileName() ); 
    } 
}
```  
