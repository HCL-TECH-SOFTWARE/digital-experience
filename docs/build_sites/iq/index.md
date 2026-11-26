# DX IQ

HCL Digital Experience (DX) IQ is an AI-powered assistant integrated into DX that handles content creation and management through real-time, context-aware automation. Built on the Model Context Protocol (MCP), DX IQ offers a conversational interface directly within the DX environment where you can ask questions or have the assistant perform actions for you, such as creating templates, updating content, and searching for assets.

<div style="position: relative; padding-bottom: calc(56.25% + 41px); height: 0px; width: 100%;"><iframe src="https://demo.arcade.software/OjItTk62Vf8dY9OJTUK2?embed&embed_mobile=tab&embed_desktop=inline&show_copy_link=true" title="Use HCL DX IQ in HCL DX to create pages, update content, and manage assets with natural language" frameborder="0" loading="lazy" webkitallowfullscreen mozallowfullscreen allowfullscreen allow="clipboard-write; autoplay" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; color-scheme: light;" ></iframe></div>

The DX IQ assistant is accessible through a chat interface integrated into HCL DX. Depending on the page context, the interface displays in either a panel view or a compact view, and both options can expand to a full-screen view. Responses are delivered over WebSocket connections once the AI model finishes processing the request. The assistant maintains conversational context within an active session. The user interface menus and labels are available only in English. However, the assistant can process prompts and generate responses in multiple languages, supporting both left-to-right (LTR) and right-to-left (RTL) text layouts.

To streamline your workflow, DX IQ performs actions directly within your DX system. You can instruct the assistant to build and organize your workspace, including creating, updating, or deleting content items, site areas, pages, and templates. The assistant also handles project management tasks by adding assets and publishing changes, and can run comprehensive searches across your libraries and collections.

