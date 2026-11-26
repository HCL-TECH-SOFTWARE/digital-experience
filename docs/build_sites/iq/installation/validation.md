# Validating the deployment

This section provides instructions for verifying that your deployment is healthy and operational at any stage of the installation process. Use these steps to confirm that HCL Digital Experience (DX) IQ services are running, pods are healthy, and communication is established with external systems, including DX Core, DX Compose, and the LiteLLM Proxy. This validation applies to all DX IQ installations, regardless of your database configuration.

## Verifying pod health

Check that all DX IQ pods are running:

```bash
kubectl get pods -n <YOUR_NAMESPACE> | grep <IQ_RELEASE_NAME>
```

`<IQ_RELEASE_NAME>`: The DX IQ Helm release name (for example, `dx-iq`).

Expected output:

```text
NAME                                    READY   STATUS    RESTARTS   AGE
<IQ_RELEASE_NAME>-integrator-xxxxxxxxxx-xxxxx       1/1     Running   0          5m
<IQ_RELEASE_NAME>-mcp-server-xxxxxxxxxx-xxxxx       1/1     Running   0          5m
```

If the pods are not running, check the pod description:

```bash
kubectl describe pod -n <YOUR_NAMESPACE> -l app=<IQ_RELEASE_NAME>-integrator
```

## Checking pod logs

Examine the logs to verify successful initialization and check for configuration errors:

```bash
# Integrator logs
kubectl logs -n <YOUR_NAMESPACE> deployment/<IQ_RELEASE_NAME>-integrator --tail=50

# MCP Server logs
kubectl logs -n <YOUR_NAMESPACE> deployment/<IQ_RELEASE_NAME>-mcp-server --tail=50
```

`<IQ_RELEASE_NAME>`: The DX IQ Helm release name (for example, `dx-iq`).

## Verifying database connectivity

Verify that the DX IQ service can connect to its database:

```bash
kubectl logs -n <YOUR_NAMESPACE> deployment/<IQ_RELEASE_NAME>-integrator | grep -i "database"
```

`<IQ_RELEASE_NAME>`: The DX IQ Helm release name (for example, `dx-iq`).

Expected output (persistent PostgreSQL database):

```text
Database mode is ENABLED. Using PostgreSQL database.
Database connection initialized.
Database initialized successfully.
```

Expected output (SQLite fallback):

```text
Using database: In-memory SQLite
```

If the initial command returns errors such as `Connection refused` or `Password authentication failed`, the DX IQ Integrator cannot reach the database. For steps on troubleshooting database connection issues, refer to [Troubleshooting - Connection failures](../troubleshooting.md#connection-failures).

## Testing WebSocket connectivity

Verify that the client can establish a WebSocket connection to the DX IQ backend:

1. Retrieve the DX IQ service endpoint:

    ```bash
    kubectl get service -n <YOUR_NAMESPACE> | grep <IQ_RELEASE_NAME>
    ```

    `<IQ_RELEASE_NAME>`: The DX IQ Helm release name (for example, `dx-iq`).

2. Open your DX environment in a browser and navigate to a page with the DX IQ chatbot integration. The chatbot should be visible and interactive. For detailed instructions on accessing your DX environment and configuring DX IQ UI components, refer to [Accessing the DX environment](../access.md).

## Verifying MCP Server integration

Check the Model Context Protocol (MCP) Server logs to confirm tool registration status:

```bash
kubectl logs -n <YOUR_NAMESPACE> deployment/<IQ_RELEASE_NAME>-mcp-server | grep -i "Registering\|disabled"
```

`<IQ_RELEASE_NAME>`: The DX IQ Helm release name (for example, `dx-iq`).

Expected output (tools enabled):

```text
Registering WCM tools
Registering DAM tools
API endpoints available at https://localhost:...
```

Expected output (tools disabled):

```text
WCM tools are disabled
DAM tools are disabled
```

If tools are unexpectedly disabled, verify that `configuration.mcpServer.enableWcm` and `configuration.mcpServer.enableDam` are set to `true` in your Helm values.

## Testing end-to-end functionality

1. Open the HCL DX IQ user interface in your DX environment.
2. Submit a test query (for example, "What is HCL Digital Experience?").
3. Verify the following:

    1. The WebSocket connection is established:

        1. In your browser developer tools, open the **Network** tab.
        2. Select **Socket** (Chrome), **WS** (Firefox), or **WebSockets** (Safari).
        3. Confirm the `ws` connection is established and `session.status` is `"open"`.

            ![HCL Doc IQ WebSocket connection established](../../../assets/hcl_doc_iq_websocket_connection_established.png)

    2. The query is processed:

        1. In the same `ws` connection, open the **Messages** tab.
        2. Verify that an outbound JSON-RPC message with `method: "send_message"` is sent for your query.

            ![HCL Doc IQ send_message request in Network WebSocket messages](../../../assets/hcl_doc_iq_send_message_request_network.png)

    3. A response is returned from the AI model:

        In the same **Messages** tab, verify an inbound JSON-RPC response is returned for your `send_message` request and includes the AI-generated answer payload.

        ![HCL Doc IQ send_message response in Network WebSocket messages](../../../assets/hcl_doc_iq_send_message_response_network.png)

    4. The conversation state is preserved:

        1. Refresh the page and confirm the prior conversation remains available.
        2. Log out and log back in, then verify that the same conversation state is restored.

???+ info "Security note: userId fields in screenshots"
    If you notice a `userId` field displayed in the validation screenshots or in your interface, this is a randomly generated testing userId used only for demonstration purposes. In production environments, **do not share your userId with others**, as it may contain sensitive authentication or identification information.

## Next step

After deploying DX IQ services and validating your deployment, [enable and configure](../enable.md) the DX IQ assistant.

???+ info "Related information"
    - [Accessing DX IQ](../access.md)
    - [Enabling DX IQ](../enable.md)
    - [Troubleshooting - Backend services](../troubleshooting.md#backend-services)
