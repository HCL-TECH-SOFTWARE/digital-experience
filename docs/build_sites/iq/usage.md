# Using DX IQ

This section provides a comprehensive guide on how to interact with HCL Digital Experience (DX) IQ, manage active conversation sessions, and handle system alerts within DX.

<div style="position: relative; padding-bottom: calc(56.25% + 41px); height: 0px; width: 100%;"><iframe src="https://demo.arcade.software/OjItTk62Vf8dY9OJTUK2?embed&embed_mobile=tab&embed_desktop=inline&show_copy_link=true" title="Use HCL DX IQ in HCL DX to create pages, update content, and manage assets with natural language" frameborder="0" loading="lazy" webkitallowfullscreen mozallowfullscreen allowfullscreen allow="clipboard-write; autoplay" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; color-scheme: light;" ></iframe></div>

## Features

DX IQ is an assistant purpose-built for HCL DX that understands DX-specific concepts, APIs, and workflows, and can both answer questions and perform actions directly on your DX system.

The available actions depend on the MCP tools deployed in your environment and the access level of the logged-in user:

- The standard DX IQ deployment includes a [default set of tools](#performing-actions). For more information, refer to [DX IQ limitations - Scope and enablement](limitations.md#scope-and-enablement).
- Certain actions are only available for specific roles. For example, creating or updating items may be restricted to users with the Editor role, while listing items can typically be performed with the User role. For details on roles and permissions, refer to [Security roles](../../deployment/manage/security/people/authorization/controlling_access/resources_roles/sec_roles.md).

### Asking questions

You can ask DX IQ about any HCL DX topic to get concise answers and guidance. The assistant answers questions about content authoring, workflows, approvals, Digital Asset Management (DAM), site structure, pages, and navigation. It also provides guidance on components, presentation templates, personalization, targeting, syndication, delivery, configuration, and troubleshooting.

### Performing actions

DX IQ can also perform actions directly on your DX system. When you give a direct instruction (for example, "Create a site area called News in the Web Content library"), DX IQ carries out the action using integrated MCP tools and reports the result.

Supported actions include:

| Category | Actions |
|----------|---------|
| **Libraries** | List all libraries |
| **Site areas** | List, create, and delete site areas |
| **Content** | List, create, update, and delete content items |
| **Content templates** | List, create, and delete content templates |
| **Presentation templates** | Create and delete presentation templates |
| **Pages** | List parent pages, create and delete pages |
| **Projects** | Create, delete, and publish projects, and add or remove project items |
| **Search** | Search content, collections, and assets |
| **DAM** | List, search, create, and view collections; list, search, view, and update assets, including keywords; view asset references; and list favorites |

## Interface components

Regardless of the active display mode, the interface contains the following core components as mapped in this overview:

![DX IQ Interface Overview Callouts](../../assets/HCL_IQ_Introduction_Interface_Callouts.png "Introduction of DX IQ interface with callouts"){: style="width: 500px; display: block; margin: 0 auto;"}

1. **AI disclaimer** icon: Displays a tooltip with information about the assistant, including data privacy reminders and a warning to review AI-generated content before use when hovered.
2. **Start a new conversation** button: Restarts the session and permanently clears the current chat context.
3. **Full view**, **Panel view**, or **Compact view** button: Toggles between the standard view and the full view expanded workspace.
4. **Close** button: Closes the assistant interface.
5. **Quick-chat** prompts: Displays selectable prompt suggestions for common tasks to quickly initiate a conversation.
6. **Status indicators**: Displays the processing state directly above the text input area. For more information about error indicators, refer to [Troubleshooting DX IQ](./troubleshooting.md).
7. **Text input** field: The area to enter questions.
8. **Send message** or **Stop request** button: Sends the question to the assistant, or cancels the active request while a response is generating.

## Sending requests

To submit a request, select one of the **Quick-chat** prompts to send a pre-configured prompt automatically, or enter a custom prompt in the text input field at the bottom of the interface and select the **Send message** button.

Your message appears in the chat timeline immediately while a "Thinking..." indicator shows that DX IQ is actively generating your response. Once DX IQ finishes generating, the indicator clears, and the finalized response populates the chat timeline using formatted rich text, lists, code snippets, or documentation links.

## Managing conversations

**Contextual memory**

DX IQ retains conversational context across an active session. You can ask consecutive follow-up questions without restating baseline definitions or background details, such as asking "What are its main features?" immediately after a prompt about HCL DX.

Your conversation is kept when you close the interface, refresh the page, or log out and log back in. It is cleared only when you start a new conversation.

**Resetting a session**

To clear the active timeline and reset the memory context, select the **Start a new conversation** button in the header bar, and then select **Proceed**.

!!! warning
    This action clears the current conversation from the chat window. Because DX IQ does not include a list of past conversations, you cannot reopen it.

If DX IQ is open in multiple windows or tabs, a warning message may briefly display in the secondary instances before resolving automatically.

![DX IQ Concurrent Session Warning](../../assets/HCL_IQ_Concurrent_Session_Warning.png "Concurrent session warning message"){: style="width: 400px; display: block; margin: 0 auto;"}

**Stopping a request**

To cancel an active response, select the **Stop request** button inside the text input area. The assistant stops generating content, displaying "Stopping the response. Please wait..." followed by "The response was stopped." Your original prompt remains in the text input field so you can quickly modify and resubmit it.

## Workspace layouts and alerts

**Expanding the view**

To improve readability for dense text or large code blocks, select the **Full view** button in the header to expand the chat workspace. To return to your previously selected layout, select the **Panel view** or **Compact view** button in the header.

**Notification badges**

If DX IQ finishes generating a response or receives a system update while the chat interface is closed, a notification badge displays on either the toolbar button or the floating icon, depending on your current view. Opening the interface automatically clears the badge and scrolls to the new item.

![Notification badge on the toolbar button in panel view](../../assets/HCL_IQ_Panel_View.png "Notification badge on the toolbar button"){ height="100" } &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ![Notification badge on the floating icon in compact view](../../assets/HCL_IQ_Compact_View.png "Notification badge on the floating icon"){ height="100" }
{: style="text-align: center; margin: 24px 0;" }
