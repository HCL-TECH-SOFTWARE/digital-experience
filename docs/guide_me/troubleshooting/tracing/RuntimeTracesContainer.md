# How to enable runtime traces on a containerized DX environment

## Applies to

> HCL Digital Experience v9.5 and higher

## Introduction

There might be problem situations in which runtime traces need to be enabled in your HCL Digital Experience environment.  
When running on a containerized HCL DX environment, please use the procedure mentioned in this article to configure it.

!!!note
    The procedure to enabling runtime traces in a containerized environment is different to on-premise environments!
    If it is planed to enable detailed runtime traces on an scaled environment by using multiple dx-core pods please don't  enable these runtime traces in the IBM Integrated Solutions Console, because that might end up in a situation on which the runtime traces are then just reflected in one dx-core pod instance instead of setting it up in all instances!  

## Instructions

In an containerized HCL DX environment you can enable runtime traces as following:  

In the custom-values.yaml file, please set:

```yaml
logging:
# Core specific logging configuration for the WebSphere_Portal and server1 (configuration wizard) servers.
  core:
    level:
      # Setting the Runtime trace for the wp_profile/WebSphere_Portal server
      - "wp_profile:<trace-string>"
      # Setting the Runtime trace for the cw_profile/server1 server
      - "cw_profile:<trace-string>"
```

!!!note
    Please replace the tag `<trace-string>` with the individual trace-string that you want to set. For example trace-string: `com.aptrix.pluto.cmpnt.ResourceCmpnt=all`

For example:

```yaml
logging:
# Core specific logging configuration for the wp_profile/WebSphere_Portal server.
  core:
    level:
      - "wp_profile:*=info:com.aptrix.pluto.cmpnt.ResourceCmpnt=all"
      - "cw_profile:*=info:com.ibm.ws.*=all"
```

Set the required traces in the yaml as the examples show above, and do a **pod rollout restart** so that traces will take effect in all of the pods. This will not lead to a pod restart and the problem can be traced (also with multiple dx-core pods).

???+ info "Related information"
    [Configure and Access Logs](../../../deployment/manage/container_configuration/troubleshooting/configure_access_helm_logs.md){target="_blank"}  
    [Enable runtime traces in an on-premise environment](https://www.ibm.com/docs/en/was/9.0.5?topic=trace-enabling-running-server){target="_blank"}  
