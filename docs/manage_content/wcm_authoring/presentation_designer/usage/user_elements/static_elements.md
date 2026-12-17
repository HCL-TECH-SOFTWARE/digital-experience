# Static elements

Static elements are predefined elements that display content exactly as it appears, which provides a What You See Is What You Get (WYSIWYG) experience. After you add a static element to a presentation template, it does not change, even when you apply the template to different content items. This behavior keeps your layout consistent across content items.

![](../../../../../assets/HCL_Presentation_Designer_Static_Elements_Panel.png)

## Container

The **Container** element (```<div>...</div>```) is a block that groups other elements. You can place other user elements inside a container and apply styling options.

![](../../../../../assets/HCL_Presentation_Designer_Static_Element_Container.png)
![](../../../../../assets/HCL_Presentation_Designer_Static_Element_Container_Applied_Styles.png)

To add and resize a container, perform the following steps:

1. Open the **Add items** panel.
2. In the **Source** list, select **Static elements**.
3. Drag the **Container** element onto the canvas.
4. To resize the container, use one of the following methods:

    - On the canvas: Drag a handle on the top, right, bottom, or left edge.
    - In the **Style items** panel: Under **Dimensions**, enter values in the **Width** and **Height** fields.

    !!! note
        - After you resize the container, Presentation Designer converts relative units, such as `%` or `auto`, to pixel (`px`) values, saves the values to the active override stylesheet, and updates the **Style items** panel.
        - The root `Container` (the main canvas boundary) does not display drag handles and cannot be resized directly on the canvas.

## Text

Static **text** element (such as `<p>Content goes here</p>`) displays text that you edit directly on the canvas, including headings, paragraphs, and other text.

To add and edit the text, perform the following steps:

1. Drag the **Text** element onto the canvas.
2. Select the Text element.
3. Enter your message.
4. Format or style the text in the **Style items** panel.

The following screenshot shows three text elements in different states:

![](../../../../../assets/HCL_Presentation_Designer_Static_Element_Text.png)

- The first line of text shows the placeholder text that appears when you drag and drop a static text element on the canvas.
- The second line of text is a static text element with actual text content after user input.
- The third line of text is a static text element with actual text content and applied styles.

!!! note
    Placeholder text in Presentation Designer is visual only and represents an empty text value. The words "Static text element" are not saved in the markup.

## Link

Static **link** element (for example, ```<a href="https://example.com">Click Here</a>```) creates clickable hyperlinks to websites or other resources. You can edit the link text directly on the canvas and apply styles in the **Style items** panel.

![](../../../../../assets/HCL_Presentation_Designer_Static_Element_Link.png)

To set the destination URL (`href` attribute), perform the following steps:

1. Select the **Link** element on the canvas.
2. Select **Configure** on the element toolbar.
3. Under **Link configuration**, enter the destination URL.

    ![](../../../../../assets/HCL_Presentation_Designer_Static_Element_Link_Configure.png)

!!! note
    Selecting a link element on the canvas does not open the configured URL. To test the link, preview the presentation template in the Authoring portlet.

### Display the link as an image

By default, a **link** element displays text. To display a link as an image (for example, `<a href="https://example.com"><img src="image-url.jpg" alt="Description"/></a>`), complete the following steps:

1. Select the **Link** element on the canvas.
2. Select **Configure** on the element toolbar.
3. Under **Link configuration**, enter the destination URL.
4. Select **Display as image**.
5. In the **Asset source** list, select one of the following:

    - **Add image from URL** (default): Under **Add URL**, enter the image path. For example: `https://picsum.photos/id/106/300/200`.
    - **HCL DAM:** Select the **Open picker** icon, browse to and select an asset in the DX Picker dialog box, and then select **Select**.

        !!!note
            If DX Picker is not configured or available in your environment, **HCL DAM** is disabled.

