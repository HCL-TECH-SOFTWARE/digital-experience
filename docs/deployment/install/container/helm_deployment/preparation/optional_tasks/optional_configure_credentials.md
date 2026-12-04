# Configure Credentials

HCL Digital Experience (DX) 9.5 uses several credentials in its deployment to manage access between applications and from outside the container deployment.

## Randomized passwords

Upon initial deployment, passwords in HCL DX 9.5 are randomized and stored in secrets. Retrieve the randomized credentials using the following commands:

To get the credentials for HCL DX Core administrative access, use:
```bash
kubectl get secret <release-name>-core-wps --namespace <namespace> -o=jsonpath="{.data.username}" | base64 --decode | base64 --decode && echo
kubectl get secret <release-name>-core-wps --namespace <namespace> -o=jsonpath="{.data.password}" | base64 --decode | base64 --decode && echo
```

To get the credentials for IBM WebSphere Application Server (WAS) administrative access, use:
```bash
kubectl get secret <release-name>-core-was --namespace <namespace> -o=jsonpath="{.data.username}" | base64 --decode | base64 --decode && echo
kubectl get secret <release-name>-core-was --namespace <namespace> -o=jsonpath="{.data.password}" | base64 --decode | base64 --decode && echo
```

To get the credentials for Config Wizard administrative access, use:
```bash
kubectl get secret <release-name>-core-configwizard --namespace <namespace> -o=jsonpath="{.data.username}" | base64 --decode | base64 --decode && echo
kubectl get secret <release-name>-core-configwizard --namespace <namespace> -o=jsonpath="{.data.password}" | base64 --decode | base64 --decode && echo
```

To get the Remote Search credentials for IBM WAS administrative access, use:
```bash
kubectl get secret <release-name>-remote-search-was --namespace <namespace> -o=jsonpath="{.data.username}" | base64 --decode | base64 --decode && echo
kubectl get secret <release-name>-remote-search-was --namespace <namespace> -o=jsonpath="{.data.password}" | base64 --decode | base64 --decode && echo
```

## Adjusting default credentials

