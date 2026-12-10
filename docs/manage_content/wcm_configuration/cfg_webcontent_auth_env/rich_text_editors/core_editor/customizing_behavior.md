# Customizing Core Editor behavior

Use `props.featureConfig` in a configuration file to add behavior such as keyboard shortcuts, event handlers, emoji filters, image options, and link actions to Core Editor:

```javascript
window.DxCoreEditorConfig = {
  props: {
    featureConfig: {
      // keyboardShortcuts, eventHandlers, emoji, image, and link
    }
  }
};
```

The following keys are available for `featureConfig`:

| Key | Description |
|-----|-------------|
| [`keyboardShortcuts`](#keyboard-shortcuts) | Adds keyboard shortcuts that run your functions. |
| [`eventHandlers`](#event-handlers) | Runs your functions when the editor or toolbar receives or loses focus, or when an author presses a key. |
| [`emoji`](#emojis) | Limits the emoji that authors can insert. |
| [`image`](#images) | Sets options for image uploads, allowed image types, and image size. |
| [`link`](#links) | Adds actions to the link controls. |

!!! note
    The keys `clearFormatting`, `table`, `plugins`, and `customActions` are reserved and set by the application and cannot be changed.

For the format of a configuration file and for the other settings, refer to [Configuring Core Editor controls and plugins](configuring_applications.md).

!!! warning
    `featureConfig` functions run in every author's browser with the author's session privileges. Restrict write permissions for the plugin directory to administrators.

## Keyboard shortcuts

The `keyboardShortcuts` key defines a list of custom keyboard shortcuts. Core Editor adds them after its own shortcuts.

| Key | Type | Required | Description |
|-------|------|----------|-------------|
| `key` | String | Yes | Specifies the shortcut key (for example, `k`). Key matching is case-insensitive. |
| `onShortcut` | Function | Yes | Specifies the function that runs when an author uses the shortcut. The function receives the keyboard event. |
| `ctrlKey` | Boolean | No | Specifies whether the shortcut requires the Ctrl key. The default is `false`. |
| `altKey` | Boolean | No | Specifies whether the shortcut requires the Alt key. The default is `false`. |
| `shiftKey` | Boolean | No | Specifies whether the shortcut requires the Shift key. The default is `false`. |
| `metaKey` | Boolean | No | Specifies whether the shortcut requires the Meta key (Command on macOS or Windows key on Windows). The default is `false`. |
| `preventDefault` | Boolean | No | Specifies whether Core Editor prevents the default browser action for the key. The default is `true`. |

!!! note
    The modifier keys must match exactly. A shortcut with `ctrlKey: true` does not run when an author also presses **Shift**.

The following example runs a function when the author presses **Ctrl+Alt+K**:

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

For troubleshooting steps, refer to [Troubleshooting - Keyboard shortcuts, emoji filters, or image uploads fail](troubleshooting.md#keyboard-shortcuts-emoji-filters-or-image-uploads-fail).

## Event handlers

The `eventHandlers` key defines an object that maps event names to callback functions. The name of each function must be one of the names in the following table:

| Key | Description |
|-----|-------------|
| `onContentEditableFocus` | Runs when the editing area receives focus. |
| `onContentEditableBlur` | Runs when the editing area loses focus. |
| `onContentEditableKeydown` | Runs when an author presses a key in the editing area. |
| `onContentEditableKeyup` | Runs when an author releases a key in the editing area. |
| `onToolbarFocus` | Runs when the toolbar receives focus. |
| `onToolbarBlur` | Runs when the toolbar loses focus. |
| `onToolbarKeydown` | Runs when an author presses a key in the toolbar. |
| `onToolbarKeyup` | Runs when an author releases a key in the toolbar. |

- Core Editor runs your function after its own handler of the same name.
- If your function throws an error, Core Editor logs the error and does not affect the editor's handler.
- Core Editor ignores names not in the table and values that are not functions.

The following example logs messages when the editing area receives or loses focus:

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

## Emojis

The `emoji` key limits the emojis that authors can insert in the emoji picker and emoji dialog. This value replaces the editor's emoji settings. Each of the following keys accepts a list of strings:

| Key | Description |
|-----|-------------|
| `includeGroups` | Keeps only the emoji of these groups. |
| `includeShortcodes` | Keeps only emojis with the specified shortcodes. |
| `excludesGroups` | Removes emojis in the specified groups. |
| `excludesShortcodes` | Removes emojis with the specified shortcodes. |

!!!note
    Core Editor silently ignores unrecognized keys, including `excludeGroups` and `excludeShortcodes` (without the `s`).

- Value matching is case-insensitive and ignores leading and trailing spaces. Core Editor ignores entries that are not strings and does not apply empty or missing lists.
- Shortcodes refer to the name of an emoji (for example, `regional_indicator_a`).
- Core Editor displays an emoji when the emoji meets all of the following conditions:
    - It belongs to a group in `includeGroups` (if set).
    - It matches a shortcode in `includeShortcodes` (if set).
    - It does not belong to any group in `excludesGroups`.
    - It does not match any shortcode in `excludesShortcodes`.
- Valid group names are:
    - `Smileys & Emotion`
    - `People & Body`
    - `Animals & Nature`
    - `Food & Drink`
    - `Travel & Places`
    - `Activities`
    - `Objects`
    - `Symbols`
    - `Flags`
    - `Components`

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

For troubleshooting steps, refer to [Troubleshooting - Keyboard shortcuts, emoji filters, or image uploads fail](troubleshooting.md#keyboard-shortcuts-emoji-filters-or-image-uploads-fail).

## Images

The `image` key sets the options for images. This value replaces the editor's image settings. The `image` object supports the following keys:

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| `uploadImage` | Function | None | Specifies a function that receives the selected file and returns a promise. The promise must resolve with a non-empty string containing the URL of the stored image. Otherwise, Core Editor displays an **Image upload failed. Please try again.** error. Core Editor calls `uploadImage` only when `enableImageUpload` is `true`. For more information, refer to [Showing or hiding controls](configuring_applications.md#showing-or-hiding-controls). |
| `allowedTypes` | List of strings | Types of the editor | Specifies the MIME types of files that authors can select (for example, `image/png`). If the list is empty or missing, Core Editor uses its default list. |
| `maxUploadSizeBytes` | Number | `5242880` (5 MiB) | Specifies the maximum file size in bytes. The value must be greater than 0. Core Editor rejects larger files and displays an error message. |
| `allowBase64` | Boolean | `true` | Specifies whether Core Editor allows images with a base64 (`data:`) source. |

!!! warning "Do not use `uploadImage` as a replacement for the `wcm-image` plugin"
    Use the [`wcm-image`](plugins.md#wcm-image) plugin to insert images from Web Content Manager (WCM) libraries and Digital Asset Management (DAM). WCM does not store, manage, or track files uploaded through `uploadImage`. Content stores only the returned URL, and you are responsible for hosting, securing, and deleting the file. Use `uploadImage` only if your site needs images outside WCM libraries.

The following example turns on image upload, allows PNG and JPEG images up to 2 MiB, blocks base64 images, and uploads the selected file to a custom endpoint:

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

For troubleshooting steps, refer to [Troubleshooting - Keyboard shortcuts, emoji filters, or image uploads fail](troubleshooting.md#keyboard-shortcuts-emoji-filters-or-image-uploads-fail).

## Links

The `link` key adds custom actions to the link controls through the `actions` key. These actions do not change how Core Editor creates or edits links. The `actions` key accepts a list of action objects. Each action object supports the following keys:

| Key | Type | Required | Description |
|-----|------|----------|-------------|
| `onToolbarActionClick` | Function | Yes | Specifies the function that runs when an author selects the action. |
| `toolbarIconLabel` | String | Yes | Specifies the accessible label for the action. This value must not be empty. |
| `toolbarIconSrc` | String | No | Specifies the action icon as an SVG data URI. |
| `overridesDefault` | Boolean | No | Specifies whether the action replaces the default link button. Only the first action with `overridesDefault: true` replaces the default button. |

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

## Next steps

After you customize Core Editor behavior, you can extend Core Editor with plugins:

- [Change the settings of the included plugins](plugins.md#plugin-settings).
- [Create your own plugins](creating_plugins.md).

???+ info "Related information"
    - [Plugin Manifest Server](plugin_manifest_server.md)
    - [Troubleshooting Core Editor](troubleshooting.md)
