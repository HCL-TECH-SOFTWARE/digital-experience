# How to resolve WCM image rendering discrepancies across cluster nodes

## Applies to

> HCL Digital Experience v9.5 and higher  

## Introduction

This documentation addresses an issue where Web Content Manager (WCM) images render successfully on one cluster node but fail to render on another.

## Instructions

In a clustered HCL DX environment, Web Content Manager (WCM) images may render successfully on one cluster node (such as the primary node) but fail on another node (such as the secondary node).  

This issue often occurs when nodes use conflicting WCM context roots.  

**Example Symptom:**  

Primary Node URL: `/mywps/wcm/connect/[uuid]/image.gif`  
Secondary Node URL: `/wps/wcm/connect/[uuid]/image.gif`  

Follow the steps below to verify and align the WCM configuration across both cluster nodes:  

1. Check both nodes to ensure that the **WCM_WCMConfigService** configuration does not contain hardcoded WCM contexts at the server level. If no hardcoded values exist, proceed to step 2.

2. Make sure the **variables.xml** file located in the following directory is the same on both nodes:

```bash
<wp_profile_root>\config\cells\<cellName>\nodes\<nodeName>\servers\WebSphere_Portal\variables.xml
```
