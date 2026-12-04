# Plugins included with Core Editor

Core Editor includes a set of plugins that add editing features. The plugins are provided in the file `core-rte-plugins.js`, which the Plugin Manifest Server serves to the editors. This topic describes each plugin in detail, including its settings. For a short list of the plugins, refer to [Core Editor](../index.md#plugins).

- To change the settings of a plugin, refer to [Plugin settings](#plugin-settings) and to the section of the plugin.
- To add your own plugin, refer to [Creating and deploying a Core Editor plugin](creating_plugins.md).
- To show or hide a plugin for an application, use the `plugins` setting of the configuration file of the application. For more information, refer to [Configuring Core Editor for authoring applications](../configuring_applications.md).

Plugins are identified by their name, for example `table`. Use this name in the `plugins.include` and `plugins.exclude` settings.

If a plugin is excluded or does not load, its feature is not available. Content that needs the plugin, for example a table, can be removed when the content is saved. Check the content before you exclude a plugin. For more information, refer to [Content security](../index.md#content-security).

## Locating the plugins in the toolbar

In the following image, a blue box and a label mark the toolbar button of each plugin that is included with Core Editor. The label is the name of the plugin. The buttons without a box are built-in features of Core Editor. The image shows the toolbar with the `page-embed` plugin enabled. This plugin is disabled until an administrator enables it. The plugins `edit-image`, `word-count`, `power-paste`, and `block-cursors` have no toolbar button, so they are not in the image. The buttons that an application shows depend on the plugins that are available in it and on the `plugins` setting of its configuration file.

![Core Editor toolbar with a blue box and the plugin name at the button of each plugin that is included with Core Editor](../../../../../../images/core_editor_toolbar_plugins.png){ width="1000" }

## Availability in the applications

| Application | Availability of the plugins |
|-------------|-----------------------------|
| WCM authoring portlet | The plugins are available. The WCM plugins use functions of the authoring page. |
| Site Manager | The plugins are available. The WCM plugins use functions of the page. |
| Content Composer (container deployments only) | The plugins are available, with a few exceptions that depend on the element. For the exceptions, refer to [Configuring Content Composer](../configuring_applications.md#configuring-content-composer). |
| Presentation Designer | The plugins are loaded and filtered in the same way as in the other applications. The configuration file is `core-editor-config-presentation.js`. |

## Plugin settings

Some plugins have settings that you can change for each application. You supply the settings in the configuration file of the application, so that you can configure the same plugin differently in the WCM authoring portlet, in Site Manager, in Content Composer, and in Presentation Designer. For the configuration files, refer to [Configuring Core Editor for authoring applications](../configuring_applications.md). The settings of each plugin are described in the section of the plugin.

The following plugins have settings: [`spellcheck`](#spellcheck), [`visual-blocks`](#visual-blocks), [`visual-chars`](#visual-chars), [`accessibility-checker`](#accessibility-checker), [`code-authoring-styles`](#code-authoring-styles), [`font-color` and `background-color`](#font-color-and-background-color), [`table`](#table), [`nonbreaking`](#nonbreaking), [`insertdatetime`](#insertdatetime), [`code-view`](#code-view), and [`page-embed`](#page-embed). A plugin that is not listed has no settings. To remove it, use `plugins.exclude`.

Settings are part of the `plugins` object of `window.DxCoreEditorConfig`, in the `settings` key. The first key is the bundle key, which is `core-rte-plugins` for the plugins that are included with Core Editor. The second key is the name of the plugin, which is the same name that `plugins.include` and `plugins.exclude` use. The following example switches off the spell check and sets the size of the source code dialog:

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

If a value is not valid, the plugin uses the default value. Settings can contain strings, finite numbers, Booleans, `null`, arrays, and plain objects. The maximum depth is 8. Each plugin can have at most 1,000 values, and a string can have at most 4,096 characters. Invalid values and keys are dropped, and a warning in the browser console names the path, not the value.

!!! note
    Settings are applied in the browser of the author and are not a security boundary. Do not store secrets in them.

## WCM plugins

The WCM plugins connect Core Editor with the dialogs and pickers of HCL Web Content Manager. Each plugin calls a function of the page that contains the editor. If the page does not provide the function, the button does nothing. In Content Composer, the button shows an error message instead. The plugins have no settings. To remove one, add its name to `plugins.exclude`.

### ![wcm-image toolbar icon](../../../../../../images/core_editor_icon_wcm_image.png){ width="24" style="vertical-align: middle;" } wcm-image

Inserts an image with the WCM image picker, which gives access to WCM libraries and to Digital Asset Management (DAM).

- The plugin marks WCM images with the attribute `data-wcm-image="true"`. It also recognizes images that were inserted with the `wcmsrc` attribute.
- The toolbar button appears pressed when a WCM image is selected. It is disabled when a selected image is not a WCM image, and the plugin cannot edit that image.
- In Content Composer, the button is shown only when Digital Asset Management (DAM) is enabled.

### ![wcm-link toolbar icon](../../../../../../images/core_editor_icon_wcm_link.png){ width="24" style="vertical-align: middle;" } wcm-link

Inserts or edits a link with the WCM link picker. The picker can create links to managed content, component reference links, and other WCM-specific link types. The toolbar button is active when the cursor is in a link. Ctrl+click (Cmd+click on macOS) on a link opens it in a new tab. Only `http`, `https`, `mailto`, and `tel` links open.

When this plugin is loaded, the built-in link dialog of Core Editor is not used, so that authors have one link button.

### ![wcm-tag toolbar icon](../../../../../../images/core_editor_icon_wcm_tag.png){ width="24" style="vertical-align: middle;" } wcm-tag

Inserts a WCM tag with the **Insert a Tag** dialog of HCL DX.

### ![wcm-remote-doc-link toolbar icon](../../../../../../images/core_editor_icon_wcm_remote_doc_link.png){ width="24" style="vertical-align: middle;" } wcm-remote-doc-link

Inserts a link to a remote document with the **Remote Documents** wizard of the portal. The plugin requires Federated Documents. If Federated Documents is not configured, the wizard shows its own error message.

## Images and tables

### edit-image

Edits the selected image. The plugin has no toolbar button of its own and no settings. Its actions and dialogs appear when an image is selected.

- **Crop, resize, rotate, flip, brightness, contrast, and invert:** These edits are stored as short CSS in the image and are rebuilt when the content is loaded. The image file is not changed, an image from a WCM library stays linked, and the edits work for every image, including SVG images (crop needs an SVG image that has a width and height), animated images, and images from other sites.
- **Sharpen, color levels, and gamma:** These edits change the pixels. The plugin saves the result as an embedded `data:` image. JPEG and WebP images keep their format, and other images become PNG. The edits are not available for SVG images, animated images, and images whose pixels cannot be read, such as images from another site without CORS headers or the DX image proxy.
- WCM does not accept an image edit or style attribute that is longer than 250 bytes. The plugin keeps the CSS short, and it refuses an edit that would still be too long and shows a message.

!!! danger "A pixel edit replaces a WCM library image with an embedded copy of the image"
    When an author saves **Sharpen**, **Color levels**, or **Gamma** for an image from a WCM library, the plugin replaces the image with an embedded copy of it. The embedded copy is edited, and it is stored in the content as a `data:` image. The image is then no longer an item of the WCM library: the content does not refer to the library item any more, and a change to the library item does not change the content. The plugin does not show a warning or ask for a confirmation before it saves the edit. Use **Crop**, **Resize**, **Rotate**, **Flip**, **Brightness**, **Contrast**, or **Invert** when the image must stay linked to its library item.

### ![table toolbar icon](../../../../../../images/core_editor_icon_table.png){ width="24" style="vertical-align: middle;" } table

Inserts and edits tables. The plugin provides table editing, as the Enhanced Editor (TinyMCE) does.

- The toolbar button opens a menu with a size grid and the actions **Cell**, **Row**, **Column**, **Sort**, **Table properties**, and **Delete table**.
- When the cursor is in a table, a floating toolbar and a frame to resize the table appear.

If the plugin is excluded or does not load, authors cannot edit tables, and tables in existing content may be removed when the content is saved.

The plugin has the following setting:

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `colors` | List | 22 default colors of TinyMCE | The colors that are offered for the border and the background of table cells. Each entry is a CSS color string or an object `{ value, label }`, where `label` is optional. Invalid and duplicate entries are dropped. If no valid color remains, the default colors are used. |

The following example offers two colors and one color with a label:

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

### ![code-view toolbar icon](../../../../../../images/core_editor_icon_code_view.png){ width="24" style="vertical-align: middle;" } code-view

Opens the **Source Code** dialog, in which authors view and replace the HTML of the content. The dialog warns about markup that Core Editor does not save as written. In Content Composer, the plugin is not used when **Disable Source Mode** is selected for an element.

The plugin has the following settings:

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `width` | Number | Default dialog width | The width of the dialog in pixels. The value must be from 480 to 1600. A value outside this range is ignored. |
| `height` | Number | 400 px editor height | The height of the dialog in pixels. The value must be from 160 to 1200. A value outside this range is ignored. |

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

### ![code-block toolbar icon](../../../../../../images/core_editor_icon_code_block.png){ width="24" style="vertical-align: middle;" } code-block

Converts the selected text blocks to one `<pre><code>` block. If an author applies the action again, the lines are split into paragraphs.

- A valid `language-*`, `lang-*`, or `data-language` value is kept as a `language-*` class on the inner `code` element.
- The keyboard shortcut is Ctrl+Alt+C (Cmd+Alt+C on macOS).
- Enter inserts a new line. A second Enter on an empty last line leaves the block. Ctrl+Enter (Cmd+Enter), or the down arrow at the end of the block, moves to the next text block and creates a paragraph if none exists.
- Tab inserts two spaces, and Shift+Tab removes them. To leave the editor, press Escape and then Tab. Backspace in an empty block converts it to a paragraph.
- A code block can be created only from top-level text blocks. The action is not available in lists and block quotes.
- The plugin does not come with CSS styles. The look of `<pre>` and `<code>` on a page depends on the style sheets of your site. The block has no syntax highlighting, and no inline styles are saved. If an author pastes code with syntax colors from a development environment, the colors may remain. To avoid this, paste as plain text, use **Clear formatting**, or use **Paste from Markdown**.

### ![inline-code toolbar icon](../../../../../../images/core_editor_icon_inline_code.png){ width="24" style="vertical-align: middle;" } inline-code

Marks the selected text as `<code>`. Bold text, links, and colors that authors chose stay intact.

- The keyboard shortcut is Ctrl+E (Cmd+E on macOS). Typing continues in the code until the author switches it off or moves the cursor into text that is not marked.
- The action is not available in a code block.
- Backticks stay as text, and `<kbd>` and `<tt>` elements are pasted as plain text.

### ![code-authoring-styles toolbar icon](../../../../../../images/core_editor_icon_code_authoring_styles.png){ width="24" style="vertical-align: middle;" } code-authoring-styles

Applies editor-only styles to code blocks and inline code while the editor is editable. A toolbar action switches the styles on or off for one editor. No styles are saved in the content. The styles use the cascade layer `dx-code-authoring`, so styles of your site take precedence.

The plugin has the following setting:

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `enabled` | Boolean | `true` | If `false`, the styles are off when the editor opens. Authors can switch them on with the toolbar button. |

## Insert

### ![accordion toolbar icon](../../../../../../images/core_editor_icon_accordion.png){ width="24" style="vertical-align: middle;" } accordion

Inserts an expandable section that uses the native `<details>` and `<summary>` elements. The section is inserted open, with the starter text **Accordion summary...** and **Accordion body...**. The starter text is available in English only.

- Authors edit the summary and the body. Enter in a summary opens or closes the section instead of splitting the block. Shift+Enter keeps the normal behavior of the editor.
- When the cursor is in an accordion, a pop-up offers **Toggle** and **Delete**. The arrow beside the summary opens or closes its own section.
- The **Insert accordion** action is not available in a summary, because a summary accepts only inline content. It is available in a body, so that authors can create nested accordions.
- In the editor, the active accordion has a light blue outline. The outline is not saved.

### ![anchor toolbar icon](../../../../../../images/core_editor_icon_anchor.png){ width="24" style="vertical-align: middle;" } anchor

Inserts a named anchor at the cursor, or wraps the selected text in one when the selection is in a single block. The ID must start with a letter and can contain only letters, digits, hyphens (-), colons (:), periods (.), and underscores (_).

### ![media toolbar icon](../../../../../../images/core_editor_icon_media.png){ width="24" style="vertical-align: middle;" } media

Inserts a video or audio file from a URL. The dialog asks for the media type, the source URL, a poster image URL (video only), and the options **Autoplay**, **Loop**, and **Muted**. The playback controls are shown. Files are not uploaded.

- The plugin keeps only the `<video>` and `<audio>` elements that it created. It marks them with the attribute `data-dx-media`. A `<video>` or `<audio>` element in existing content that does not have this attribute, for example one that was created in another editor, is removed when the content is loaded.

### ![page-embed toolbar icon](../../../../../../images/core_editor_icon_page_embed.png){ width="24" style="vertical-align: middle;" } page-embed

Embeds a page in an `<iframe>`. The plugin is disabled until an administrator enables it and lists at least one allowed source.

The plugin has the following settings:

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `enabled` | Boolean | `false` | Switches the plugin on. It takes effect only with at least one valid source policy and one allowed protocol. |
| `sourcePolicies` | List | Empty list | The allowed sources. Each entry is an object `{ host, permissions, referrerPolicy }`. `permissions` and `referrerPolicy` are optional. Invalid and duplicate entries are dropped. |
| `allowedProtocols` | List of strings | `['https:']` | `['http:']`, `['https:']`, or both. An empty list disables embeds. |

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

- **Host:** A host is an exact host name or a pattern such as `*.example.com`, with an optional port from 1 to 65535. Hosts are matched case-insensitively. A wildcard matches subdomains at any depth, but not `example.com` itself. A pattern without a port matches only the default port of the protocol. If several patterns match, the most specific pattern is used. A host that is not listed is denied.
- **Wildcards:** A wildcard host trusts every matching subdomain, including subdomains that other parties control. Prefer explicit hosts unless you trust all matching subdomains. Do not allow a host that has the same origin as a delivery page, because a frame that has the same origin as the page that shows it can remove its own sandbox.
- **Permissions:** No host receives permissions by default. The supported permissions are `fullscreen`, `autoplay`, `clipboard-write`, `encrypted-media`, `picture-in-picture`, `accelerometer`, `gyroscope`, and `web-share`.
- **Referrer policy:** The supported values are `no-referrer`, `strict-origin`, and `strict-origin-when-cross-origin`. The default is `no-referrer`. For YouTube, use a separate entry for `www.youtube.com` with `referrerPolicy: 'strict-origin-when-cross-origin'`, because the YouTube player can report a configuration error when no referrer is sent. `youtube-nocookie.com` is a different host and needs its own entry. Check the playback on your system.

The plugin behaves as follows:

- **Dialog:** The **Page URL or embed code** field accepts a URL or one `<iframe>` snippet. Only the `src`, `title`, `width`, and `height` attributes of the snippet are used. A title is required. If the height is empty, the editor shows the embed 360 pixels high, but no height is saved. If the width is empty, the editor uses the available width of the editor, and no width is saved. Enter a width and a height if the embed needs a fixed size on the delivery page.
- **Permissions and referrer policy:** They come only from the settings of the administrator. Authored `sandbox`, `allow`, `referrerpolicy`, `loading`, and `allowfullscreen` values are not applied to the live frame.
- **Saved content:** An embed is saved with `loading="lazy"`, a `referrerpolicy` from the matching source policy (default `no-referrer`), and an `allow` attribute that lists the permissions of that policy, if it lists any. The `sandbox` attribute is fixed: `allow-scripts allow-popups`, plus `allow-same-origin` only when the embedded page is on a different origin than the authoring page. If you change a policy, the saved content keeps the old values until the content is saved again.
- **Existing iframes:** An `<iframe>` that already exists in content is kept and saved as it was. In the editor, it is shown as an inactive placeholder until an author saves an allowed URL and a title in the dialog.
- **Pasted iframes:** An `<iframe>` that is pasted from another source is checked against the current settings and removed if it is not allowed. The author sees a notice without the URL.
- **Content security policy:** The allowed sources are applied in the browser of the author. They are not enforced on the server. Allow each source in the `frame-src` directive of the content security policy of the authoring pages and of the delivery pages. The target site must also allow framing through its `frame-ancestors` policy. The plugin does not change the content security policy and does not detect whether the target site refuses to be framed. If `frame-src` blocks an embed, the editor shows a generic notice.

### ![insertdatetime toolbar icon](../../../../../../images/core_editor_icon_insertdatetime.png){ width="24" style="vertical-align: middle;" } insertdatetime

Opens a popover with a **Value** field and a **Display format** list. Each available format is previewed, and the selected value is inserted at the cursor. Month names, weekday names, digits, and the AM/PM period follow the language of the editor.

The plugin has the following setting:

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `formats` | List of strings | Built-in list of formats | The formats that authors can select. Use the tokens `YYYY`, `YY`, `MMMM`, `MMM`, `MM`, `M`, `dddd`, `DD`, `D`, `HH`, `H`, `hh`, `h`, `mm`, `m`, `ss`, `s`, and `A`. Put literal text in brackets, for example `[at]`. One blank entry or an entry that is not a string makes the whole list invalid. |

The following example offers three formats. The last format contains the literal text `at`:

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

### ![charmap toolbar icon](../../../../../../images/core_editor_icon_charmap.png){ width="24" style="vertical-align: middle;" } charmap

Inserts special characters from a searchable list. The list includes the characters that were used recently, which are stored in the browser of the author. The names of the characters are in English, so that the search is consistent.

### ![nonbreaking toolbar icon](../../../../../../images/core_editor_icon_nonbreaking.png){ width="24" style="vertical-align: middle;" } nonbreaking

Inserts a non-breaking space at the cursor. The space is saved in the same markup as in the Enhanced Editor (`<span class="mce-nbsp-wrap" contenteditable="false">`), so that existing content in this markup stays compatible.

The plugin has the following setting:

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `forceTab` | Boolean or integer from 1 to 16 | Off | If set, the Tab key inserts non-breaking spaces. `true` inserts 3 spaces, and an integer sets the number of spaces. |

The following example makes the Tab key insert four non-breaking spaces:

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

### ![page-break toolbar icon](../../../../../../images/core_editor_icon_page_break.png){ width="24" style="vertical-align: middle;" } page-break

Inserts a page break element for printing. The element is saved as a `data-dx-pagebreak` element with styles that break the page when the content is printed.

## Text formatting

### ![font-color toolbar icon](../../../../../../images/core_editor_icon_font_color.png){ width="24" style="vertical-align: middle;" } ![background-color toolbar icon](../../../../../../images/core_editor_icon_background_color.png){ width="24" style="vertical-align: middle;" } font-color and background-color

Provide the pickers for the text color and the background color. When the plugins are loaded, their pickers are used instead of the built-in controls.

- The pickers offer a palette, a custom color, a **remove color** action, and the eyedropper of the browser where it is available.
- Authors can enter colors as HEX values (including alpha), RGB values with an opacity, and CSS colors. Color values are validated before they enter the content.

Each plugin has the following setting:

| Plugin | Setting | Type | Default | Description |
|--------|---------|------|---------|-------------|
| `font-color` | `colors` | List | Nine built-in colors | The colors of the text color picker. Each entry is a CSS color string or an object `{ value, label }`, where `label` is optional. Invalid and duplicate entries are dropped. If no valid color remains, the default colors are used. |
| `background-color` | `colors` | List | Nine built-in colors | The colors of the background color picker. The format is the same as for `font-color`. |

For example, the following settings give the color pickers your own palette:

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

### ![case-change toolbar icon](../../../../../../images/core_editor_icon_case_change.png){ width="24" style="vertical-align: middle;" } case-change

Changes the selected text to upper case, lower case, title case, or sentence case.

### ![format-painter toolbar icon](../../../../../../images/core_editor_icon_format_painter.png){ width="24" style="vertical-align: middle;" } format-painter

Copies the character formatting, such as bold, italic, color, and font, of the selected text or of the cursor position. While the toolbar button is pressed, all text that the author selects gets this formatting. Select the button again to stop. Block formatting such as headings, lists, and alignment is not copied.

## Paragraphs and lists

### ![adv-list toolbar icon](../../../../../../images/core_editor_icon_adv_list.png){ width="24" style="vertical-align: middle;" } adv-list

Provides menus with visual list styles for bullet and ordered lists. The action is not available outside lists.

### ![directionality toolbar icon](../../../../../../images/core_editor_icon_directionality.png){ width="24" style="vertical-align: middle;" } directionality

Toggles the text direction of a block, for example for right-to-left languages. In an accordion, the direction applies to the focused accordion and its nested content.

## Tools

### ![markdown toolbar icon](../../../../../../images/core_editor_icon_markdown.png){ width="24" style="vertical-align: middle;" } markdown

Opens one dialog to copy content as Markdown and to paste Markdown. The dialog supports GitHub Flavored Markdown.

- **Copy:** If content is selected, the dialog is filled with the selection as Markdown. Authors copy the Markdown with a button. Formatting that Markdown cannot express is dropped, for example underline, subscript, superscript, color, background color, font family, font size, line height, alignment, and indent.
- **Paste:** Authors paste Markdown into the dialog or read it from the clipboard with a button. If the clipboard cannot be read, they paste into the text box. The Markdown is converted to HTML that Core Editor supports. A warning appears when the conversion removes or changes content.
- **Supported syntax:** Paragraphs and line breaks (two trailing spaces or a backslash at the end of a line; a single new line becomes a space), headings, thematic breaks, block quotes, ordered and unordered lists, fenced and indented code blocks (a code block needs the `code-block` plugin), tables, emphasis, strong emphasis, strikethrough, links, autolinks, images, inline code (needs the `inline-code` plugin), and backslash escapes.
- **Not supported:** Raw HTML is escaped and shown as text. Task lists become text (`[ ]` or `[x]`), not checkboxes. Footnotes, math, and emoji shortcodes are shown as text. Table cells are flattened to inline content, and the alignment is ignored. A YAML front matter block at the start is removed, and a warning is shown.
- **Security:** `javascript:` URLs and non-image `data:` URLs are removed.

### ![spellcheck toolbar icon](../../../../../../images/core_editor_icon_spellcheck.png){ width="24" style="vertical-align: middle;" } spellcheck

Switches the spell check of the browser on or off. The browser and the operating system choose the dictionary, and the plugin does not save a language. If an author uses the enhanced spell check of Chrome, the browser may send the entered text to Google, depending on the browser settings.

The plugin has the following setting:

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `enabled` | Boolean | `true` | Switches the spell check of the browser on when the editor opens. Authors can switch it with the toolbar button. |

### ![accessibility-checker toolbar icon](../../../../../../images/core_editor_icon_accessibility_checker.png){ width="24" style="vertical-align: middle;" } accessibility-checker

Checks the content in the live editor against a subset of WCAG 2.2 AA. Manual review is still required.

- The findings appear in a panel that authors can move. Advisory, review, and violation findings are shown as information, warning, and error alerts, with severity labels for screen readers.
- **Locate**, **Next**, and **Previous** focus the finding in the editor.
- To close the panel, select **Close** or press Escape in the panel. Focus returns to the toolbar button. The button opens the panel again at the current finding.
- The checker tests the contrast of text against its own background color and inherited background colors, including dark backgrounds. It also checks links that are distinguished by color alone. Text over a background image is marked for manual review.
- The panel can be moved with the arrow keys or by dragging.
- The contrast of non-text elements (WCAG 1.4.11) is not checked. The check for vague link text uses English phrases and can miss or misidentify links in other languages.

The plugin has the following setting:

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `enabled` | Boolean | `true` | If `false`, the accessibility checker is not available. |

The following example switches the accessibility checker off:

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

### ![visual-blocks toolbar icon](../../../../../../images/core_editor_icon_visual_blocks.png){ width="24" style="vertical-align: middle;" } visual-blocks

Outlines the editable block elements without changing the saved HTML. Tables get an outline but no label. List items and table cells are not outlined.

The plugin has the following setting:

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `enabled` | Boolean | `false` | If `true`, the block elements are outlined when the editor opens. |

The following example outlines the block elements when the editor opens:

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

### ![visual-chars toolbar icon](../../../../../../images/core_editor_icon_visual_chars.png){ width="24" style="vertical-align: middle;" } visual-chars

Marks non-breaking spaces and soft hyphens without changing the saved HTML.

The plugin has the following setting:

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `enabled` | Boolean | `false` | If `true`, the characters are marked when the editor opens. |

The following example marks the characters when the editor opens:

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

### ![help toolbar icon](../../../../../../images/core_editor_icon_help.png){ width="24" style="vertical-align: middle;" } help

Shows the keyboard shortcuts of the editor in a dialog. If the page provides a Core Editor version, the dialog also shows it.

### word-count

Shows the number of words below the editor. The plugin has no toolbar button and no settings. Hyphenated words such as `well-known` count as one word. URLs and email addresses count as one word. Emoji are not counted. The plugin uses the word segmentation of the browser, and every browser has its own word counting rules. The same content can therefore show a different word count in different browsers, for example in Safari and Chrome. Use the count as a guide. For Chinese, Japanese, and Thai text, the count can also differ from the Enhanced Editor. In a browser without word segmentation support, words are counted by spaces.

### power-paste

Cleans content that is pasted from Microsoft Word and Excel. The plugin has no toolbar button and no settings. It removes conditional comments, Office namespaces and classes, `mso-*` declarations, event handlers, JavaScript URLs, and fixed table widths. It keeps semantic bold, italic, list, link, and table markup.

### block-cursors

Adds two behaviors: a cursor that can sit between blocks where no text cursor fits, and a drop indicator while a block is dragged. The plugin has no settings.

## Limitations of the plugins

- Only the plugins that are listed in [Plugin settings](#plugin-settings) have settings. You can only include or exclude the other plugins.
- A dedicated spell check service (such as TinyMCEServices for the Enhanced Editor) is not included. Browser-native spell checking is supported, and the `spellcheck` plugin switches it on or off.
- Plugin labels, dialogs, messages, and accessible names are provided in English unless a translation is available. Missing messages use English text. Right-to-left languages set the matching direction in the plugin dialogs. Host editor controls are not translated by the plugins.

???+ info "Related information"
    - [Core Editor](../index.md)
    - [Creating and deploying a Core Editor plugin](creating_plugins.md)
    - [Adding behavior to Core Editor with featureConfig](feature_config.md)
    - [Configuring Core Editor for authoring applications](../configuring_applications.md)
    - [Understanding the Plugin Manifest Server](../plugin_manifest_server.md)
    - [Logging and tracing for Core Editor](../logging_and_tracing.md)
