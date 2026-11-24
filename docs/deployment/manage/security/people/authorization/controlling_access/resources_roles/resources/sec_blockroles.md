# Role blocks for resources

Role blocks prevent inheritance and propagation through the resource hierarchy. This topic describes role blocks and provides examples of how role blocks affect resources.

## Understanding role blocks

You can use two types of role blocks to control how parent resources affect child resources:

- **Inheritance blocks**: Prevent specific child resources from acquiring role assignments from parent resources.
- **Propagation blocks**: Prevent a parent resource from extending role assignments to all child resources.

Role blocks apply to specific resources. For example, the Market News page is the parent of the Europe Market News page and the USA Market News page. An inheritance block exists for the Editor role on the Europe Market News page. No inheritance block exist for the USA Market News page.

- Users with the Editor role on the Market News page (`Editor@Market News page`) inherit the Editor role on the USA Market News page (`Editor@USA Market News page`).
- Those users will not inherit the Editor role on the Europe Market News page.

Role blocks apply to specific roles. For example, the inheritance block on the Europe Market News page applies only to the Editor role and prevents the page from acquiring any Editor role assignments from the Market News page. This will not affect other roles.

- No inheritance block exist for the Manager role.
- Users with the Manager role on the Market News page (`Manager@Market News page`) inherit the Manager role on the Europe Market News page (`Manager@Europe Market News page`).


## Creating and deleting role blocks

Use the following to create and delete role blocks:

- **XML configuration interface**: Create and delete role blocks for all roles.
- **Portal scripting interface**: Create and delete role blocks for all roles, except for Administrator and Security Administrator.
- **User and Group Permissions portlet**: Create and delete role blocks for all roles, except for Administrator and Security Administrator.
- **Resource Permissions portlet**: Create and delete role blocks for all roles, except for Administrator and Security Administrator.

For example, Mary has Administrator role on the Market News page (`Administrator@Market News page`). The Market News page is the parent of the USA Market News page. Mary automatically has the Administrator role on the USA Market News page (`Administrator@USA Market News page`) unless you create a role block by using the XML configuration interface.

## Reviewing automatic role blocks

All roles, including Administrator and Security Administrator, are automatically blocked for the following:

- Private pages
- Externalized resources that have an internal parent resource
- Internal resources that have an externalized parent resource

For example, HCL Portal controls access to the parent Market News page (internal resource) while IBM Security Access Manager controls access to the child USA Market News page (externalized resource). Since two different systems control these pages, role inheritance is blocked. If Mary has the Editor role on the Market News page (`Editor@Market News page`), she is blocked from inheriting that role on the USA Market News page (`Editor@USA Market News page`).

## Managing role blocks in the Resource Permissions portlet

In the [Resource Permissions](../../working_with_resource_permission/h_rperm_resources.md) portlet, use the Allow Inheritance and Allow Propagation to control how permissions flow through the resource hierarchy.

- **Allow Inheritance**: Select Allow Inheritance checkbox to apply role assignments from the parent resource. Clear the checkbox to create an inheritance block and prevent parent permissions from applying to the specific resource.
- **Allow Propagation**: Select Allow Propagation checkbox to extend the role assignments to the child resources. Clear the checkbox to create a propagation block and prevent roles from granting access to sub-resources.