# Creating and deploying a Core Editor plugin

You can add your own toolbar buttons and editor features to Core Editor by creating a plugin. A plugin is one JavaScript file. You deploy it by copying the file into the plugin directory of the Plugin Manifest Server. You do not build or register the plugin. On-premises, you do not restart the server. On containers, the Core pods restart when you apply the Helm values.

!!! important
    Plugin code runs in the browser of every author, with the privileges of the page that contains the editor. Allow only administrators to write to the plugin directory. For more information, refer to [Security considerations](#security-considerations).

## Before you begin

- The Plugin Manifest Server must be available. For more information, refer to [Understanding the Plugin Manifest Server](../plugin_manifest_server.md).
- You need a way to place files in the plugin directory of every Core pod or node that serves the editor. On containers, this is a ConfigMap and the Helm values of your deployment, or `kubectl` access for tests. On-premises, this is access to the file system of each node. By default, the plugin directory is `/opt/HCL/core-editor-plugins`.
- Test a plugin on a test system before you deploy it to a production system.

## How plugins work

1. A plugin is a JavaScript file in the plugin directory.
2. When an editor opens, the browser requests the manifest of the Plugin Manifest Server. The manifest lists every plugin file in the plugin directory.
3. The browser loads each file with a `script` element. The file registers a factory function with the name `window.RtePlugins['<file name without .js>']`.
4. The editor calls the factory function and adds the toolbar buttons and extensions that it returns to the editor.

## Rules for plugin files

- The file name can contain only letters, digits, dots, hyphens, and underscores. It must end in `.js`.
- A file whose name matches `core-editor-config-<context>.js`, where `<context>` has only lowercase letters, digits, and hyphens, is a configuration file and is never loaded as a plugin. Any other `.js` name is a plugin.
- Store the file directly in the plugin directory. Subdirectories are ignored.
- The name of the factory function is the file name without `.js`. For example, the file `acme-insert-date.js` registers `window.RtePlugins['acme-insert-date']`.
- Use a unique prefix of your own for the file name, the factory function, the plugin name, and the names of TipTap extensions. Nothing stops two plugins from using the same name. If two plugins have the same plugin name, the editor writes a warning to the browser console and keeps both plugins. The editor can then behave unpredictably.
- Do not use the names of the plugins that are included with Core Editor, for example `wcm-image`, `wcm-link`, `word-count`, or `code-view`. For the names, refer to [Plugins included with Core Editor](index.md). Do not use the names of the editor's own features, for example `image`, `link`, or `table`.
- The plugins `font-color` and `background-color` replace the built-in color pickers. No other plugin name replaces a built-in control.
- Do not use the file name `core-rte-plugins.js` or the names of configuration files. `core-rte-plugins.js` is ignored, and a configuration file is never loaded as a plugin.
- Every `.js` file in the plugin directory is treated as a plugin. Do not store other scripts in the directory.
- To replace a plugin that is included with Core Editor, exclude it in the configuration file and add your own plugin with a different name. For example, set `plugins.exclude` to `['wcm-image']`. For more information, refer to [Configuring Core Editor for authoring applications](../configuring_applications.md).

## Creating a plugin

### The factory function

A plugin file registers a factory function. The editor calls the function when it loads the plugin:

```javascript
window.RtePlugins['acme-my-plugin'] = function (tiptap) {
  return { name: 'acme-my-plugin', plugins: [ /* descriptors */ ] };
};
```

The function can return one of the following values:

- An object with the form `{ name, plugins: [...] }`. This is the recommended form.
- A single descriptor that has an `action` or an `extension`.

If the function returns nothing, the console shows `returned nothing`. Any other unsupported value shows `unrecognized shape`. In both cases the file is skipped. If the factory function throws an error, only that file is skipped.

The editor passes a second argument to the factory function, an object with the form `{ locale, messages, settings }`. For more information, refer to [Translations and settings](#translations-and-settings).

### Descriptor

Each entry in the `plugins` list is a descriptor. A descriptor can contain the following fields:

| Field | Description |
|-------|-------------|
| `name` | The name of the plugin. Use a unique name. The `include` and `exclude` lists of a configuration file match this name. A plugin without a name cannot be excluded. |
| `action.group` | The toolbar group that the button is added to, after the built-in buttons of that group. The value must be `HISTORY`, `STYLES`, `TEXT_FORMATTING`, `ADVANCED_TEXT_FORMATTING`, `PARAGRAPH`, `STRUCTURE`, `INSERT`, `TOOLS`, `UTILITIES`, or `OTHER`. If you omit the value or use a different one, `OTHER` is used. |
| `action.toolbarIconLabel` | Required. The accessible label of the button. It must not be empty. |
| `action.toolbarIconSrc` | The icon of the button, as an SVG data URI. The toolbar shows it as an image, so it cannot change the color of the icon. Choose a color that is readable on a light background. If you omit the icon, the toolbar shows an error icon. |
| `action.onToolbarActionClick` | Required. A function that runs when the button is selected. It receives an object with the form `{ editor, event }`. `event` is optional. |
| `action.isDisabled` | Optional. A function that receives the editor and returns `true` when the button is disabled. |
| `extension` | Optional. A TipTap extension. For more information, refer to [TipTap extensions](#tiptap-extensions). |

Buttons appear in the order of the plugin file names, and then in the order within each file. Two buttons with the same label both appear.

!!! note
    The `action.isActive` field is ignored by Core Editor. Do not use it to show a pressed state for a button.

### What your code can use

- `window.DxActiveEditorId` contains the ID of the editor in which the button was selected. The editor sets it immediately before it runs your click handler. If a page contains several rich text fields, use it to act on the correct field.
- The `editor` object that is passed to `onToolbarActionClick`.
- Functions of the page, for example `insertHtmlAtCursor(editorId, html)`, which the WCM authoring portlet and Site Manager provide but Content Composer does not. A page might not provide a function. Always check with `typeof` that the function exists before you call it. If the function does not exist, the button does nothing.
- `locale`, the language of the editor, from the second argument of the factory function.

### TipTap extensions

The editor does not pass a TipTap runtime to the factory function. A plugin that adds a TipTap extension must contain its own TipTap runtime and use it as the default value of the function parameter, for example `function (tiptap = ownRuntime) { ... }`. Use the same `@tiptap/core` version as the plugins that are included with Core Editor, which is 3.31.3 in CF240. Do not use `instanceof` with ProseMirror classes. A plugin that only adds a toolbar button does not need this.

### Translations and settings

The editor passes `{ locale, messages, settings }` as the second argument of the factory function:

- `locale` is the language of the editor.
- `messages` contains the texts of the translation file that matches the language, if the file exists.
- `settings` contains the settings of your plugin file from `plugins.settings.<file name>` in the configuration file, as a frozen object. Its keys are plugin names, so a plugin reads `settings['<plugin name>']`.

To provide settings to a plugin that you create, add them to `plugins.settings` in the configuration file of the application. The first key is the file name of the plugin without `.js`, and the second key is the plugin `name` of its descriptor:

```javascript
window.DxCoreEditorConfig = {
  plugins: {
    settings: {
      "acme-my-plugin": {
        "acme-my-plugin": {
          enabled: true,
          label: "Review"
        }
      }
    }
  }
};
```

The format and the limits of the settings are the same as for the plugins that are included with Core Editor. For more information, refer to [Plugin settings](index.md#plugin-settings).

To translate the texts of a plugin, add a translation file with the name `<plugin>.nls.<locale>.json` next to the plugin file, for example `acme-insert-date.nls.de.json`. The `<plugin>` part must be the file name of the plugin without `.js`. The `<locale>` part is a language tag with hyphens, such as `de` or `pt-br`. The manifest lists the available languages, and the browser loads at most one translation file for each plugin. The file must be a flat JSON object of text values, and other values are ignored. If the exact locale is not available, the language without the region is used, for example `de` for `de-AT`. If a translation file is not valid or not available, the editor logs the problem and the plugin uses its own texts. Translation files that you add for `core-rte-plugins.js` are ignored. Core Editor provides its own.

### Sample plugin

The following plugin adds a button to the **Insert** group. Each time the button is selected, it inserts one paragraph of placeholder text. Save the file as `acme-lorem-ipsum.js`. The factory function name must match the file name without `.js`.

```javascript
// Sample Core Editor plugin: a "Lorem ipsum" button in the INSERT group.
// Each click inserts one paragraph of placeholder text. The file name (without .js) is the factory name.
(function () {
  window.RtePlugins = window.RtePlugins || {};
  window.RtePlugins['acme-lorem-ipsum'] = function () {
    var TEXT =
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ' +
      'ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.';
    // The icon is lettering ("Lorem" over "ipsum"), so the button is easy to find in the toolbar.
    var ICON =
      'data:image/svg+xml,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="#161616" ' +
          'font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="11.5">' +
          '<text x="2" y="14" textLength="28" lengthAdjust="spacingAndGlyphs">Lorem</text>' +
          '<text x="2" y="27" textLength="28" lengthAdjust="spacingAndGlyphs">ipsum</text></svg>'
      );

    return {
      name: 'acme-lorem-ipsum',
      plugins: [
        {
          name: 'acme-lorem-ipsum',
          action: {
            group: 'INSERT',
            toolbarIconLabel: 'Insert placeholder text',
            toolbarIconSrc: ICON,
            isDisabled: function (editor) { return !editor.isEditable; },
            onToolbarActionClick: function (context) {
              context.editor.chain().focus().insertContent('<p>' + TEXT + '</p>').run();
            }
          }
        }
      ]
    };
  };
})();
```

## Deploying the plugin

You deploy a plugin by placing the file in the plugin directory of every Core pod or node. The Plugin Manifest Server has no endpoint to upload files. The same procedure applies to configuration files.

=== "Containers"
    Provide the file with a ConfigMap. The Helm chart mounts each file that you list into the plugin directory of every Core pod, and the files are available again when a pod is re-created.

    1. Create a ConfigMap in the namespace of your HCL DX deployment. The key of each entry is the file name of the plugin.

        ```bash
        kubectl create configmap dx-rte-plugins --from-file=./acme-lorem-ipsum.js -n <namespace>
        ```

    2. Add the ConfigMap to your Helm values. List each file in `items`.

        ```yaml
        configuration:
          core:
            customConfigMaps:
              rte-plugins:
                configMapName: dx-rte-plugins
                mountPath: /opt/HCL/core-editor-plugins
                items:
                  - key: acme-lorem-ipsum.js
        ```

    3. Run a `helm upgrade` to apply the changes. For instructions on applying Helm value changes, refer to [Upgrading Helm Deployment](../../../../../deployment/install/container/helm_deployment/update_helm_deployment.md). The Core pods restart and mount the file.

    The following table describes the values of each entry under `customConfigMaps`:

    | Value | Description |
    |-------|-------------|
    | `rte-plugins` | A name that you choose for the entry. Use lowercase letters, digits, and hyphens. The name must start and end with a letter or digit. |
    | `configMapName` | Required. The name of the ConfigMap in the namespace of the release. |
    | `mountPath` | Required. The plugin directory, `/opt/HCL/core-editor-plugins` by default, or the value of `core.editor.plugins.root`. |
    | `items` | The files to mount. Each item has a `key`, which is the key in the ConfigMap, and an optional `path`, which is the file name in the plugin directory. If you omit `path`, the file name is the key. |
        | `optional` | Optional. The default is `true`. If the ConfigMap does not exist, the pod starts. Restart the pod after you create the ConfigMap. |

    - Each item in `items` is mounted as a single file with `subPath`, and the other files in the plugin directory are kept. If you omit `items`, the whole ConfigMap is mounted as the directory and replaces its contents. Do not omit `items` for the plugin directory.
    - A ConfigMap is limited to 1 MiB in total.
    - A ConfigMap can also contain configuration files, for example `core-editor-config-authoring.js`. List each one in `items`.
    - The Helm value is available with the HCL DX Helm chart for CF240 and later.

    For a quick test, you can copy a file into a pod instead. A file that you copy this way is not kept when the pod is re-created. Copy the file to a temporary name that starts with a dot, and then rename it. The server serves only names that end in `.js`, so a file with the temporary name `.<file>.js.tmp` is never served. Do not use a temporary name that ends in `.js`. Run the commands from a system that has `kubectl` access to the cluster:

    1. Set the variables. Use `kubectl get pods -n <namespace>` to find the name of the Core pod.

        ```bash
        NS=<namespace>
        POD=<core-pod-name>
        CONTAINER=core
        DIR=/opt/HCL/core-editor-plugins
        ```

    2. Copy the file to the pod under a temporary name:

        ```bash
        kubectl cp ./acme-lorem-ipsum.js "$NS/$POD:$DIR/.acme-lorem-ipsum.js.tmp" -c "$CONTAINER"
        ```

    3. Rename the file so that the editor can load it:

        ```bash
        kubectl exec "$POD" -n "$NS" -c "$CONTAINER" -- mv "$DIR/.acme-lorem-ipsum.js.tmp" "$DIR/acme-lorem-ipsum.js"
        ```

    4. Repeat steps 1 to 3 for every Core pod that serves the editor.

=== "On-Premises"
    Copy the file to the plugin directory on every node that serves the editor. Copy it to a temporary name that starts with a dot, and then rename it. The server serves only names that end in `.js`, so a file with the temporary name `.<file>.js.tmp` is never served. Do not use a temporary name that ends in `.js`.

    1. Copy the file to the plugin directory on the server under a temporary name. The default plugin directory is `/opt/HCL/core-editor-plugins`, or the path that is set in `core.editor.plugins.root`.

        ```bash
        cp acme-lorem-ipsum.js /opt/HCL/core-editor-plugins/.acme-lorem-ipsum.js.tmp
        ```

    2. Rename the file so that the editor can load it:

        ```bash
        mv /opt/HCL/core-editor-plugins/.acme-lorem-ipsum.js.tmp /opt/HCL/core-editor-plugins/acme-lorem-ipsum.js
        ```

    3. Make sure that the Portal server process can read the file.
    4. Repeat steps 1 to 3 on every node that serves the editor.

If a file with the same name already exists, choose another unique name, or back up the existing file first.

### Verifying the plugin

On containers, wait until the Core pods have restarted after the `helm upgrade`.

1. Open the manifest at `https://<host>/wps/core-editor-plugins/v1/manifest`. The plugin file, for example `acme-lorem-ipsum.js`, appears once in `plugins`, with an `integrity` value and a `lastModified` value. It does not appear in `configFiles`.
2. Hard reload the page that contains the editor.
3. Open the browser console. The message `[DxRtePluginLoader] Plugin loading finished` shows the number of plugins that were used, including yours. The message `Loaded plugin bundle "<name>"` is a debug message. Set the console level to **Verbose** to see it.
4. Select the new button in the toolbar and check that it works.

If the configuration file uses `plugins.include`, add the plugin `name` to it. If it uses `plugins.includeBundles`, add the file name without `.js`. For more information, refer to [Configuring Core Editor for authoring applications](../configuring_applications.md).

### Updating or removing a plugin

=== "Containers"
    - **Update:** Change the file in the ConfigMap, and then restart the Core pods. A `subPath` mount is not updated in a running pod. For example:

        ```bash
        kubectl create configmap dx-rte-plugins --from-file=./acme-lorem-ipsum.js -n <namespace> --dry-run=client -o yaml | kubectl apply -f -
        kubectl rollout restart statefulset/<release-name>-core -n <namespace>
        ```

    - **Add another plugin:** Add the file to the ConfigMap, add a `key` to `items` in your Helm values, and run a `helm upgrade`.
    - **Remove:** Remove the `key` from `items` and the file from the ConfigMap, and run a `helm upgrade`. If you copied the file into a pod with `kubectl cp`, delete it with `kubectl exec "$POD" -n "$NS" -c "$CONTAINER" -- rm -f "$DIR/acme-lorem-ipsum.js"` in every pod.

=== "On-Premises"
    - **Update:** Copy the changed file over the existing file with the same method, and reload the page.
    - **Remove:** Delete the file from the plugin directory on every node, and reload the page.

A changed file gets a new `integrity` value and manifest `ETag`. A changed plugin is loaded when the page is loaded. An editor that was opened earlier on the same page keeps the old plugin.

## Security considerations

- **A plugin is not isolated from the page:** Plugin code can access everything that the page can access, including the content of the field that the author edits. Anyone who can write to the plugin directory can therefore run code in the browser of every author. Allow only administrators to write to the plugin directory.
- Do not store secrets in a plugin file or a configuration file. Anyone who can reach the Plugin Manifest Server can read the files, unless `core.editor.plugins.requireAuth` is `true`, and the files are not a secret store even then.
- The browser checks the integrity value of each file against the manifest. This does not protect against a person who can write to the plugin directory.

For more information, refer to [Understanding the Plugin Manifest Server](../plugin_manifest_server.md#security).

## Limitations

- A plugin is one `.js` file. A plugin cannot use style sheets or other files from the plugin directory. Use inline SVG for icons.
- The `action.isActive` field is ignored.
- The manifest is read once for each page. A new or changed plugin is available the next time that a page is loaded.
- A plugin that uses TipTap must contain its own TipTap runtime.
- A plugin is not isolated from the page. For more information, refer to [Security considerations](#security-considerations).
- Each pod or node must have its own copy of the file. A ConfigMap provides the files to every Core pod.

For help with problems, refer to [Troubleshooting and logging for Core Editor](../troubleshooting.md).

???+ info "Related information"
    - [Plugins included with Core Editor](index.md)
    - [Understanding the Plugin Manifest Server](../plugin_manifest_server.md)
    - [Configuring Core Editor for authoring applications](../configuring_applications.md)
    - [Troubleshooting and logging for Core Editor](../troubleshooting.md)
