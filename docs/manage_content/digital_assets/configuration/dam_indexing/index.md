# DAM Indexing

You can use Digital Asset Management (DAM) as a data source of the DX Picker. Using DAM as a data source lets you search DAM assets and images efficiently using [OpenSearch (Search V2)](../../../../deployment//install/container/helm_deployment/preparation/optional_tasks/optional_install_new_search.md). To use DAM as a data source in the DX Picker, the following indexing processes are introduced:

- Initial indexing indexes all existing assets when the DAM server starts.
- Reindexing indexes all existing assets and revalidates stale indexes. You can trigger this process manually by using [DXClient](../../../../extend_dx/development_tools/dxclient/index.md) or the [DAM API](https://opensource.hcltechsw.com/experience-api-documentation/dam-api/){target="_blank"}.
- Live indexing indexes changes made in DAM in near real-time to keep indexes up-to-date.

For more information on DAM Indexing, refer to the following topics:

- **[Configuring DAM Indexing](./configure_dam_indexing.md)**  
Learn how to enable and configure DAM Indexing.
- **[Using DAM Indexing](./using_dam_indexing.md)**  
Learn how to use DAM Indexing.
- **[DAM Indexing limitations](dam_indexing_limitations.md)**  
Learn about the limitations of DAM Indexing.

???+ info "Related information"
    - [Installing the Search V2 backend](../../../../deployment/install/container/helm_deployment/preparation/optional_tasks/optional_install_new_search.md)  
    - [Running search queries by using the REST API](../../../../deployment/manage/container_configuration/configure_opensearch/run_search_queries_api.md)  