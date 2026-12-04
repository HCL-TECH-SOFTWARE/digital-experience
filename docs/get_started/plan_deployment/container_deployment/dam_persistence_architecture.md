# Digital Asset Management persistence

This topic describes the components of the [Digital Asset Management (DAM)](../../../manage_content/digital_assets/index.md) persistence. The updated DAM persistence feature is available with HCL Digital Experience (DX) 9.5 Container Update CF198 and later.

![Digital Asset Management persistence component architecture](../../../images/dam_persistence_components.png "DAM persistence components")

![Digital Asset Management persistence cluster architecture](../../../images/dam_persistence_cluster_architecture.png "DAM persistence cluster architecture")

## `persistence-node`

The `persistence-node` provides the database functions for DAM. The `persistence-node` is a DX [Red Hat Universal Base Image \(UBI\)](https://www.redhat.com/en/blog/introducing-red-hat-universal-base-image) container image installed with PostgreSQL and the Replication Manager Service. The [`repmgr`](https://repmgr.org/) is an open-source tool suite for managing replication and failover in a cluster of PostgreSQL servers. The `repmgr` enhances the built-in hot-standby capabilities of PostgreSQL with tools to set up standby servers, monitor replication, and perform administrative tasks, such as failover or manual switchover operations.

In case of PostgreSQL master server failure, the `repmgr` service switches the server role from primary to standby.

The `persistence-node` configurations are available in the Helm chart [values.yaml](../../../deployment/install/container/helm_deployment/preparation/mandatory_tasks/prepare_configuration.md) file as `persistenceNode`.

The administrator can configure the number of `persistence-nodes` under `scaling` configuration.

```yaml
# Scaling settings for deployed applications
scaling:
  # The default amount of replicas per application
  replicas:
    persistenceConnectionPool: 1
    persistenceNode: 3
```

!!! note
    Scaling affects only the read requests and ensures failover capabilities. Write requests are always directed only to the primary pod.

The `persistence-node` is a stateful application and it requires a volume. The configuration must have a dynamic volume class to start the container. You must update the `storageClassName` and `storage`  according to the cloud service provider and project requirements.

```yaml
volumes:
  # Persistent Volumes for Persistence Node
  persistenceNode:
    # Database PVC, one per Persistence Node
    database:
      storageClassName: "manual"
      requests:
        storage: "2Gi"
      # Optional volume name to specifically map to.
      volumeName:
```

### Supported PostgreSQL and Replication Manager components

Starting CF240, the `persistence-node` image contains only PostgreSQL 16 and Replication Manager (repmgr) 16 runtime components. The remaining PostgreSQL 11 binaries, setup scripts, upgrade logic, and runtime version-switching support are removed.

The persistence volume mount remains unchanged for compatibility with existing deployments.

!!! note
    An external DAM database can run a different PostgreSQL version. For more information, refer to [Supported PostgreSQL versions](../../../manage_content/digital_assets/configuration/external_dam_database.md#supported-postgresql-versions).

### Upgrading to CF240 from CF219 or earlier

!!! note
    Because CF240 and later releases no longer include the PostgreSQL 11-to-16 migration logic, deployments running CF219 or earlier must first be upgraded to CF239 while that migration logic is still available. This allows the PostgreSQL 11 data to be migrated before upgrading to CF240.

Upgrades from CF219 or earlier retain the PostgreSQL 11 data directory on the volume. To remove the data directory after upgrading to CF240 or later, refer to the following instructions. Make sure to change the pod name accordingly and execute the commands for all persistence pods.

1. Navigate to the persistence pod using the following command:

    ```bash
    kubectl -n dxns exec -it dx-deployment-persistence-node-0 bash
    ```

2. Remove the PostgreSQL 11 data directory by running the following command:

    ```bash
    rm -rf '/var/lib/pgsql/11/data/dx'
    ```

    !!! note
        Delete only the PostgreSQL 11 data directory (`dx`). It is stored side by side with the PostgreSQL 16 data folder under the same mount path, `/var/lib/pgsql/11/data`. Deleting the mount path itself, or any other folder under it, also removes the PostgreSQL 16 data.

If the upgrade fails, roll back to the previous CF version and contact [HCL Software Customer Support](https://support.hcltechsw.com/csm?id=csm_index){target="_blank"}.

## `persistence-connection-pool`

The `persistence-connection-pool` container runs the [Pg-pool](https://www.pgpool.net/mediawiki/index.php/Main_Page) service. Pg-pool is middleware that works between `persistence-node` and DAM.

The service provides the following services:

- Connection pooling
- Load balancing

For better performance, the administrator can scale the `persistence-connection-pool` to more than one pod. The `persistence-connection-pool` configurations are available in Helm chart [values.yaml](../../../deployment/install/container/helm_deployment/preparation/mandatory_tasks/probes_configuration.md) file as `persistenceConnectionPool`.

```yaml
# Scaling settings for deployed applications
scaling:
  # The default amount of replicas per application
  replicas:
    persistenceConnectionPool: 1
    persistenceNode: 3
```

The following example shows a persistence cluster in a successful deployment.

![](../../../images/cluster_status_example.png "Persistence cluster in a successful deployment")

???+ info "Related information"
    - [HCL Digital Asset Management](../../../manage_content/digital_assets/index.md)
