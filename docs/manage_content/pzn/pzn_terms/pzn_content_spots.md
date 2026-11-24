# Content spots

You can use a content spot to act as a placeholder or slot for a rule on a webpage. When a user views the page, the content spot uses rule mapping to determine which rule to execute and applies any actions defined within the rule.

A content spot requires a unique name within a project and a defined content type that cannot be changed after creation. You can optionally specify an output type to map rules of differing content types to the same content spot. The following output types are available:

- `All types`: Allows any rule to be mapped to the content spot.
- `ResourceBean`: Used by "Pluggable Resources" resource collection.
- `User`: Used by "Portal Users" resource collection.
- `SocialObjectResource`: Used by "Social Objects" resource collection.
- `GenericECMResource`: Used by "Federated Documents" resource collection.
- `WcmComponentResource`: Used by "Web Components" resource collection.
- `WcmContentResource`: Used by "Web Content" resource collection.

For more information about HCL Digital Experience (DX) Personalization terminology, refer to [Personalization terms](./index.md).

!!!note
    Using a content spot is optional. You can use the `com.ibm.websphere.personalization.ContentSpot` class to directly execute a rule by rule name.

## Creating a content spot

Developers use the Content Spot wizard in Rational Application Developer. 
You can also create a content spot in the [Personalization workspace](../personalization/personalization_2/index.md). To create a content spot, follow these steps:

1. Log in to HCL DX as an administrator.
2. Navigate to **Personalization \> Business Rules**.
3. Select **New \> Content Spot**.
4. Enter a name for the content spot. The name must be unique within the project.

    - To enable for [Personalization authoring portlets](../../wcm_authoring/authoring_portlet/content_management_artifacts/elements/pzn_element/wcm_dev_elements_pzn_creating.md), ensure the name matches the display name in the Rational Application Developer wizard or the name invoked by the `com.ibm.websphere.personalization.ContentSpot` programming interface.

5. Select the location path.
6. Enter a description for the content spot.
7. Select an output type. The default is All types.
8. Select a rule for mapping.
9. Select **Save**.

After you create the content spot, developers can place it on a JSP or invoke programmatically from any Java class. You can access content spots in the workspace through the Personalization authoring portlets. In the browser view, you can view a list of all content spots in the project, along with their content types and mapped rules.

!!!note
    - **Classpath configuration:** To enable the content spot for the Personalization engine, add the content spot to the classpath of the application. If you use a portlet or web project in Rational Application Developer, the classpath information updates automatically when you deploy the application.
    - **Folder placement:** You can place content spots into folders by either using a display name that fully qualifies the folder or setting the execution scope to match the folder at runtime. For example, to create a content spot named `MyDataSpot` in a folder named `ProductData`, specify `ProductData/MyDataSpot` as the display name in the wizard.
    - **Rule mapping:** Users of the Personalization workspace specify which rule to place in a content spot (known as mapping the rule to the content spot or creating a rule mapping). Rule-mapping behaviors are as follows:
        - Content spots, rules, and all other objects created in Personalization are live upon creation.
        - You can change rule mappings at any time. A change takes effect when you publish it or on the rule mapping start date, whichever is later.
        - Rule mappings expire on the rule mapping end date.