!!! note
    DX IQ is a separate assistant from the Doc IQ chatbot. For more information, refer to [Differences between DX IQ and Doc IQ](../../get_started/product_overview/doc_iq_chatbot.md#differences-between-dx-iq-and-doc-iq).

## Prerequisites

Ensure your environment meets the following requirements:

1. HCL DX CF236 or higher is installed and running in a container-based deployment.
2. DX IQ is installed and configured in your DX environment. For detailed instructions on the installation process, refer to [Installing DX IQ](installation/index.md).
3. Network connectivity is open for WebSocket communication between the browser and the DX IQ backend service.
4. Virtual Resource permission to access DX IQ. Users must be granted access to the `wps.DX_IQ_INTEGRATOR_API` Virtual Resource.

    ![Resource Permissions - DX IQ Virtual Resource](../../assets/HCL_IQ_Virtual_Resource.png "Virtual Resource Permissions - DX IQ Integration API")

    For more information, refer to [Setting resource permissions](../../deployment/manage/security/people/authorization/controlling_access/sec_rpp.md).

## Architecture

DX IQ is deployed as a set of services inside a Kubernetes cluster alongside your existing HCL DX environment.

![DX IQ Architecture](../../assets/IQ-architecture-236.png "DX IQ Architecture Overview")

| Component | Description |
| :-------- | :---------- |
| Frontend | The browser-based chat interface that connects to the Integrator over a persistent WebSocket connection using JSON-RPC. |
| DX IQ Integrator | The central backend service that manages WebSocket sessions with the DX IQ UI, coordinates communication with the LLM through the LiteLLM Gateway Proxy, orchestrates tool execution through the DX MCP Server, and persists session data in PostgreSQL. |
| DX | The HCL DX services (DX Core or DX Compose) that the MCP Server calls to perform content and site management operations. |
| MCP Server | The service that exposes DX capabilities as tools the LLM can invoke. It communicates with DX services on behalf of the Integrator using the user's session cookies and virtual portal context. |
| PostgreSQL Database | The database that stores session data. If you use the KMS-based key flow, it also stores the deployment key and access token for LiteLLM authentication. |
| LiteLLM Gateway / Proxy | The single entry point for all AI calls (chat completions and embeddings) that abstracts the underlying LLM provider and handles routing, authentication, and model aliasing. |
| LLM Providers | The external AI model providers (for example, OpenAI) reached exclusively through the LiteLLM Gateway Proxy. |

## Communication flow

DX IQ processes user requests and coordinates actions across deployment components using a synchronized communication loop.

```mermaid
sequenceDiagram
    participant Browser as Browser
    participant Integrator as DX IQ Integrator
    participant MCP as DX MCP Server
    participant DX as DX Core or DX Compose
    participant LiteLLM as LiteLLM
    participant LLM as LLM Provider

    Note over Integrator: 1. DX IQ retrieves tools and starts watchdog
    Integrator->>MCP: Retrieves available tools list
    MCP-->>Integrator: Tools and metadata
    Integrator->>Integrator: Start watchdog process

    Note over Browser,Integrator: 2. User opens interface
    Browser->>Integrator: WebSocket connection
    Integrator->>DX: Validate user cookies and permissions
    DX-->>Integrator: Authorization confirmed
    Integrator->>Browser: Session opened

    Note over Browser,Integrator: 3. User submits message
    Browser->>Integrator: DX inquiry or action request

    Note over Integrator,LLM: 4. DX IQ routes request to LLM with context
    Integrator->>LiteLLM: Message, system prompt, and tools list
    LiteLLM->>LLM: Chat completion request
    LLM-->>LiteLLM: Response (direct or tool request)

    alt LLM needs tool execution
        Note over Integrator, MCP: 5. DX IQ executes tools
        LiteLLM-->>Integrator: Tool call required
        Integrator->>MCP: Execute tool (with user context)
        MCP->>DX: API calls with user cookies
        DX-->>MCP: Results
        MCP-->>Integrator: Tool results
        Integrator->>LiteLLM: Tool results (no sensitive data)
        LiteLLM->>LLM: Tool results for context
        LLM-->>LiteLLM: Final response
    else Direct response
        Note over LLM: Use training data
    end

    Note over Integrator,Browser: 6. DX IQ sends response to user
    LiteLLM-->>Integrator: Final response
    Integrator->>Browser: Response delivered through WebSocket
    Browser-->>Browser: Display in chat interface
```

1. **DX IQ retrieves tools and starts watchdog:** The Integrator retrieves the list of available tools from the MCP Server and starts a watchdog process to check for tool updates based on your configuration.

2. **User opens interface:** When you open the user interface, your browser starts a WebSocket connection to the Integrator. The Integrator validates your cookies and verifies your authorization to access the `wps.DX_IQ_INTEGRATOR_API` virtual resource against DX Core or DX Compose. After validation, the Integrator opens a session scoped to your user and virtual portal context.

3. **User submits message:** You submit a DX-related inquiry to ask a question or trigger a task. Your browser sends this message to the Integrator over the active WebSocket connection.

4. **DX IQ routes request to LLM with context:** The Integrator routes your message to the LLM through the LiteLLM Gateway Proxy along with the system prompt that defines DX IQ behavior, the conversation summary, recent messages for context, and the list of available MCP tools. The LLM then selects one of the following actions:

    - Respond directly using its training data without running tools.
    - Request one or more MCP tool executions to collect data or complete the task.

5. **DX IQ executes tools:** If the LLM requires a tool, the Integrator calls the MCP Server on your behalf and passes your cookies and virtual portal context. The MCP Server runs the corresponding API calls against DX and returns the results. This loop can repeat up to the configured iteration limit. The Integrator removes sensitive data, such as cookies, before sending the results back to the LLM.

6. **DX IQ sends response to user:** The LLM generates the final response, and the Integrator sends it to the user interface over the WebSocket connection.

## Overview

Refer to the following pages for comprehensive information about DX IQ:

- **[Installing DX IQ](installation/index.md)**  
This section describes the steps to install and configure the DX IQ backend services (DX IQ Integrator and MCP Server) in your DX environment.
- **[Enabling DX IQ](enable.md)**  
This section provides detailed instructions for enabling and disabling DX IQ in your DX environment.
- **[Accessing DX IQ](./access.md)**  
This section explains the different methods available to access the DX IQ interface within DX.
- **[Using DX IQ](./usage.md)**  
This section provides a step-by-step guide for interacting with DX IQ, managing conversations, and leveraging its features effectively.
- **[Updating DX IQ](./updating.md)**  
This section explains how to update the DX IQ Helm chart independently from the DX Helm chart while maintaining the supported version difference of up to two releases.
- **[DX IQ limitations](./limitations.md)**  
This section highlights current limitations and known issues.
- **[Troubleshooting DX IQ](./troubleshooting.md)**  
This section provides guidance for resolving common connectivity or functionality problems.