You can adjust the default credentials that HCL DX 9.5 is using by adding the following syntax and updating the values to your `custom-values.yaml` file. For details about the custom secrets (for example, `customWasSecret`, `customWpsSecret`), refer to [Configuring Credentials from Secrets](#configuring-credentials-from-secrets).

```yaml
# Security related configuration, e.g. default credentials
security:
  # Security configuration for Core
  core:
    # Credentials used for IBM WAS administrative access.
    # The credentials defined in these values define the WAS's primary administrative user. The user gets created if necessary and/or the password is set to the current value.
    # - If the WAS admin credentials were changed by any other means than through the helm values, the currently active credentials need to be entered as the values for wasUser and wasPassword.
    # - If Lightweight Directory Access Protocol (LDAP) is configured as the user repository, the WAS admin user won't be applied automatically and LDAP has the authority over the credentials. Whenever the credentials are changed in LDAP, the values for wasUser and wasPassword need to be manually updated accordingly.
    # If wasUser and/or wasPassword is not empty, the customWasSecret below should be an empty string. If both default credential and secret name are filled it will block the chart from being deployed.
    wasUser: "wpsadmin"
    wasPassword: ""
    customWasSecret: ""

    # Credentials used for HCL DX Core administrative access.
    # The credentials defined in these values define the HCL DX Core administrative user. The user gets created if necessary and/or the password is set to the current value.
    # - If LDAP is configured as the user repository, the WAS admin user won't be applied automatically and LDAP has the authority over the credentials. Whenever the credentials are changed in LDAP, the values for wpsUser and wpsPassword need to be manually updated accordingly.
    # If wpsUser and/or wpsPassword is not empty, the customWpsSecret below should be an empty string. If both default credential and secret name are filled it will block the chart from being deployed.
    wpsUser: "wpsadmin"
    wpsPassword: ""
    customWpsSecret: ""

    # Credentials used for Config Wizard administrative access. This only takes effect when "configuration.core.tuning.configWizard" is enabled.
    # The credentials defined in these values define the WAS primary administrative user. The user gets created if necessary and/or the password is set to the current value.
    # This will also map the user as the user for Config Wizard and dxconnect (for dxclient)
    # - If the Config Wizard admin credentials were changed by any other means than through the helm values, the currently active credentials need to be entered as the values for configWizardUser and configWizardPassword.
    # - If LDAP is configured as the user repository, the WAS admin user won't be applied automatically and LDAP has the authority over the credentials. Whenever the credentials are changed in LDAP, the values for configWizardUser and configWizardPassword need to be manually updated accordingly.
    # If configWizardUser and/or configWizardPassword is not empty, the customConfigWizardSecret below should be an empty string. If both default credential and secret name are filled it will block the chart from being deployed.
    configWizardUser: "wpsadmin"
    configWizardPassword: ""
    customConfigWizardSecret: ""

  # Security configuration for Digital Asset Management (DAM)
  digitalAssetManagement:
    # Credentials used by DAM to access the persistence database.
    # If dbUser and/or dbPassword is not empty, the customDBSecret below should be an empty string. If both default credential and secret name are filled it will block the chart from being deployed.
    dbUser: "REDACTED"
    dbPassword: "REDACTED"
    customDBSecret: ""

    # Credentials used by the persistence database to perform replication between database nodes.
    # If replicationUser and/or replicationPassword is not empty, the customReplicationSecret below should be an empty string. If both default credential and secret name are filled it will block the chart from being deployed.
    replicationUser: "REDACTED"
    replicationPassword: "REDACTED"
    customReplicationSecret: ""

  # Security configuration for Open LDAP
  openLdap:
    # If ldapUser and/or ldapPassword is not empty, the customLdapSecret below should be an empty string. If both default credential and secret name are filled it will block the chart from being deployed.
    # Admin user for Open LDAP, can not be adjusted currently.
    ldapUser: "REDACTED"
    # Admin password for Open LDAP
    ldapPassword: "REDACTED"
    customLdapSecret: ""

  # Security configuration for Remote Search
  remoteSearch:
    # Credentials used for IBM WAS administrative access.
    # The credentials defined in these values define the WAS's primary administrative user. The user gets created if necessary and/or the password is set to the current value.
    # - If the WAS admin credentials were changed by any other means than through the helm values, the currently active credentials need to be entered as the values for wasUser and wasPassword.
    # - If LDAP is configured as the user repository, the WAS admin user won't be applied automatically and LDAP has the authority over the credentials. Whenever the credentials are changed in LDAP, the values for wasUser and wasPassword need to be manually updated accordingly.
    # If wasUser and/or wasPassword is not empty, the customWasSecret below should be an empty string. If both default credential and secret name are filled it will block the chart from being deployed.
    wasUser: "wpsadmin"
    wasPassword: ""
    customWasSecret: ""
```

## DAM PostgreSQL usernames

Starting with CF240, the Helm schema allows `@`, `-`, `*`, and `.` in DAM PostgreSQL usernames. Configure the usernames under `security.digitalAssetManagement` in your Helm values:

```yaml
security:
  digitalAssetManagement:
    dbUser: 'db-user@example.com'
    damUser: 'dam-user@example.com'
    replicationUser: 'rep_user-1'
```

- `dbUser: 'db-user@example.com'`: The username DAM uses to access the persistence database (corresponds to `customDBSecret`).
- `damUser: 'dam-user@example.com'`: The username for the DAM persistence user (corresponds to `customDamSecret`).
- `replicationUser: 'rep_user-1'`: The username used for replication between database nodes (corresponds to `customReplicationSecret`).

### Username requirements

Usernames must meet the following requirements:

- Start with a lowercase letter (`a` to `z`) or an underscore (`_`).
- Contain only lowercase letters (`a` to `z`), digits (`0` to `9`), underscores (`_`), dollar signs (`$`), at signs (`@`), hyphens (`-`), asterisks (`*`), or periods (`.`).
- Contain a maximum length of 63 characters.
- Do not begin with `pg_`.
- Do not use the reserved names `public` or `none`.

An effective username must not be empty. If you use a custom secret, the corresponding Helm value can be empty but the `username` value must meet these requirements.

For more information about password settings, refer to [Adjusting default credentials](#adjusting-default-credentials). To use custom secrets instead, refer to [Configuring Credentials from Secrets](#configuring-credentials-from-secrets).

!!! note
    Do not use uppercase letters, spaces, or characters other than those listed in the requirements. Enter the username without double quotation marks as part of its value. The same requirements apply to usernames in custom secrets.

## Updating credentials

If the user credentials were changed manually and not through the Helm values, you must update the values for Core, ConfigWizard, and Remote Search credentials in Helm. Refer to [Adjusting default credentials](#adjusting-default-credentials) for reference. If you are using the [custom secret](#guidelines-for-configuring-credentials-from-secrets), you must also set the credentials in the secret to the current credentials. Then, execute a `helm upgrade` with those values. You can use the Helm values to change the credentials. 

If an LDAP is configured as the user registry, you must manually set the security credentials to the credentials of the administrator user from LDAP. If the users are changed in the LDAP, you must manually update the security credentials in the Helm chart. The credentials are used in several startup and configuration scripts. Changes in the Helm values will not cause any changes to the LDAP users.

### Updating DAM database credentials

After you update the DAM database credentials, apply the updated Helm values or custom secrets by running a Helm upgrade. To confirm that the upgrade succeeded, perform the following steps:

1. Run the Helm upgrade with your updated Helm values or custom secrets. For more information about the Helm upgrade command, refer to [Updating a Helm deployment](../../update_helm_deployment.md).
    
    ```bash
    helm upgrade -n <namespace> -f <custom-values-file> <release-name> <chart-package>
    ```

    - `<namespace>`: The Kubernetes namespace of your HCL DX deployment.
    - `<custom-values-file>`: The path to your updated `custom-values.yaml` file.
    - `<release-name>`: The name of the Helm release that you used when you installed HCL DX.
    - `<chart-package>`: The path to the HCL DX Helm chart package that you extracted during the preparation steps, for example, `hcl-dx-deployment-vX.X.X_XXXXXXXX-XXXX.tar.gz`.

2. Load updated credentials into Pgpool.
      
    If your chart version includes credential checksums, the upgrade automatically restarts Pgpool to load the updated credentials and a manual restart is not required.

    For older chart versions without credential checksums, restart Pgpool manually by running the following command:

    ```bash
    kubectl rollout restart deployment/<pgpool-resource> -n <namespace>
    kubectl rollout status deployment/<pgpool-resource> -n <namespace>
    ```

    - `<pgpool-resource>`: The name of the Pgpool deployment (persistence-connection-pool) in your HCL DX deployment.
    - `<namespace>`: The Kubernetes namespace of your HCL DX deployment.

    !!!note
        The Pgpool rollout can briefly interrupt database connections.

3. Check the status of the DAM pod:

    ```bash
    kubectl get pod <release-name>-digital-asset-management-0 --namespace <namespace>
    ```

    - `<release-name>`: The name of your Helm release.
    - `<namespace>`: The Kubernetes namespace of your HCL DX deployment.

3. Verify that the `STATUS` column shows `Running` and the `READY` column shows `1/1`.

## Upgrading credentials

Before upgrading, ensure that the current credentials are [set properly](#updating-credentials) in the Helm values.

## Core security credentials
The security credentials defined in the `security` section of the Helm values are necessary to pass the user credentials to the IBM WAS and HCL DX Core startup scripts. The behavior slightly differs depending on the user registry that is configured for HCL DX. Refer to [Registry Types](#registry-types).

## Remote Search security credentials
Same as Core, when Remote Search is enabled, WAS admin credentials can be configured from the Helm chart. The behavior slightly differs depending on the user registry that is configured for HCL DX. Refer to [Registry Types](#registry-types).

## Config Wizard security credentials
The following only takes effect when [Config Wizard is enabled](./optional_configure_apps.md#configuration-wizard-configuration).

### For CF212 and below upgrading to CF213 and beyond:

- When upgrading to CF213 or higher, the `configWizardUser` and `configWizardPassword` under `security.core` in your `custom-values.yaml` file must be updated to the current credentials of the `wpsadmin` user in the file-based user registry of Core **once**, followed by a Helm upgrade. This is required because the file-based user registry of Core is copied to and reused by Config Wizard and Config Wizard is initially using `wpsadmin` as the primary admin user. For more information, refer to [Persisted Config Wizard Profile](../../../../../manage/portal_admin_tools/cfg_wizard/configuration/persist_cw_profile.md).
- After the Helm upgrade, the Config Wizard credentials can now be updated if needed, separately from the Core. 

The section in your `custom-values.yaml` must be set like this:

```yaml
security:
  core:
    configWizardUser: "wpsadmin"
    configWizardPassword: "<your wpsadmin password in the file-based user registry of Core >"
```

Alternatively, you can set the username `wpsadmin` and the correct password in a custom secret and reference them as `customConfigWizardSecret`.

!!! note
    When the values are not set correctly during the upgrade, the following error message appears in the logs:
    > Neither the new nor previous Config Wizard Admin credentials in the Kubernetes secrets are valid. Please supply the correct credentials and restart.

    Please follow [the steps above](#for-cf212-and-below-upgrading-to-cf213-and-beyond) to resolve the error for the initial startup.

Similar to Core and Remote Search, you can configure the Config Wizard admin credentials from the Helm chart. The behavior slightly differs depending on the user registry that is configured for HCL DX. Refer to [Registry Types](#registry-types).
 

## Registry Types

### LDAP
If [LDAP is configured](./optional_configure_apps.md#supported-ldap-configuration) in the Helm values under `configuration.core.ldap`, the core security credentials need to be manually set to the credentials of the administrator user(s) from LDAP and kept up to date manually in the helm chart if the users are changed in the LDAP. The credentials are used in several startup and configuration scripts. Changes in the helm values will not cause any changes to the LDAP users.

To learn how to manually change credentials, refer to [Updating user ID and passwords](../../../../../manage/security/people/authentication/updating_userid_pwd/index.md).

### File-based user registry
If no LDAP is configured in the Helm values, HCL DX is configured with a default file-based user repository. In this case, the security credentials for Core, Config Wizard and Remote Search that are specified in the `custom-values.yaml` are applied to the file-based registry. This means that any changes to the values are automatically reflected in the administrator user accounts for Websphere and DX.

| Value | Effect |
| --- | --- |
| `security.core.wasUser` | Creates a user with this name if it does not exist already. Then makes that user the Websphere primary admin user. |
| `security.core.wasPassword` | Sets the password of the `wasUser` to this value. |
| `security.core.wpsUser` | Creates a user with this name if it does not exist already. Then makes that user a HCL DX administrator. |
| `security.core.wpsPassword` | Sets the password of the `wpsUser` to this value. |
| `security.core.configWizardUser` | Creates a user with this name if it does not exist already. | 
| `security.core.configWizardPassword` | Sets the password of the `configWizardUser` to this value. |
| `security.remoteSearch.wasUser` | Creates a user with this name if it does not exist already. Then make that user the Websphere primary admin user for Remote Search. |
| `security.remoteSearch.wasPassword` | Sets the password of the Remote Search `wasUser` to this value. |

## Configuring Credentials from Secrets

You can also configure the credentials that HCL DX 9.5 is using by creating a secret that contains the credentials and referencing them by adding the secret name to your `custom-values.yaml` file and doing a `helm upgrade` to apply it in the deployments:

```yaml
# Referencing the secret to configure credential, e.g. core credentials
security:
  # Security configuration for Core using secrets
  core:
    # Credentials used for IBM WAS administrative access.
    # The credentials defined in these values define the WAS primary administrative user. The user gets created if necessary and/or the password is set to the current value.
    # - If the WAS admin credentials were changed by any other means than through the helm values, the currently active credentials need to be entered as the values for wasUser and wasPassword.
    # - If an LDAP is used, then the WAS admin user is never applied automatically and LDAP has the authority over the credentials. Whenever the credentials are changed in LDAP, the values for wasUser and wasPassword need to be manually updated accordingly.

    # - If you are using a secret to configure credentials, you must leave the default credentials string empty 
    # - If both default credential and secret name are filled it will block the chart from being deployed.
    wasUser: ""
    wasPassword: ""
    # Provide a secret name that will be used to set credentials for WAS
    # Required attributes:
    #   - username
    #   - password
    # Secret name is being referenced to configure credentials, this secret conatians the key-value pair for "username" and "password"
    customWasSecret: "my-was-credential-secret"
```

!!! important
    Only one method of configuring credentials can be applied at once. Either configure it by using secrets or using the credentials in the Helm `custom-values.yaml`, unused credential values should be explicitly set to **empty/null**.

!!! important
    A Helm upgrade is required in order for the new credentials values to reflect inside the containers.

!!! Note
    The mechanism described above for file-based user registries applies in the same way when custom secrets are used

### Guidelines for Configuring Credentials from Secrets

#### 1. Create a Custom Secret

Create a secret that will be used to reference credentials, this secret should contain all the required attributes (e.g. "username", "password") needed by the credentials.

There are two ways to create and deploy custom secrets:

**By Kubectl Command**\
This is the preferred way of creating a secret inside a cluster, Kubernetes will handle the encoding of the key-value pairs in a base64-encoding format. 

```console
$ kubectl create secret generic <secret-name> --from-literal=username=<your-username> --from-literal=password=<your-password> --namespace=<namespace>
```

For details please refer to the official Kubernetes documentation about [Managing Secrets using kubectl](https://kubernetes.io/docs/tasks/configmap-secret/managing-secret-using-kubectl/).

**By YAML files**\
Secrets can also be created using a secret yaml manifest. 

!!! note
    The string values assigned in the data fields of the secret should be base64-encoded. The containers expect a base64-encoded string to be passed from the secrets key-value pairs. The credentials will not work if the values passed are plain strings.

```yaml
# Example manifest for creating secret by using a yaml file
apiVersion: "v1"
kind: "Secret"
data:
  # The value of the key-value pair should be strictly base64-encoded
  username: <username>
  # The value of the key-value pair should be strictly base64-encoded
  password: <password>
metadata:
  labels:
  name: <secret-name>
  namespace: <namespace>
type: "Opaque"
```

#### 2. Reference the Secret

Once the secret is created inside the cluster, you can now reference them in their respective custom secret fields inside the `custom-values.yaml` under `security` section. For reference, refer to this [example](./optional_configure_credentials.md#configuring-credentials-from-secrets).

!!! note
    For Core Lightweight Third Party Authentication (LTPA) AND LDAP you can reference your secrets under `configuration.core` section of the Helm values.

#### 3. Check the Required Attributes in Secrets

There are multiple credentials used in HCL DX 9.5. Each application has different required attributes for credentials. If you want to use a secret to configure credentials for a specific application, check the data attributes of the secret that you are using. This is for the Helm chart to map and have those values passed or cascaded accordingly to each application. 

The username in the `Persistence DAM User Credential secret` must meet the [DAM PostgreSQL username requirements](#digital-asset-management-postgresql-usernames).

!!! note
    Helm validates the inputs and the deployment will not be applied if required attributes are not set properly in the custom secrets.

Here's a list of the required credential attributes for each application:

| Secrets | Helm Reference | Required Attributes | Application |
|-----------------------------------------------|--------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------|-------------------|
| Core WAS Credential secret | `security.core.customWasSecret` | `username` <br> `password` | Core |
| Core WPS Credential secret | `security.core.customWpsSecret` | `username`  <br> `password` | Core |
| Core Config Wizard Credential secret | `security.core.customConfigWizardSecret` | `username`  <br> `password` | Core (Config Wizard) |
| Core LDAP Credential secret | `configuration.core.ldap.customLdapSecret` | `bindUser` <br> `bindPassword` | Core |
| [Core LTPA Credential secret](./optional_configure_ltpa_key.md) | `configuration.core.ltpa.customLtpaSecret` | `ltpa.version` <br> `ltpa.realm` <br> `ltpa.desKey` <br> `ltpa.privateKey` <br> `ltpa.publicKey` <br> `ltpa.password` | Core |
| Core Content AI Secret | `security.core.customContentAISecret` | `apiKey` | Core |
| DAM Plugin Google Vision Credential secret | `security.damPluginGoogleVision.customDamGoogleVisionSecret` | `authenticationKey` <br> `apiKey` | DAM Google Vision |
| DAM Plugin Kaltura Credential secret | `security.damPluginKaltura.customDamKalturaSecret` | `authenticationKey` <br> `secretKey` | DAM Kaltura |
| Persistence Connection Pool Credential secret | `security.persistence.customConnectionPoolSecret` | `username` <br> `password` | Persistence |
| Persistence DAM User Credential secret | `security.digitalAssetManagement.customDamSecret` | `username`  <br> `password` | DAM |
| Persistence Replication Credential secret | `security.digitalAssetManagement.customReplicationSecret` | `username`  <br> `password` | DAM |
| Persistence User Credential secret | `security.digitalAssetManagement.customDBSecret` | `username`  <br> `password` | DAM |
| Image Processor Credential secret | `security.imageProcessor.customImageProcessorSecret` | `authenticationKey` | Image Processor |
| License Manager Credential secret | `security.licenseManager.customLicenseManagerSecret` | `username`  <br> `password` | License Manager |
| Open LDAP Credential secret | `security.openLdap.customLdapSecret` | `username`  <br> `password` | Open LDAP         |
| Remote Search WAS Credential secret | `security.remoteSearch.customWasSecret` | `username` <br> `password` | Remote Search |

**Core WAS Credential secret**
```yaml
apiVersion: "v1"
kind: "Secret"
data:
  # Required attribute
  username: <username>
  # Required attribute
  password: <password>
metadata:
  labels:
  name: sample-was-secret
  namespace: <namespace>
type: "Opaque"
```

**Core WPS Credential secret**
```yaml
apiVersion: "v1"
kind: "Secret"
data:
  # Required attribute
  username: <username>
  # Required attribute
  password: <password>
metadata:
  labels:
  name: sample-wps-secret
  namespace: <namespace>
type: "Opaque"
```

**Core Config Wizard Credential secret**
```yaml
apiVersion: "v1"
kind: "Secret"
data:
  # Required attribute
  username: <username>
  # Required attribute
  password: <password>
metadata:
  labels:
  name: sample-config-wizard-secret
  namespace: <namespace>
type: "Opaque"
```

**Core LDAP Credential secret**
```yaml
apiVersion: "v1"
kind: "Secret"
data:
  # Required attribute
  bindUser: <bindUser>
  # Required attribute
  bindPassword: <bindPassword>
metadata:
  labels:
  name: sample-core-ldap-secret
  namespace: <namespace>
type: "Opaque"
```

**Core LTPA Credential secret**

For details about configuring and generating LTPA, refer to [LTPA Configuration](./optional_configure_ltpa_key.md).

```yaml
apiVersion: "v1"
kind: "Secret"
data:
  # Required attribute
  "ltpa.version": <version>
  # Required attribute
  "ltpa.realm": <realm>
  # Required attribute
  "ltpa.desKey": <desKey>
  # Required attribute
  "ltpa.privateKey": <privateKey>
  # Required attribute
  "ltpa.publicKey": <publicKey>
  # Required attribute
  "ltpa.password": <password>
metadata:
  labels:
  name: sample-core-ltpa-secret
  namespace: <namespace>
type: "Opaque"
```

**Core Content AI Secret**
```yaml
apiVersion: "v1"
kind: "Secret"
data:
  # Required attribute
  apiKey: <apiKey>
metadata:
  labels:
  name: sample-core-content-ai-secret
  namespace: <namespace>
type: "Opaque"
```

**DAM Plugin Google Vision Credential secret**
```yaml
apiVersion: "v1"
kind: "Secret"
data:
  # Required attribute
  authenticationKey: <authenticationKey>
  # Required attribute
  apiKey: <apiKey>
metadata:
  labels:
  name: sample-google-vision-secret
  namespace: <namespace>
type: "Opaque"
```

**DAM Plugin Kaltura Credential secret**
```yaml
apiVersion: "v1"
kind: "Secret"
data:
  # Required attribute
  authenticationKey: <authenticationKey>
  # Required attribute
  secretKey: <secretKey>
metadata:
  labels:
  name: sample-kaltura-secret
  namespace: <namespace>
type: "Opaque"
```

**Persistence Connection Pool Credential secret**
```yaml
apiVersion: "v1"
kind: "Secret"
data:
  # Required attribute
  username: <username>
  # Required attribute
  password: <password>
metadata:
  labels:
  name: sample-connection-pool-secret
  namespace: <namespace>
type: "Opaque"
```

**Persistence DAM User Credential secret**
```yaml
apiVersion: "v1"
kind: "Secret"
data:
  # Required attribute. Must meet the DAM PostgreSQL username requirements documented above.
  username: <username>
  # Required attribute
  password: <password>
metadata:
  labels:
  name: sample-dam-user-secret
  namespace: <namespace>
type: "Opaque"
```

**Persistence Replication Credential secret**
```yaml
apiVersion: "v1"
kind: "Secret"
data:
  # Required attribute
  username: <username>
  # Required attribute
  password: <password>
metadata:
  labels:
  name: sample-replication-secret
  namespace: <namespace>
type: "Opaque"
```

**Persistence User Credential secret**
```yaml
apiVersion: "v1"
kind: "Secret"
data:
  # Required attribute
  username: <username>
  # Required attribute
  password: <password>
metadata:
  labels:
  name: sample-replication-secret
  namespace: <namespace>
type: "Opaque"
```

**Image Processor Credential secret**
```yaml
apiVersion: "v1"
kind: "Secret"
data:
  # Required attribute
  authenticationKey: <authenticationKey>
metadata:
  labels:
  name: sample-kaltura-secret
  namespace: <namespace>
type: "Opaque"
```

**License Manager Credential secret**
```yaml
apiVersion: "v1"
kind: "Secret"
data:
  # Required attribute
  username: <username>
  # Required attribute
  password: <password>
metadata:
  labels:
  name: sample-license-manager-secret
  namespace: <namespace>
type: "Opaque"
```

**Open LDAP Credential secret**
```yaml
apiVersion: "v1"
kind: "Secret"
data:
  # Required attribute
  username: <username>
  # Required attribute
  password: <password>
metadata:
  labels:
  name: sample-open-ldap-secret
  namespace: <namespace>
type: "Opaque"
```

**Remote Search WAS Credential secret**
```yaml
apiVersion: "v1"
kind: "Secret"
data:
  # Required attribute
  username: <username>
  # Required attribute
  password: <password>
metadata:
  labels:
  name: sample-remote-search-was-secret
  namespace: <namespace>
type: "Opaque"
```