6. (Optional) Under **Alternate text**, enter a description of the image.
7. (Optional) Select the **Open link in new tab** checkbox to open the link in a new browser tab.

    ![](../../../../../assets/HCL_Presentation_Designer_Static_Element_Link_Display_As_Image.png)
    <!-- TODO: Add a screenshot of the Display as dropdown in the Link configuration. -->

!!! note
    The sections that the **Style items** panel displays depend on the display type:

    - **Display as text:**
        - **Typography:** **Paragraph format**, **Font**, **Font size**, **Font weight**, **Text decoration**, **Wrap**, and **Capitalization**.
        - **Appearance:** **Background color** and **Text color**.
        - **Layout**
        - **Spacing:** **Margin** and **Padding**.
        - **Borders:** **Border style**, **Border radius**, **Border color**, and **Border width**.
        - **Position:** **Object position** and **Order of elements**.
    - **Display as image:**
        - **Dimensions:** **Width**, **Height**, **Min width**, **Min height**, **Max width**, and **Max height**.
        - **Borders:** **Border style**, **Border radius**, **Border color**, and **Border width**.
        - **Appearance:** **Background color** and **Text color**.

    For more information, refer to [Styling options](../styling_options.md).

## Button

The **Button** element (for example, `<a href="..." class="pd-button-defclass">`) creates a pre-styled call-to-action link configured as a button.

![](../../../../../assets/HCL_Presentation_Designer_Static_Element_Button_Sample.png)

To add and customize a button, perform the following steps:

1. Drag the **Button** element onto the canvas.
2. Select the button element on the canvas and enter the button label.
3. Select **Configure** on the element toolbar.
4. Under **Button configuration**, enter the destination URL.

    ![](../../../../../assets/HCL_Presentation_Designer_Static_Element_Button.png)

5. (Optional) Adjust visual styling in the **Style items** panel.

!!! note
    Selecting a Button element on the canvas does not open the configured URL. To test the link, preview the presentation template in the Authoring portlet.

## Image

Static **image** elements (for example, `<img src="image-url.jpg" alt="Description"/>`) display images from an external URL or from HCL DX DAM.

To add an image from a URL, perform the following steps:

1. Drag an **Image** element onto the canvas.
2. Select **Configure** on the element toolbar.
3. In the **Asset source** list, select one of the following options:

    - **Import from URL:** Under **Add URL**, enter the image path. For example: `https://picsum.photos/id/106/300/200`.

    - **HCL DAM:** Select the **Open picker** icon button, browse to and select an asset in the DX Picker dialog box, and then select **Select**.

        !!!note
            If DX Picker is not configured or available in your environment, **HCL DAM** is disabled.

        1. Select the **Select image** button.

            ![](../../../../../assets/HCL_Presentation_Designer_DAM_Picker_Select_Image_Button.png)

        2. Browse and select an asset in the DX Picker dialog box.

            ![](../../../../../assets/HCL_Presentation_Designer_DAM_Picker_Select_Image.png)

        3. Click **Select** to apply the image to the canvas.

4. (Optional) Under **Alternate text**, enter a description of the image.

!!! note
    - When no image URL is set, the image element shows a placeholder icon. The placeholder is visible only in Presentation Designer and does not save an image source.
    - Switching the asset source back to URL clears DAM-specific values to prevent stale data.
    - The selected image label displays only for DAM-compatible image URLs.
    - After selecting a DAM image, you can apply custom styles in the **Style items** panel.

## Grid

The **Grid** element (for example, `<div class="grid">...</div>`) arranges elements in rows and columns so you can structure layouts visually. By default, the element displays a 1 x 3 grid. To change the number of rows and columns or apply other styling options, use the **Style items** panel.

![](../../../../../assets/HCL_Presentation_Designer_Static_Element_Grid.png){: style="display: block; margin: 0 auto;"}

To create a 3 x 3 grid, perform the following:

