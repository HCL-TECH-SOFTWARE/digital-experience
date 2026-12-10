# Core Editor plugins

Plugins add specific features, toolbar buttons, and content-handling capabilities to Core Editor, such as tables, the image and link pickers of HCL Web Content Manager (WCM), code view, and the accessibility checker. The Plugin Manifest Server serves the plugins that are included with Core Editor to the editors in the file `core-rte-plugins.js`. Each plugin has a name (for example, `table`), which you use in the `plugins.include` and `plugins.exclude` settings.

!!! warning
    If you exclude a plugin, Core Editor removes content that relies on that plugin as soon as the content loads, and the saved markup changes when an author edits and saves the content. Check your content before you exclude a plugin. For more information, refer to [Core Editor](index.md).

## Toolbar plugin locations

The following image highlights the toolbar buttons for the plugins included with Core Editor alongside the built-in features.

![Core Editor toolbar with a blue box and the plugin name at the button of each plugin that is included with Core Editor](../../../../../images/core_editor_toolbar_plugins.png){ width="1000" }

- The buttons displayed in an application depend on the available `plugins` and the plugins setting in its configuration file.
- The [`edit-image`](#edit-image), [`word-count`](#word-count), [`power-paste`](#power-paste), and [`block-cursors`](#block-cursors) plugins do not appear in the image because they have no toolbar buttons.

## Plugin settings

You can configure settings for specific plugins independently across the WCM authoring portlet, Site Manager, Content Composer, and Presentation Designer by adding them to each application's configuration file. For configuration file locations and details, refer to [Configuring Core Editor controls and plugins](configuring_applications.md).

The following plugins support configuration settings:

- [`spellcheck`](#spellcheck)
- [`visual-blocks`](#visual-blocks)
- [`visual-chars`](#visual-chars)
- [`accessibility-checker`](#accessibility-checker)
- [`code-authoring-styles`](#code-authoring-styles)
- [`font-color` and `background-color`](#font-color-and-background-color)
- [`table`](#table)
- [`nonbreaking`](#nonbreaking)
- [`insertdatetime`](#insertdatetime)
- [`code-view`](#code-view)
- [`page-embed`](#page-embed)

Define plugin settings inside the `plugins.settings` object of `window.DxCoreEditorConfig`. The following example disables spell check and sets the dimensions of the source code dialog:

```javascript
window.DxCoreEditorConfig = {
  plugins: {
    settings: {
      'core-rte-plugins': {
        spellcheck: { enabled: false },
        'code-view': { width: 900, height: 600 }
      }
    }
  }
};
```

- Set the outer key to the plugin bundle name (`core-rte-plugins` for plugins included with Core Editor).
- Set the inner key to the plugin name (matching the identifier used in `plugins.include` and `plugins.exclude`).
- Use only strings, finite numbers, Booleans, `null`, arrays, and plain objects as values, within these limits:
    - Maximum nesting depth: 8 levels
    - Maximum values per plugin: 1,000
    - Maximum string length: 4,096 characters

If a value is not valid, the plugin uses the default value.

## WCM plugins

WCM plugins connect Core Editor with WCM dialogs and pickers. Each plugin calls a function that the page provides. If the page does not provide the function, the button displays an error message in Content Composer and does nothing in the other applications.

### ![wcm-image toolbar icon](../../../../../images/core_editor_icon_wcm_image.png){ width="24" style="vertical-align: middle;" } `wcm-image`

Inserts an image with the WCM image picker, which provides access to WCM libraries and Digital Asset Management (DAM).

- The plugin marks WCM images with the `data-wcm-image="true"` attribute and recognizes images inserted with the `wcmsrc` attribute.
- The toolbar button appears pressed when a WCM image is selected. The button is unavailable when a non-WCM image is selected, and the plugin cannot edit that image.
- In Content Composer, the button appears only when DAM is enabled.

### ![wcm-link toolbar icon](../../../../../images/core_editor_icon_wcm_link.png){ width="24" style="vertical-align: middle;" } `wcm-link`

Inserts or edits a link using the WCM link picker.

- The picker can create links to managed content, component reference links, and other WCM-specific link types.
- The toolbar button is active when the cursor is in a link. **Ctrl+click** (**Cmd+click** on macOS) a link to open it in a new tab. Only `http`, `https`, `mailto`, and `tel` links open.
- When the plugin is loaded, Core Editor does not use its built-in link dialog so authors have only one link button.

### ![wcm-tag toolbar icon](../../../../../images/core_editor_icon_wcm_tag.png){ width="24" style="vertical-align: middle;" } `wcm-tag`

Inserts a WCM tag using the HCL DX **Insert a Tag** dialog.

### ![wcm-remote-doc-link toolbar icon](../../../../../images/core_editor_icon_wcm_remote_doc_link.png){ width="24" style="vertical-align: middle;" } `wcm-remote-doc-link`

Inserts a link to a remote document using the portal **Remote Documents** wizard. This plugin requires Federated Documents. If Federated Documents is not configured, the wizard displays its own error message.

## Images and tables

### `edit-image`

Edits the selected image. This plugin has no toolbar button, and its actions and dialogs appear when an image is selected.

- The plugin saves crop, resize, rotate, flip, brightness, contrast, and invert edits as short CSS on the image and rebuilds them when content loads. The original image file does not change, and WCM library images stay linked. These edits work on all image types, including animated images, external images, and SVG images. To crop an SVG image, the image must have `width` and `height` attributes.
- Sharpen, color levels, and gamma edits modify the image pixels, and the plugin saves the result as an embedded `data:` image. JPEG and WebP images keep their original format, while other formats convert to PNG. These edits are unavailable for SVG images, animated images, and images with unreadable pixels, such as external images without CORS headers or HCL DX image proxy support.
- WCM rejects image edits and style attributes longer than 250 bytes. The plugin minimizes the CSS, but it rejects any edit that still exceeds this limit and displays a message.

!!! danger "Pixel edits replace WCM library images with embedded copies"
    When an author saves **Sharpen**, **Color levels**, or **Gamma** on a WCM library image, the plugin replaces it with an embedded copy. The plugin stores the edited image in the content as a `data:` image, breaking its link to the WCM library so future library updates do not apply. The plugin saves the edit without displaying a warning or confirmation prompt. Use **Crop**, **Resize**, **Rotate**, **Flip**, **Brightness**, **Contrast**, or **Invert** to keep the image linked to its WCM library item.

### ![table toolbar icon](../../../../../images/core_editor_icon_table.png){ width="24" style="vertical-align: middle;" } `table`

Inserts and edits tables similarly to the Enhanced Editor (TinyMCE).

- The toolbar button opens a menu with a size grid and **Cell**, **Row**, **Column**, **Sort**, **Table properties**, and **Delete table** actions.
- When the cursor is in a table, a floating toolbar and a resize frame appear.
- The plugin supports a `colors` key that accepts a list of colors for table cell borders and backgrounds (default: 22 TinyMCE colors).
    - Each entry is a CSS color string or a `{ value, label }` object, where `label` is optional.
    - Core Editor drops invalid and duplicate entries and uses the default colors if no valid colors remain.

!!! warning
    If you exclude the table plugin, Core Editor removes existing tables when it loads content, so they do not appear in the editor and authors cannot insert new ones. If an author edits and saves the content, the saved markup no longer includes the tables. Saving without edits leaves the original markup unchanged.

The following example sets two colors and one labeled color:

```javascript
window.DxCoreEditorConfig = {
  plugins: {
    settings: {
      'core-rte-plugins': {
        'table': { colors: ['#000000', '#ffffff', { value: '#0057b8', label: 'Brand blue' }] }
      }
    }
  }
};
```

## Source code and code formatting

### ![code-view toolbar icon](../../../../../images/core_editor_icon_code_view.png){ width="24" style="vertical-align: middle;" } `code-view`

Opens the **Source Code** dialog, where authors can view and replace the content HTML. The dialog warns about markup that Core Editor does not save as written. In Content Composer, Core Editor does not use this plugin when **Disable Source Mode** is selected for an element.

The `code-view` plugin supports the following settings:

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `width` | Number | Default dialog width | Specifies the dialog width in pixels, from 480 through 1600. Core Editor ignores values outside this range. |
| `height` | Number | 400 px editor height | Specifies the dialog height in pixels, from 160 through 1200. Core Editor ignores values outside this range. |

The following example sets the dialog to 900 pixels wide and 600 pixels high:

```javascript
window.DxCoreEditorConfig = {
  plugins: {
    settings: {
      'core-rte-plugins': {
        'code-view': { width: 900, height: 600 }
      }
    }
  }
};
```

### ![code-block toolbar icon](../../../../../images/core_editor_icon_code_block.png){ width="24" style="vertical-align: middle;" } `code-block`

Converts the selected text blocks into a single `<pre><code>` block. Applying the action again splits the lines into paragraphs.

- Core Editor preserves a valid `language-*`, `lang-*`, or `data-language` value as a `language-*` class on the inner `code` element.
- The keyboard shortcut is **Ctrl+Alt+C** (**Cmd+Alt+C** on macOS).
- **Enter** inserts a new line. Pressing **Enter** a second time on an empty last line exits the block. **Ctrl+Enter** (**Cmd+Enter** on macOS), or pressing the **Down arrow** key at the end of the block, moves the cursor to the next text block and creates a paragraph if none exists.
- **Tab** inserts two spaces, and **Shift+Tab** removes them. To exit the editor, press **Esc** and then **Tab**. Pressing **Backspace** in an empty block converts it to a paragraph.
- You can create code blocks only from top-level text blocks. This action is unavailable in lists and blockquotes.
- The plugin does not include CSS styles. The appearance of `<pre>` and `<code>` elements on a page depends on your site's style sheets. The block has no syntax highlighting, and Core Editor does not save inline styles. If an author pastes code with syntax colors from a development environment, the colors might remain. To avoid this, paste as plain text, use **Clear formatting**, or use **Paste from Markdown**.

### ![inline-code toolbar icon](../../../../../images/core_editor_icon_inline_code.png){ width="24" style="vertical-align: middle;" } `inline-code`

Marks the selected text as `<code>`. Existing bold text, links, and colors remain intact.

- The keyboard shortcut is **Ctrl+E** (**Cmd+E** on macOS). Typing continues inside the `<code>` element until the author turns off inline code or moves the cursor into unmarked text.
- This action is unavailable in code blocks.
- Backticks remain as literal text, and Core Editor pastes `<kbd>` and `<tt>` elements as plain text.

### ![code-authoring-styles toolbar icon](../../../../../images/core_editor_icon_code_authoring_styles.png){ width="24" style="vertical-align: middle;" } `code-authoring-styles`

Applies editor-only styles to code blocks and inline code while the editor is editable.

- Authors can use the plugin's toolbar button to turn the styles on or off for the current editor.
- Core Editor does not save these styles in the content.
- The styles use the `dx-code-authoring` cascade layer, so your site's styles take precedence.
- The plugin supports an `enabled` key that accepts a Boolean value (default: `true`). When set to `false`, the styles are off when the editor opens. Authors can turn them on using the toolbar button.

## Page elements and special characters

### ![accordion toolbar icon](../../../../../images/core_editor_icon_accordion.png){ width="24" style="vertical-align: middle;" } `accordion`

Inserts an expandable section that uses the native `<details>` and `<summary>` elements. Core Editor inserts the section open with the starter text **Accordion summary...** and **Accordion body...**. This starter text is available in English only.

- Authors can edit both the summary and the body. Pressing **Enter** in a summary opens or closes the section instead of splitting the block, while **Shift+Enter** keeps standard editor behavior.
- When the cursor is in an accordion, a pop-up displays **Toggle** and **Delete** actions. Selecting the arrow beside the summary opens or closes its own section.
- Authors can use **Insert accordion** in a body to create nested accordions. Summaries accept only inline content, so **Insert accordion** is not available in a summary.
- In the editor, a light blue outline marks the active accordion. Core Editor does not save this outline.

### ![anchor toolbar icon](../../../../../images/core_editor_icon_anchor.png){ width="24" style="vertical-align: middle;" } `anchor`

Inserts a named anchor at the cursor or wraps the selected text in an anchor when the selection is within a single block. The ID must start with a letter and can contain only letters, digits, hyphens (-), colons (:), periods (.), and underscores (_).

### ![media toolbar icon](../../../../../images/core_editor_icon_media.png){ width="24" style="vertical-align: middle;" } `media`

Inserts a video or audio file from a URL. The dialog prompts for the media type, source URL, poster image URL (for video only), and **Autoplay**, **Loop**, and **Muted** options. Playback controls appear on the media player. The plugin embeds media by URL and does not upload files.

The plugin keeps only the `<video>` and `<audio>` elements that it creates and marks with the `data-dx-media` attribute. When Core Editor loads content, it removes any existing `<video>` or `<audio>` element that lacks this attribute, such as elements created in another editor.

### ![page-embed toolbar icon](../../../../../images/core_editor_icon_page_embed.png){ width="24" style="vertical-align: middle;" } `page-embed`

Embeds a page in an `<iframe>`. This plugin is disabled by default until an administrator enables it and lists at least one allowed source.

The `page-embed` plugin supports the following settings:

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `enabled` | Boolean | `false` | Enables the plugin. Takes effect only when you configure at least one valid source policy and one allowed protocol. |
| `sourcePolicies` | List | Empty list | Defines the allowed sources. Each entry is a `{ host, permissions, referrerPolicy }` object, where `permissions` and `referrerPolicy` are optional. Core Editor drops invalid and duplicate entries. |
| `allowedProtocols` | List of strings | `['https:']` | Specifies allowed URL protocols (`['http:']`, `['https:']`, or both). An empty list disables embeds. |

The following example enables the plugin and configures protocols and source policies:

```javascript
window.DxCoreEditorConfig = {
  plugins: {
    settings: {
      'core-rte-plugins': {
        'page-embed': {
          enabled: true,
          allowedProtocols: ['https:', 'http:'],
          sourcePolicies: [
            // An exact host without permissions. The referrer policy is no-referrer.
            { host: 'docs.example.com' },
            // An exact host with a port and with permissions
            { host: 'intranet.example.com:8443', permissions: ['fullscreen', 'clipboard-write'] },
            // A wildcard host with every supported permission and a referrer policy
            {
              host: '*.partners.example',
              permissions: [
                'fullscreen', 'autoplay', 'clipboard-write', 'encrypted-media',
                'picture-in-picture', 'accelerometer', 'gyroscope', 'web-share'
              ],
              referrerPolicy: 'strict-origin'
            },
            // A host that needs a referrer, for example the YouTube player
            {
              host: 'www.youtube.com',
              permissions: ['fullscreen', 'picture-in-picture'],
              referrerPolicy: 'strict-origin-when-cross-origin'
            },
            // A host with the default referrer policy, set explicitly
            { host: 'private.example.com', referrerPolicy: 'no-referrer' }
          ]
        }
      }
    }
  }
};
```

The source policies follow these rules:

- A host value must be an exact hostname or a wildcard pattern such as `*.example.com`, with an optional port from 1 through 65535. Core Editor matches hostnames case-insensitively. A wildcard matches subdomains at any depth, but not `example.com` itself. A pattern without a port matches only the protocol's default port. Core Editor denies any hostname that does not match a pattern. If multiple patterns match, it uses the most specific one.
- A wildcard host trusts every matching subdomain, including subdomains that third parties control. Use explicit hostnames unless you trust all matching subdomains. Do not allow a host with the same origin as a delivery page because a frame with the same origin as its host page can remove its own sandbox.
- By default, hosts do not receive any permissions. Supported permissions are `fullscreen`, `autoplay`, `clipboard-write`, `encrypted-media`, `picture-in-picture`, `accelerometer`, `gyroscope`, and `web-share`.
- Supported `referrerPolicy` values are `no-referrer` (default), `strict-origin`, and `strict-origin-when-cross-origin`. For YouTube, configure a separate entry for `www.youtube.com` with `referrerPolicy: 'strict-origin-when-cross-origin'` because the YouTube player can report a configuration error when the browser does not send a referrer. Configure `youtube-nocookie.com` as a separate entry because it is a distinct host. Test playback on your system to verify behavior.

The plugin handles embeds as follows:

- The **Page URL or embed code** field accepts a URL or a single `<iframe>` snippet. Core Editor uses only the `src`, `title`, `width`, and `height` attributes from the snippet, and the embed must have a title. If you leave the height empty, the editor displays the embed at 360 pixels high without saving a `height` attribute. If you leave the width empty, the embed spans the available width of the editor, and Core Editor does not save a `width` attribute. Enter a width and height if the embed requires a fixed size on the delivery page.
- Permissions and referrer policies come exclusively from administrator settings. Core Editor does not apply authored `sandbox`, `allow`, `referrerpolicy`, `loading`, or `allowfullscreen` attributes to the live frame.
- Core Editor saves embeds with `loading="lazy"`, a `referrerpolicy` attribute from the matching source policy (defaulting to `no-referrer`), and an `allow` attribute listing any configured permissions for that policy. Core Editor always sets the `sandbox` attribute to `allow-scripts allow-popups`, and adds `allow-same-origin` only when the embedded page has a different origin than the authoring page. If you update a source policy, existing content keeps the previous attributes until an author edits and saves the content again.
- Core Editor preserves existing `<iframe>` elements in content as written. In the editor, an existing `<iframe>` appears as an inactive placeholder until an author configures and saves an allowed URL and title in the dialog.
- When an author pastes an `<iframe>` from another source, Core Editor validates it against the current settings, removes it if the settings do not allow it, and displays a notice without the URL.
- Core Editor enforces allowed sources in the author's browser rather than on the server. Add each allowed source to the `frame-src` directive in the Content Security Policy (CSP) of both the authoring and delivery pages. The target site must also permit framing through its `frame-ancestors` directive. The plugin does not modify the CSP or detect whether the target site blocks framing. If `frame-src` blocks an embed, the editor displays a generic notice.

### ![insertdatetime toolbar icon](../../../../../images/core_editor_icon_insertdatetime.png){ width="24" style="vertical-align: middle;" } `insertdatetime`

Opens a popover with a **Value** field and a **Display format** list.

- The popover previews each available format and inserts the selected value at the cursor.
- Month names, weekday names, digits, and the AM/PM period match the editor language.
- The plugin supports a `formats` key that accepts a list of the formats that authors can select (default: built-in list of formats).
    - Use the tokens `YYYY`, `YY`, `MMMM`, `MMM`, `MM`, `M`, `dddd`, `DD`, `D`, `HH`, `H`, `hh`, `h`, `mm`, `m`, `ss`, `s`, and `A`.
    - Enclose literal text in brackets, such as `[at]`.
    - A single blank entry or non-string entry invalidates the entire list.

The following example defines three formats, where the last format includes the literal text `at`:

```javascript
window.DxCoreEditorConfig = {
  plugins: {
    settings: {
      'core-rte-plugins': {
        'insertdatetime': {
          formats: ['YYYY-MM-DD', 'DD MMMM YYYY', 'DD/MM/YYYY [at] HH:mm']
        }
      }
    }
  }
};
```

### ![charmap toolbar icon](../../../../../images/core_editor_icon_charmap.png){ width="24" style="vertical-align: middle;" } `charmap`

Inserts special characters from a searchable list. The list includes recently used characters stored in the author's browser. Character names are in English so search results remain consistent.

### ![nonbreaking toolbar icon](../../../../../images/core_editor_icon_nonbreaking.png){ width="24" style="vertical-align: middle;" } `nonbreaking`

Inserts a nonbreaking space at the cursor. Core Editor saves the space using the same `<span class="mce-nbsp-wrap" contenteditable="false">` markup as the Enhanced Editor, so existing content in this markup stays compatible.

- The plugin supports a `forceTab` key that makes **Tab** insert nonbreaking spaces (default: none).
    - Set `forceTab` to `true` to insert three spaces.
    - Set `forceTab` to an integer from 1 through 16 to insert that number of spaces.

The following example configures the **Tab** key to insert four nonbreaking spaces:

```javascript
window.DxCoreEditorConfig = {
  plugins: {
    settings: {
      'core-rte-plugins': {
        'nonbreaking': { forceTab: 4 }
      }
    }
  }
};
```

### ![page-break toolbar icon](../../../../../images/core_editor_icon_page_break.png){ width="24" style="vertical-align: middle;" } `page-break`

Inserts a page break for printing. Core Editor saves it as an element with the `data-dx-pagebreak` attribute and styles that force the browser to start a new page in printed output.

## Text formatting

### ![font-color toolbar icon](../../../../../images/core_editor_icon_font_color.png){ width="24" style="vertical-align: middle;" } ![background-color toolbar icon](../../../../../images/core_editor_icon_background_color.png){ width="24" style="vertical-align: middle;" } `font-color` and `background-color`

Provide text color and background color pickers. When the plugins are loaded, Core Editor uses their pickers instead of the built-in controls.

- The pickers provide a color palette, a custom color option, a remove color action, and the browser eyedropper when supported.
- Authors can enter colors as hex values (including alpha), RGB values with opacity, and CSS colors. Core Editor validates color values before applying them to the content.

Each plugin has the following setting:

| Plugin | Setting | Type | Default | Description |
|--------|---------|------|---------|-------------|
| `font-color` | `colors` | List | Nine built-in colors | Specifies the colors for the text color picker. Each entry is a CSS color string or a `{ value, label }` object, where `label` is optional. Core Editor drops invalid and duplicate entries and uses the default colors if no valid colors remain. |
| `background-color` | `colors` | List | Nine built-in colors | Specifies the colors for the background color picker, using the same entry format as `font-color`. |

The following example configures custom palettes for both color pickers:

```javascript
window.DxCoreEditorConfig = {
  plugins: {
    settings: {
      'core-rte-plugins': {
        'font-color': { colors: ['#123456', { value: 'red', label: 'Warm' }] },
        'background-color': { colors: ['#ffffcc', { value: 'yellow', label: 'Highlight' }] }
      }
    }
  }
};
```

### ![case-change toolbar icon](../../../../../images/core_editor_icon_case_change.png){ width="24" style="vertical-align: middle;" } `case-change`

Changes the selected text to uppercase, lowercase, title case, or sentence case.

### ![format-painter toolbar icon](../../../../../images/core_editor_icon_format_painter.png){ width="24" style="vertical-align: middle;" } `format-painter`

Copies character formatting (such as bold, italic, color, and font) from the selected text or cursor position. While the toolbar button is active, Core Editor applies the copied formatting to any text the author selects. Select the button again to stop. The plugin does not copy block formatting, such as headings, lists, and alignment.

## Paragraphs and lists

### ![adv-list toolbar icon](../../../../../images/core_editor_icon_adv_list.png){ width="24" style="vertical-align: middle;" } `adv-list`

Provides menus with visual list styles for bulleted and numbered lists. This action is unavailable outside lists.

### ![directionality toolbar icon](../../../../../images/core_editor_icon_directionality.png){ width="24" style="vertical-align: middle;" } `directionality`

Toggles the text direction of a block, such as for right-to-left languages. In an accordion, the direction applies to the focused accordion and its nested content.

## Tools

### ![markdown toolbar icon](../../../../../images/core_editor_icon_markdown.png){ width="24" style="vertical-align: middle;" } `markdown`

Opens a dialog to copy content as Markdown and paste Markdown. The dialog supports GitHub Flavored Markdown.

- When an author selects content, the dialog populates with the selection as Markdown, and the author can copy it using a button. Core Editor drops formatting that Markdown cannot represent, such as underline, subscript, superscript, color, background color, font family, font size, line height, alignment, and indentation.
- Authors can paste Markdown into the text box or load it from the clipboard using a button. If the browser cannot read the clipboard, authors can paste directly into the text box. Core Editor converts the Markdown to supported HTML and displays a warning when the conversion removes or changes content.
- Supported syntax includes paragraphs and line breaks (two trailing spaces or a backslash at the end of a line; a single newline becomes a space), headings, thematic breaks, block quotes, ordered and unordered lists, fenced and indented code blocks (requires the `code-block` plugin), tables, emphasis, strong emphasis, strikethrough, links, autolinks, images, inline code (requires the `inline-code` plugin), and backslash escapes.
- Core Editor escapes raw HTML, displays footnotes, math, and emoji shortcodes as plain text, and converts task lists to text (`[ ]` or `[x]`) rather than checkboxes. It flattens table cells to inline content, ignores cell alignment, and removes any leading YAML front matter block while displaying a warning.
- For security, Core Editor removes `javascript:` URLs and non-image `data:` URLs.

### ![spellcheck toolbar icon](../../../../../images/core_editor_icon_spellcheck.png){ width="24" style="vertical-align: middle;" } `spellcheck`

Turns the browser's spell check on or off. The browser and operating system determine the dictionary, and the plugin does not save a language setting. If an author uses Chrome's enhanced spell check, the browser might send entered text to Google, depending on the browser settings.

!!!note
    Core Editor does not include a dedicated spell check service. For more information, refer to [Limitations - Plugins](limitations.md#plugins).

- The plugin supports an `enabled` key that accepts a Boolean value (default: `true`). When set to `true`, the browser's spell check is on when the editor opens. Authors can use the plugin's toolbar button to turn spell check on or off.

### ![accessibility-checker toolbar icon](../../../../../images/core_editor_icon_accessibility_checker.png){ width="24" style="vertical-align: middle;" } `accessibility-checker`

Checks content in the live editor against a subset of WCAG 2.2 AA. Authors must still perform a manual review.

- Findings appear in a movable panel. Core Editor displays advisory, review, and violation findings as information, warning, and error alerts with severity labels for screen readers.
- Authors can select **Locate**, **Next**, or **Previous** to move focus to a finding in the editor.
- To close the panel, select **Close** or press **Esc** in the panel. Focus returns to the toolbar button, which authors can select to reopen the panel at the current finding.
- The checker tests text contrast against both direct and inherited background colors, including dark backgrounds, and flags links distinguished by color alone. It marks text over a background image for manual review.
- Authors can move the panel by dragging it or using the arrow keys.
- The checker does not test the contrast of non-text elements (WCAG 1.4.11). In addition, the check for vague link text relies on English phrases and might miss or misidentify links in other languages.
- The plugin supports an `enabled` key that accepts a Boolean value (default: `true`). When set to `false`, the accessibility checker is unavailable.

The following example turns the accessibility checker off:

```javascript
window.DxCoreEditorConfig = {
  plugins: {
    settings: {
      'core-rte-plugins': {
        'accessibility-checker': { enabled: false }
      }
    }
  }
};
```

### ![visual-blocks toolbar icon](../../../../../images/core_editor_icon_visual_blocks.png){ width="24" style="vertical-align: middle;" } `visual-blocks`

Outlines editable block elements without modifying the saved HTML. Core Editor outlines tables without displaying a label and does not outline list items or table cells.

- The plugin supports an `enabled` key that accepts a Boolean value (default: `false`). When set to `true`, Core Editor outlines block elements when the editor opens.

The following example outlines block elements when the editor opens:

```javascript
window.DxCoreEditorConfig = {
  plugins: {
    settings: {
      'core-rte-plugins': {
        'visual-blocks': { enabled: true }
      }
    }
  }
};
```

### ![visual-chars toolbar icon](../../../../../images/core_editor_icon_visual_chars.png){ width="24" style="vertical-align: middle;" } `visual-chars`

Marks nonbreaking spaces and soft hyphens without modifying the saved HTML.

- The plugin supports an `enabled` key that accepts a Boolean value (default: `false`). When set to `true`, Core Editor marks nonbreaking spaces and soft hyphens when the editor opens.

The following example marks nonbreaking spaces and soft hyphens when the editor opens:

```javascript
window.DxCoreEditorConfig = {
  plugins: {
    settings: {
      'core-rte-plugins': {
        'visual-chars': { enabled: true }
      }
    }
  }
};
```

## Other plugins

### ![help toolbar icon](../../../../../images/core_editor_icon_help.png){ width="24" style="vertical-align: middle;" } `help`

Displays the editor's keyboard shortcuts in a dialog. If the page provides a Core Editor version, the dialog also displays it.

### `word-count`

Displays the number of words below the editor. This plugin has no toolbar button.

- Hyphenated words such as `well-known`, URLs, and email addresses each count as one word. The plugin does not count emoji.
- The plugin uses the browser's word segmentation, and every browser has its own word counting rules. The same content can display a different word count across browsers, such as Safari and Chrome. Use the count as a guide.
- For Chinese, Japanese, and Thai text, the count can also differ from the Enhanced Editor.
- In browsers without word segmentation support, the plugin counts words by spaces.

### `power-paste`

Cleans content pasted from Microsoft Word and Excel. This plugin has no toolbar button. It removes conditional comments, Office namespaces and classes, `mso-*` declarations, event handlers, JavaScript URLs, and fixed table widths. It preserves semantic bold, italic, list, link, and table markup.

### `block-cursors`

Adds two behaviors: a cursor that can sit between blocks where no text cursor fits, and a drop indicator while an author drags a block.

## Next steps

After you review the included plugins, you can configure them or add your own:

- [Load or exclude plugins for each application](configuring_applications.md#loading-or-excluding-plugins).
- [Change plugin settings](#plugin-settings).
- [Create your own plugins](creating_plugins.md).
- [Troubleshoot WCM pickers, image edits, or embedded pages that do not work](troubleshooting.md#wcm-pickers-image-edits-or-embedded-pages-do-not-work).

???+ info "Related information"
    - [Customizing Core Editor behavior](customizing_behavior.md)
    - [Plugin Manifest Server](plugin_manifest_server.md)
    - [Troubleshooting Core Editor](troubleshooting.md)
    - [Core Editor limitations](limitations.md)
