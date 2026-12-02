# Adding behavior to Core Editor with featureConfig

You can use `props.featureConfig` in a configuration file to add behavior to Core Editor: keyboard shortcuts, event handlers, a filter for the emoji, options for images, and more link actions. This topic describes each key, the values that it accepts, and an example. For the format of a configuration file and for the other settings, refer to [Configuring Core Editor for authoring applications](../configuring_applications.md).

Set `featureConfig` inside `props`. A `featureConfig` at the top level of `window.DxCoreEditorConfig` is ignored.

```javascript
window.DxCoreEditorConfig = {
  props: {
    featureConfig: {
      // keyboardShortcuts, eventHandlers, emoji, image, and link
    }
  }
};
```

!!! warning "Functions in a configuration file run in the browser of every author"
    A configuration file is a script. The functions that you set in `featureConfig` run with the privileges of the page that contains the editor, as the code of a plugin does. Allow only administrators to write to the plugin directory. For more information, refer to [Security](../plugin_manifest_server.md#security).

The following table describes the keys:

| Key | Description |
|-----|-------------|
| [`keyboardShortcuts`](#keyboardshortcuts) | Adds keyboard shortcuts that run your functions. |
| [`eventHandlers`](#eventhandlers) | Runs your functions when the editor or the toolbar receives or loses focus, or when a key is pressed. |
| [`emoji`](#emoji) | Limits the emoji that authors can insert. |
| [`image`](#image) | Sets the options for image upload and for the types and the size of images. |
| [`link`](#link) | Adds actions to the link controls. |

The keys `clearFormatting`, `table`, `plugins`, and `customActions` are reserved and set by the application and cannot be changed. They are reported and ignored. Any other key is also reported and ignored. Each ignored entry is reported once in the browser console as `Ignored in <file>: ...`, and the editor still starts.

## `keyboardShortcuts`

A list of keyboard shortcuts. Core Editor adds them after its own shortcuts.

| Field | Type | Description |
|-------|------|-------------|
| `key` | String | Required. The key of the shortcut, for example `k`. The comparison with the key of the keyboard event ignores the case. |
| `onShortcut` | Function | Required. The function that runs when the author uses the shortcut. It receives the keyboard event. |
| `ctrlKey` | Boolean | Optional. Whether the Ctrl key must be pressed. The default is `false`. |
| `altKey` | Boolean | Optional. Whether the Alt key must be pressed. The default is `false`. |
| `shiftKey` | Boolean | Optional. Whether the Shift key must be pressed. The default is `false`. |
| `metaKey` | Boolean | Optional. Whether the Meta key (Cmd on macOS) must be pressed. The default is `false`. |
| `preventDefault` | Boolean | Optional. If it is not `false`, the editor stops the default action of the browser for the key. Set it to `false` to keep the default action. |

- The modifier keys must match exactly. A shortcut with `ctrlKey: true` does not run when the author also presses Shift.
- An entry that has no `key` string or no `onShortcut` function is ignored.

The following example runs a function when the author presses Ctrl+Alt+K:

```javascript
window.DxCoreEditorConfig = {
  props: {
    featureConfig: {
      keyboardShortcuts: [
        {
          key: 'k',
          ctrlKey: true,
          altKey: true,
          preventDefault: true,
          onShortcut: function (event) {
            console.log('Shortcut used:', event.key);
          }
        }
      ]
    }
  }
};
```

## `eventHandlers`

An object of functions. The name of each function must be one of the names in the following table. Core Editor runs your function after its own handler of the same name. If your function throws an error, the error is logged and the handler of the editor is not affected. A name that is not in the table, and a value that is not a function, are ignored.

| Name | Runs when |
|------|-----------|
| `onContentEditableFocus` | The editing area receives focus. |
| `onContentEditableBlur` | The editing area loses focus. |
| `onContentEditableKeydown` | A key is pressed in the editing area. |
| `onContentEditableKeyup` | A key is released in the editing area. |
| `onToolbarFocus` | The toolbar receives focus. |
| `onToolbarBlur` | The toolbar loses focus. |
| `onToolbarKeydown` | A key is pressed in the toolbar. |
| `onToolbarKeyup` | A key is released in the toolbar. |

```javascript
window.DxCoreEditorConfig = {
  props: {
    featureConfig: {
      eventHandlers: {
        onContentEditableFocus: function () {
          console.log('The editing area has focus');
        },
        onContentEditableBlur: function () {
          console.log('The editing area lost focus');
        }
      }
    }
  }
};
```

## `emoji`

Limits the emoji that authors can insert in the emoji picker and the emoji dialog. The value replaces the emoji settings of the editor. Each of the following keys is a list of strings:

| Key | Description |
|-----|-------------|
| `includeGroups` | Keeps only the emoji of these groups. |
| `includeShortcodes` | Keeps only the emoji that have one of these shortcodes. |
| `excludesGroups` | Removes the emoji of these groups. |
| `excludesShortcodes` | Removes the emoji that have one of these shortcodes. |

- The names of the keys are `excludesGroups` and `excludesShortcodes`, with an `s`. A key with another spelling is ignored.
- A value is compared without the case and without spaces at its start and end. An entry that is not a string is ignored. A list that is empty or missing is not applied.
- An emoji is offered when it is in one of the `includeGroups` (if you set them), has one of the `includeShortcodes` (if you set them), is not in one of the `excludesGroups`, and has none of the `excludesShortcodes`.
- The groups are `Smileys & Emotion`, `People & Body`, `Animals & Nature`, `Food & Drink`, `Travel & Places`, `Activities`, `Objects`, `Symbols`, `Flags`, and `Components`. A shortcode is the name of an emoji, for example `regional_indicator_a`.

The following example removes the flags and the symbols:

```javascript
window.DxCoreEditorConfig = {
  props: {
    featureConfig: {
      emoji: {
        excludesGroups: ['Flags', 'Symbols']
      }
    }
  }
};
```

## `image`

Sets the options for images. The value replaces the image settings of the editor.

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `uploadImage` | Function | None | A function that receives the selected file and returns a promise. The promise must resolve with the URL of the stored image as a string that is not empty. Otherwise, the editor shows the message **Image upload failed. Please try again.** |
| `allowedTypes` | List of strings | Types of the editor | The MIME types of the files that authors can select, for example `image/png`. If the list is empty or missing, the editor uses its own list. |
| `maxUploadSizeBytes` | Number | `5242880` (5 MiB) | The maximum size of a file in bytes. The value must be a number greater than 0. Larger files are rejected with a message. |
| `allowBase64` | Boolean | `true` | Whether images that have a base64 (`data:`) source are allowed. |

Image upload is off by default, because the property `enableImageUpload` is `false`. To switch it on, set `enableImageUpload` to `true` in `props` and provide `image.uploadImage`.

!!! warning "Do not use `uploadImage` as a replacement for the `wcm-image` plugin"
    The `wcm-image` plugin inserts images from WCM libraries and from Digital Asset Management (DAM). It is the way to insert images in HCL DX. An image that your `uploadImage` function stores is not an item of a WCM library. WCM does not manage the file and does not track where the content uses it. The content keeps only the URL that your function returns, and you are responsible for storing, securing, and deleting the file. Switch on image upload only if your site needs images outside the WCM libraries.

The following example allows PNG and JPEG images up to 2 MiB. It sends the selected file to your own service, and `https://images.example.com/upload` is a placeholder for it:

```javascript
window.DxCoreEditorConfig = {
  props: {
    enableImageUpload: true,
    featureConfig: {
      image: {
        allowedTypes: ['image/png', 'image/jpeg'],
        maxUploadSizeBytes: 2097152,
        allowBase64: false,
        uploadImage: function (file) {
          var body = new FormData();
          body.append('file', file);
          return fetch('https://images.example.com/upload', { method: 'POST', body: body })
            .then(function (response) { return response.json(); })
            .then(function (result) { return result.url; });
        }
      }
    }
  }
};
```

## `link`

Adds actions to the link controls. Only `actions` can be set. Any other field, for example `autolink`, is ignored. The link handling of the editor stays in place.

`actions` is a list. Each action has the following fields:

| Field | Type | Description |
|-------|------|-------------|
| `onToolbarActionClick` | Function | Required. The function that runs when the author selects the action. |
| `toolbarIconLabel` | String | Required. The accessible label of the action. It must not be empty. |
| `toolbarIconSrc` | String | Optional. The icon of the action, as an SVG data URI. |
| `overridesDefault` | Boolean | Optional. If `true`, the action replaces the default link button. Only the first action that has `overridesDefault: true` replaces it. |

An action that has no `onToolbarActionClick` function is ignored. The editor also ignores an action that has no `toolbarIconLabel`.

```javascript
window.DxCoreEditorConfig = {
  props: {
    featureConfig: {
      link: {
        actions: [
          {
            toolbarIconLabel: 'Insert intranet link',
            toolbarIconSrc: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M4 12h16' stroke='%23333' stroke-width='2' fill='none'/></svg>",
            overridesDefault: false,
            onToolbarActionClick: function () {
              console.log('Open your own link picker here');
            }
          }
        ]
      }
    }
  }
};
```

???+ info "Related information"
    - [Configuring Core Editor for authoring applications](../configuring_applications.md)
    - [Plugins included with Core Editor](index.md)
    - [Understanding the Plugin Manifest Server](../plugin_manifest_server.md)
    - [Logging and tracing for Core Editor](../logging_and_tracing.md)