1. Drag a **Grid** element onto the canvas.
2. In the **Style items** panel, enter the following values:

    | Section | Field | Value |
    | --- | --- | --- |
    | **Layout** | **Rows** | 3 |
    | **Layout** | **Columns** | 3 |
    | **Dimensions** | **Height** | 500px |
    | **Spacing** | **Padding top** | 4px |
    | **Spacing** | **Padding right** | 4px |
    | **Spacing** | **Padding bottom** | 4px |
    | **Spacing** | **Padding left** | 4px |

    ![](../../../../../assets/HCL_Presentation_Designer_Grid_Styles.png)

3. Add static text to each cell.

    ![](../../../../../assets/HCL_Presentation_Designer_Grid_Add_Text.png)

4. Configure the **Auto flow** and **Area layout** sections.

    ![](../../../../../assets/HCL_Presentation_Designer_Grid_new_sections.png)

    - **Auto flow:** Controls how elements are distributed in the grid. Options include **Row**, **Column**, **Row dense**, and **Column dense**.
    - **Area layout:** Provides a count-based layout override that automates responsiveness for **Tablet** and **Mobile**. It balances rows and columns based on the specified track count so that cells stay uniform without manual calculations.
    
To resize a grid, use one of the following methods:

- On the canvas: Drag a handle on the top, right, bottom, or left edge of the Grid container.
- In the **Style items** panel: Under **Dimensions**, enter values in the **Width** and **Height** fields.

!!! note
    - After you resize the container, Presentation Designer converts relative units, such as `%` or `auto`, to pixel (`px`) values, saves the values to the active override stylesheet, and updates the **Style items** panel.
    - Only the main `Grid` container displays drag handles. You cannot resize an individual `GridCell` with drag handles. Row and column span settings control the size.

### Device viewports

Grid properties adapt to the active device context. To manage responsive layouts, set the row and column counts for each device context, and use **Auto flow** to control how content wraps on smaller screens. To apply other device-specific changes, use stylesheet media blocks (@media rules).

To configure and preview each context, use the viewport switcher at the top of the canvas.

#### Desktop

The **Desktop** view is the baseline layout. The grid uses your **Rows** and **Columns** settings, and **Area layout** remains disabled. The **Auto flow** direction sets the order in which elements fill the grid. For example:

- **Row:** Elements fill the grid from left to right.

    ![](../../../../../assets/HCL_Presentation_Designer_Grid_area_layout_row.png)

- **Column:** Elements fill the grid from top to bottom.

    ![](../../../../../assets/HCL_Presentation_Designer_Grid_area_layout_column_in_desktop.png)

#### Tablet

Switching to **Tablet** view enables **Area layout**, which initially inherits your baseline settings. To configure a grid for tablet devices, perform the following steps:

1. Use the viewport switcher to switch to **Tablet** view.

    ![](../../../../../assets/HCL_Presentation_Designer_Grid_area_layout_column_in_tablet.png)

2. Change the **Rows** or **Columns** value.

    Presentation Designer recalculates the opposite value to keep the layout uniform. For example, reducing **Rows** to `2` changes **Columns** to `5` to balance the remaining cells uniformly.

    ![](../../../../../assets/HCL_Presentation_Designer_Grid_area_layout_column_in_tablet_change_value.png)

#### Mobile

To configure a grid for mobile devices, perform the following steps:

1. Use the viewport switcher to switch to **Mobile** view.

    The grid resets to the Desktop baseline. Adjustments that you make in the Tablet view do not carry over.

    ![](../../../../../assets/HCL_Presentation_Designer_Grid_area_layout_row_in_phone.png)

2. Reduce the **Columns** value.

    Reducing **Columns** recalculates the grid tracks and stacks the content vertically for smaller screens. For example, changing **Columns** to `1` automatically updates **Rows** to `9`.

    ![](../../../../../assets/HCL_Presentation_Designer_Grid_area_layout_row_in_phone_change_column.png)

!!!note
    - **Area layout** values calculate automatically from device-specific row and column settings.
    - In **Tablet** and **Mobile** views, **Area layout** overrides rows and columns without modifying the baseline **Desktop** configuration.
    - Layout modifications saved within a specific device context persist independently without affecting other viewports.

