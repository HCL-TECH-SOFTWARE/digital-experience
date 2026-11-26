# DX IQ limitations

This page lists the known limitations of HCL Digital Experience (DX) IQ.

## User interface

### Websocket connectivity

- Experiencing network disruptions, reloading the page, or closing the browser window during active operations can cause incomplete or inconsistent data because background MCP server processes might not terminate immediately. To safely stop an operation, click **Cancel**. If a process is interrupted, you can use the chat feature to correct or revert any partial changes.

### Conversation history

- The user interface does not include a list of past conversations. You cannot browse or reopen earlier conversations.
- Starting a new conversation permanently clears the current conversation. Closing the interface, refreshing the page, or logging out and back in does not clear it. You cannot record or replay conversations in the chat window. To keep conversations when the DX IQ pod restarts, configure a persistent database. For more information, refer to [Preparing the database](./installation/prepare-database.md).
- Exporting and reviewing previous conversations are not supported in the user interface. If a persistent database is configured, you can query the database to debug past sessions.
- Enabling [cross-session memory](./installation/enable-rag.md) lets DX IQ retrieve relevant context from the same user's past conversations and inject it into a new session, but it does not restore the previous transcript in the user interface.

### Localization

- The UI displays text in English only. Non-English locales display the UI text in English.

### Input and output

- The interface supports text input only. Rich text, file attachments, images, and documents are not supported.
- Voice input and text-to-speech are not supported.

### Accessibility

To enable full accessibility within the DX IQ interface, turn on keyboard navigation settings in your browser.

**Firefox**

![Firefox keyboard navigation settings](../../assets/HCL_Search_Browser_Firefox_Settings.png)

**Safari**

![Safari keyboard navigation settings](../../assets/HCL_Search_Browser_Safari_Settings.png){ width="600" }

## Backend services

### Service scope

- Traditional, non-containerized deployments, including hybrid configurations where DX Core is deployed on-premises, are not supported.
- The MCP server in its standalone configuration is the only DX IQ component supported outside a Kubernetes environment. All other DX IQ components must be deployed in Kubernetes.
- The DX IQ backend server is designed specifically for WebSocket-based AI integration and session management.
- The service manages only the session state, conversation messages, and orchestration between the client, LLMs, and Model Context Protocol (MCP) servers.
- The service does not replace or alter existing DX Core functionality.

### AI model

- Knowledge of HCL DX architecture, APIs, and configurations is restricted to documentation available prior to the model's training data cutoff date and excludes subsequent updates, features, or best practices. For more information about the latest releases and features, refer to the official [HCL DX](https://help.hcl-software.com/digital-experience/9.5/latest/){target="_blank"} and [HCL DX Compose](https://help.hcl-software.com/digital-experience/dx-compose/latest/){target="_blank"} documentation.
- DX IQ has been extensively tested and validated with Claude Sonnet 4.6 and Sonnet 5.5 for general purpose tasks, and Claude Haiku 4.5 for summarization. Although alternative LLMs may work, compatibility is not guaranteed. Because of the rapidly evolving nature of AI model releases, newer models may introduce parameter changes or tool calling behavior incompatibilities. For configuration details and compatibility warnings, refer to [Deploying LiteLLM in-cluster](./installation/deploy-litellm.md#deploying-litellm-in-cluster).
- OpenAI reasoning model variants (for example, GPT-5.x decimal-versioned models such as `gpt-5.4`, `gpt-5.5`, or `gpt-5.6-sol`) are not supported. These models automatically inject a `reasoning_effort` parameter that conflicts with DX IQ's function tools and results in the following error: `Function tools with reasoning_effort are not supported`.

### Database

- Multi-pod and production deployments do not support in-memory SQLite due to session state inconsistency across instances. For multi-pod environments, use PostgreSQL to ensure consistent session state and conversation history across all service instances.
- Database names are fixed to `iqdb` for internal and Runtime Controller (RTC)-managed databases. External databases allow custom database names.
- If any of the following environment variables no longer match the configuration saved in the `rag_embedding_metadata` table after initial startup, DX IQ enters graceful degradation mode and silently disables cross-session memory while continuing to serve requests.

    - `EMBEDDING_DIMENSIONS`
    - `USE_MULTILINGUAL_EMBEDDINGS`
    - `RAG_CHUNK_SIZE`
    - `RAG_CHUNK_OVERLAP`
    - `RAG_CHUNK_SEPARATORS`

    To apply configuration changes, re-create the RAG tables. For instructions, refer to [Changing RAG and embedding configuration](./installation/enable-rag.md#changing-rag-and-embedding-configuration). For more information on these variables, refer to [Environment variables - Cross-session memory](./installation/environment-variables.md#cross-session-memory).

## MCP Server

### Deployment

- The MCP Server must be deployed within the same Helm chart as the Integrator to establish automatic network connectivity.
- Custom MCP Server lists are not supported. The Integrator connects only to the MCP Server deployed by the same Helm release. The chart derives the address from the release name and the `configuration.mcpServer.httpsEnabled` setting (`<http or https>://<IQ_RELEASE_NAME>-mcp-server:3000`). Setting `MCP_SERVER_LIST` in `environment.pod.integrator` has no effect because the chart-provided value takes precedence, so you cannot connect the Integrator to additional or external MCP Servers. If your values file contains this entry, remove it. In this topic, `<IQ_RELEASE_NAME>` is the DX IQ Helm release name (for example, `dx-iq`).
- WCM and DAM tools are unavailable to the MCP Server unless they are explicitly enabled through the `enableWcm` and `enableDam` Helm configuration values. At least one of these tool domains must remain enabled for the readiness probe to report the MCP Server as healthy.
- The `standaloneMode` parameter disables HCL DX user authentication integration, causing the MCP Server to function in isolation.

### Scope and enablement

- Available tool domains depend on feature flags (`ENABLE_DAM`, `ENABLE_WCM`, `STANDALONE_MODE`). Disabled domains are not exposed through the MCP Server.
- Authentication tool behavior in standalone mode differs from integrated deployment behavior.

### Response and output

- Token-Oriented Object Notation (TOON) encoding applies strictly to JSON text tool payloads. Non-JSON text and non-text content are not transformed.
- TOON encoder loading failures cause responses to automatically fall back to standard JSON text format.
- Response-detail modes (`summary` and `full`) apply strictly to Digital Asset Management (DAM) and Web Content Manager (WCM) tools. Other tools do not expose mode selection.

### Request and session behavior

- Stateless request processing prevents the use of session persistence or sticky-session configurations.
- Sequential requests in multi-replica environments route to any available pod rather than maintaining a connection to a specific instance.

### Payload and transport

- The server rejects JSON-RPC requests that exceed the configured body-parser limit.
- The `BODY_PARSER_JSON_LIMIT` Helm chart configuration value controls payload capacity limits.

### Context propagation

- Cookie and virtual portal contexts propagate from provided request parameters.
- Missing or invalid context values cause downstream requests to use default behavior.

### Monitoring and readiness

- Liveness checks only confirm process availability, not full backend dependency health.