## Video

The **Video** element (for example, `<video>` or `<iframe>`) adds video content to presentation templates without manual HTML editing.

To add a video, perform the following:

1. Drag the **Video** element onto the canvas.
2. Select **Configure** on the element toolbar.
3. Enter the video URL.
4. (Optional) Under **Fallback text**, enter alternative text for the video.
5. (Optional) In the **Style items** panel, adjust properties such as **Width**, **Height**, **Margin**, **Padding**, and **Borders**.

![](../../../../../assets/HCL_Presentation_Designer_Static_Element_Video_Sample.png)

The **Video** element operates in three render states on the canvas:

- Displays a 300x200 pixel gray box with a video icon when a source is empty or the video flag is broken. The placeholder resets when you enter a URL in the **Video configuration** menu.
- Supports native video formats, such as MP4 files from an external URL or an HCL DAM video asset URL.
- Embeds YouTube videos automatically using pattern matching for the following formats:
    - `[youtube.com/watch?v=](https://youtube.com/watch?v=)`
    - `[youtube.com/embed/](https://youtube.com/embed/)`
    - `youtu.be/`

![](../../../../../assets/HCL_Presentation_Designer_Static_Element_Video.png)

!!! note
    YouTube Shorts URLs (`[youtube.com/shorts/](https://youtube.com/shorts/)`) are not supported. Unrecognized URLs render in the placeholder state.

## Custom HTML

The **Custom HTML** element embeds raw HTML markup directly into a presentation template. Use it to add third-party widgets (such as forms or analytics snippets), custom styles, or pre-built HTML fragments without modifying existing structured components.

![](../../../../../assets/HCL_Presentation_Designer_Custom_HTML_Canvas.png)

To add and edit your markup, perform the following:

1. Drag the **Custom HTML** element onto the canvas.
2. Select **Configure** on the element toolbar to open the code editor.
3. Enter your HTML markup.

![](../../../../../assets/HCL_Presentation_Designer_Custom_HTML_Editor.png)

The custom HTML element behaves as follows:

- On the canvas, the element renders inside a shadow DOM host so custom `<style>` rules do not leak into the document layout.
- Presentation Designer disables scripts and event handlers during authoring but runs them normally in saved output.
- The editor also wraps orphaned closing tags in HTML comments to prevent structural breaks in your layout.

## Rich text

The **Rich text** element displays formatted content, such as headings, lists, links, and styled text, in a single element. Use it when a Text element is not enough and you want to format parts of the content differently without adding separate elements to the layout.

![](../../../../../assets/HCL_Presentation_Designer_Static_Element_Rich_Text.png)
<!-- TODO: Add a screenshot of the Rich text element on the canvas. -->

To add and edit rich text, perform the following steps:

1. Drag the **Rich text** element onto the canvas.
2. Edit the content by using one of the following methods:

    - On the canvas:
        1. Select the element and enter your content.
        2. (Optional) To apply bold, italic, or underline, use `Ctrl/Cmd + B`, `Ctrl/Cmd + I`, or `Ctrl/Cmd + U`.
        3. (Optional) To turn existing text into a link, select the text and paste a URL.
    - In the editor dialog:
        1. Select the **Edit** icon on the element toolbar.

            The **Static rich text** dialog opens and contains the Core Editor with its full formatting toolbar.

            !!! important
                Administrators can configure the controls and plugins of the Core Editor for this element. For more information, refer to [Configuring Core Editor controls and plugins](../../../../wcm_configuration/cfg_webcontent_auth_env/rich_text_editors/core_editor/configuring_applications.md).

            ![](../../../../../assets/HCL_Presentation_Designer_Static_Element_Rich_Text_Editor.png)
            <!-- TODO: Add a screenshot of the Static rich text editor dialog. -->

        2. Enter and format your content.
        3. Select **Apply** to save your changes to the element, or **Cancel** to discard them.
