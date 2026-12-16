# DX Helm values updates

This page summarizes Helm values updates across DX releases. Each table below details changes introduced in a specific release, including added properties, removed properties, and properties with changed defaults. Use this as a reference when upgrading to ensure compatibility and to guide configuration updates.

!!!note
    For more information on the keys described in this page, including their possible values and usage, refer to the downloadable sample `values.yaml` in [Prepare Configuration - The default HCL DX 9.5 `values.yaml` file](../deployment/install/container/helm_deployment/preparation/mandatory_tasks/prepare_configuration.md#the-default-hcl-dx-95-valuesyaml-file).

### CF240

**Added Keys:**

| Key | Default Value |
|-----|---------------|
| networking.haproxy.sslDefaultBindCurves | "" | <!-- Commit: 36516a04, Author: Manish Kumar, Date: 2026-12-04 -->
| configuration.core.customConfigMaps | {} | <!-- Commit: 540d3ac0, Author: Ronald Angelo Reyes, Date: 2026-10-28 -->
| configuration.core.customSecrets | {} | <!-- Commit: 540d3ac0, Author: Ronald Angelo Reyes, Date: 2026-10-28 -->
| configuration.webEngine.customConfigMaps | {} | <!-- Commit: 540d3ac0, Author: Ronald Angelo Reyes, Date: 2026-10-28 -->
| configuration.webEngine.ltpa.autoProvision | true | <!-- Commit: 0449b4e6, Author: Neelkanth Patel, Date: 2026-12-03 -->
| global.disableHelmLookupFunctions | false | <!-- Commit: 076afbfb, Author: Salvador Pio Alonday, Date: 2026-10-26 -->

**Removed Keys:**

| Key |
|-----|
| configuration.webEngine.customDbTypePropertiesSecret | 
| configuration.webEngine.dbTypeProperties.derby.DbDriver | 
| configuration.webEngine.dbTypeProperties.derby.DbLibrary | 
| configuration.webEngine.dbTypeProperties.derby.JdbcProviderName | 
| configuration.webEngine.dbTypeProperties.db2.DbDriver | 
| configuration.webEngine.dbTypeProperties.db2.DbLibrary | 
| configuration.webEngine.dbTypeProperties.db2.JdbcProviderName | 

**Changed Values:**

None

### CF239

**Added Keys:**

| Key | Default Value |
|-----|---------------|
| configuration.searchMiddleware.adminUI.enabled | false | <!-- Commit: dc08172f, Author: Kristine Gazeline Apalla, Date: 2026-09-24 -->
| configuration.webEngine.propertiesFilesAdditions | {} | <!-- Commit: 1e217300, Author: Niki Phon, Date: 2026-09-28 -->

**Removed Keys:**

| Key |
|-----|
| incubator.configuration.searchMiddleware.adminUI.enabled | 

**Changed Values:**

None

### CF238

**Added Keys:**

| Key | Default Value |
|-----|---------------|
| configuration.digitalAssetManagement.defaultView | grid | <!-- Commit: 38c9c781, Author: ANANDVARDHANCHILUMULA, Date: 2026-07-20 -->
| configuration.digitalAssetManagement.verifySubscriberHeartbeatIntervalTimeInMinutes | 10 | <!-- Commit: b451e054, Author: rakeshbutham5, Date: 2026-08-20 -->
| configuration.webEngine.wcmApiV3Enabled | true | <!-- Commit: 50f79f88, Author: Neelkanth Patel, Date: 2026-08-17 -->
| incubator.configuration.coreEditor.enabled | true | <!-- Commit: 367d0028, Author: Cedric Jastine Marcelino, Date: 2026-08-04 -->
| incubator.configuration.coreEditor.default | false | <!-- Commit: 1b03ca76, Author: Cedric Jastine Marcelino, Date: 2026-08-17 -->
| incubator.configuration.searchMiddleware.adminUI.enabled | false | <!-- Commit: aaa90b04, Author: Kristine Gazeline Apalla, Date: 2026-07-17 -->

**Removed Keys:**

| Key |
|-----|
| incubator.configuration.webEngine.wcmApiV3Enabled | 

**Changed Values:**

| Key | Old Value | New Value |
|-----|-----------|-----------|
| security.openLdap.ldapPassword | p0rtal4u | "" | <!-- Commit: 3db4dd0a, Author: Mary Dooley, Date: 2026-07-13 -->

### CF237

**Added Keys:**

| Key | Default Value |
|-----|---------------|
| automountServiceAccountToken.contentComposer | null | <!-- Commit: 2256b471, Author: chestlynne-macabale, Date: 2026-06-30 -->
| automountServiceAccountToken.core | null | <!-- Commit: 2256b471, Author: chestlynne-macabale, Date: 2026-06-30 -->
| automountServiceAccountToken.damPluginGoogleVision | null | <!-- Commit: 2256b471, Author: chestlynne-macabale, Date: 2026-06-30 -->
| automountServiceAccountToken.digitalAssetManagement | null | <!-- Commit: 2256b471, Author: chestlynne-macabale, Date: 2026-06-30 -->
| automountServiceAccountToken.imageProcessor | null | <!-- Commit: 2256b471, Author: chestlynne-macabale, Date: 2026-06-30 -->
| automountServiceAccountToken.openLdap | null | <!-- Commit: 2256b471, Author: chestlynne-macabale, Date: 2026-06-30 -->
| automountServiceAccountToken.persistenceConnectionPool | null | <!-- Commit: 2256b471, Author: chestlynne-macabale, Date: 2026-06-30 -->
| automountServiceAccountToken.persistenceNode | null | <!-- Commit: 2256b471, Author: chestlynne-macabale, Date: 2026-06-30 -->
| automountServiceAccountToken.remoteSearch | null | <!-- Commit: 2256b471, Author: chestlynne-macabale, Date: 2026-06-30 -->
| automountServiceAccountToken.ringApi | null | <!-- Commit: 2256b471, Author: chestlynne-macabale, Date: 2026-06-30 -->
| automountServiceAccountToken.runtimeController | null | <!-- Commit: 2256b471, Author: chestlynne-macabale, Date: 2026-06-30 -->
| automountServiceAccountToken.haproxy | null | <!-- Commit: 2256b471, Author: chestlynne-macabale, Date: 2026-06-30 -->
| automountServiceAccountToken.licenseManager | null | <!-- Commit: 2256b471, Author: chestlynne-macabale, Date: 2026-06-30 -->
| automountServiceAccountToken.damPluginKaltura | null | <!-- Commit: 2256b471, Author: chestlynne-macabale, Date: 2026-06-30 -->
| automountServiceAccountToken.webEngine | null | <!-- Commit: 2256b471, Author: chestlynne-macabale, Date: 2026-06-30 -->
| configuration.runtimeController.projectedServiceAccountToken.enabled | false | <!-- Commit: 2256b471, Author: chestlynne-macabale, Date: 2026-06-30 -->
| configuration.runtimeController.projectedServiceAccountToken.audience | "" | <!-- Commit: 2256b471, Author: chestlynne-macabale, Date: 2026-06-30 -->
| configuration.runtimeController.projectedServiceAccountToken.expirationSeconds | 3600 | <!-- Commit: 2256b471, Author: chestlynne-macabale, Date: 2026-06-30 -->
| configuration.searchMiddleware.searchReleaseName | dx-search | <!-- Commit: 39eab526, Author: Priyanshu Dubey, Date: 2026-07-07 -->
| configuration.webEngine.db2HadrMaxRetries | 20 | <!-- Commit: 1d0d37ed, Author: Priyanka Priya, Date: 2026-05-14 -->
| configuration.webEngine.db2HadrRetryInterval | 5 | <!-- Commit: 1d0d37ed, Author: Priyanka Priya, Date: 2026-05-14 -->
| incubator.configuration.webEngine.wcmApiV3Enabled | false | <!-- Commit: f3b480ca, Author: Neelkanth Patel, Date: 2026-07-23 -->

**Removed Keys:**

| Key |
|-----|
| networking.dxIqIntegratorMaxReplicas | 
| incubator.configuration.digitalAssetManagement.renderNewUI | 
| incubator.configuration.digitalAssetManagement.enableRootCollectionSort | 
| incubator.configuration.digitalAssetManagement.enableSoftDelete | 

**Changed Values:**

| Key | Old Value | New Value |
|-----|-----------|-----------|
| security.digitalAssetManagement.dbPassword | d1gitalExperience | "" | <!-- Commit: 71dcec8c, Author: rakeshbutham5, Date: 2026-06-22 -->
| security.digitalAssetManagement.replicationPassword | d1gitalExperience | "" | <!-- Commit: 71dcec8c, Author: rakeshbutham5, Date: 2026-06-22 -->
| security.digitalAssetManagement.damPassword | 1234 | "" | <!-- Commit: 71dcec8c, Author: rakeshbutham5, Date: 2026-06-22 -->
| security.persistence.connectionPoolPassword | adminpassword | "" | <!-- Commit: 71dcec8c, Author: rakeshbutham5, Date: 2026-06-22 -->
| configuration.searchMiddleware.pushAdminPassword | adminpush | "" | <!-- Commit: 64d9e83b, Author: Priyanshu Dubey, Date: 2026-06-21 -->

### CF236

**Added Keys:**

| Key | Default Value |
|-----|---------------|
| openTelemetry.enabled | false | <!-- Commit: 108159d8, Author: srinath.tr@hcl.com, Date: 2026-05-06 -->
| openTelemetry.collector.exportUrl | "" | <!-- Commit: 108159d8, Author: srinath.tr@hcl.com, Date: 2026-05-06 -->
| openTelemetry.collector.protocol | http/protobuf | <!-- Commit: 108159d8, Author: srinath.tr@hcl.com, Date: 2026-05-06 -->
| openTelemetry.service.name | "" | <!-- Commit: 108159d8, Author: srinath.tr@hcl.com, Date: 2026-05-06 -->
| openTelemetry.service.namespace | "" | <!-- Commit: 108159d8, Author: srinath.tr@hcl.com, Date: 2026-05-06 -->
| openTelemetry.logging.default | info | <!-- Commit: 108159d8, Author: srinath.tr@hcl.com, Date: 2026-05-06 -->
| openTelemetry.logging.services.core | info | <!-- Commit: 108159d8, Author: srinath.tr@hcl.com, Date: 2026-05-06 -->
| openTelemetry.logging.services.contentComposer | info | <!-- Commit: 108159d8, Author: srinath.tr@hcl.com, Date: 2026-05-06 -->
| openTelemetry.logging.services.digitalAssetManagement | info | <!-- Commit: 108159d8, Author: srinath.tr@hcl.com, Date: 2026-05-06 -->
| openTelemetry.logging.services.imageProcessor | info | <!-- Commit: 108159d8, Author: srinath.tr@hcl.com, Date: 2026-05-06 -->
| openTelemetry.logging.services.licenseManager | info | <!-- Commit: 108159d8, Author: srinath.tr@hcl.com, Date: 2026-05-06 -->
| openTelemetry.logging.services.openLdap | info | <!-- Commit: 108159d8, Author: srinath.tr@hcl.com, Date: 2026-05-06 -->
| openTelemetry.logging.services.persistence | info | <!-- Commit: 108159d8, Author: srinath.tr@hcl.com, Date: 2026-05-06 -->
| openTelemetry.logging.services.remoteSearch | info | <!-- Commit: 108159d8, Author: srinath.tr@hcl.com, Date: 2026-05-06 -->
| openTelemetry.logging.services.ringApi | info | <!-- Commit: 108159d8, Author: srinath.tr@hcl.com, Date: 2026-05-06 -->
| openTelemetry.logging.services.runtimeController | info | <!-- Commit: 108159d8, Author: srinath.tr@hcl.com, Date: 2026-05-06 -->
| openTelemetry.logging.services.webEngine | info | <!-- Commit: 108159d8, Author: srinath.tr@hcl.com, Date: 2026-05-06 -->
| openTelemetry.debug.enabled | false | <!-- Commit: 108159d8, Author: srinath.tr@hcl.com, Date: 2026-05-06 -->
| networking.dxIqService | "" | <!-- Commit: 39d8f73f, Author: Anamika Singh, Date: 2026-05-14 -->
| networking.dxIqIntegratorMaxReplicas | 3 | <!-- Commit: 28c5ead4, Author: rubyann.matias@hcl.com, Date: 2026-06-03 -->
| security.iq.dbUser | dx_iq_db_user | <!-- Commit: f678f4f5, Author: Anamika Singh, Date: 2026-05-14 -->
| security.iq.dbPassword | d1gitalExperience | <!-- Commit: f678f4f5, Author: Anamika Singh, Date: 2026-05-14 -->
| security.iq.customDbSecret | "" | <!-- Commit: f678f4f5, Author: Anamika Singh, Date: 2026-05-14 -->
| configuration.webEngine.db2HadrEnabled | false | <!-- Commit: e5fb3f60, Author: jagadishramac.bhagw@hcl.com, Date: 2026-03-17 -->
| configuration.webEngine.db2HadrStandbyHost | "" | <!-- Commit: 9cea6eeb, Author: jagadishramac.bhagw@hcl.com, Date: 2026-04-15 -->
| configuration.webEngine.db2HadrStandbyPort | 50000 | <!-- Commit: 9cea6eeb, Author: jagadishramac.bhagw@hcl.com, Date: 2026-04-15 -->
| configuration.webEngine.ldap.sslEnabled | false | <!-- Commit: beeb9294, Author: Neelkanth Patel, Date: 2026-05-03 -->
| configuration.webEngine.ldap.recursiveSearch | false | <!-- Commit: beeb9294, Author: Neelkanth Patel, Date: 2026-05-03 -->

**Removed Keys:**

| Key |
|-----|
| incubator.openTelemetry.enabled | 
| incubator.openTelemetry.collector.exportUrl | 
| incubator.openTelemetry.collector.protocol | 
| incubator.openTelemetry.service.name | 
| incubator.openTelemetry.service.namespace | 
| incubator.openTelemetry.logging.default | 
| incubator.openTelemetry.logging.services.core | 
| incubator.openTelemetry.logging.services.contentComposer | 
| incubator.openTelemetry.logging.services.digitalAssetManagement | 
| incubator.openTelemetry.logging.services.imageProcessor | 
| incubator.openTelemetry.logging.services.licenseManager | 
| incubator.openTelemetry.logging.services.openLdap | 
| incubator.openTelemetry.logging.services.persistence | 
| incubator.openTelemetry.logging.services.remoteSearch | 
| incubator.openTelemetry.logging.services.ringApi | 
| incubator.openTelemetry.logging.services.runtimeController | 
| incubator.openTelemetry.logging.services.webEngine | 
| incubator.openTelemetry.debug.enabled | 
| incubator.security.iq.dbUser | 
| incubator.security.iq.dbPassword | 
| incubator.security.iq.customDbSecret | 
| incubator.configuration.cecv2.enabled | 
| incubator.configuration.cecv2.enableAssets | 
| incubator.configuration.cecv2.skipAssetsUpdate | 
| incubator.networking.dxIqService | 

**Changed Values:**

None

### CF235

**Added Keys:**

| Key | Default Value |
|-----|---------------|
| networking.haproxy.allowedHosts | [] | <!-- Commit: 945792e9, Author: Kevin Hendel, Date: 2026-04-09 -->
| configuration.digitalAssetManagement.enableTrashAutoClearance | true | <!-- Commit: d4a768b2, Author: ANANDVARDHANCHILUMULA, Date: 2026-04-17 -->
| configuration.digitalAssetManagement.trashClearanceTimeInDays | 30 | <!-- Commit: d4a768b2, Author: ANANDVARDHANCHILUMULA, Date: 2026-04-17 -->
| configuration.digitalAssetManagement.trashClearanceHeartbeatInMinutes | 60 | <!-- Commit: d4a768b2, Author: ANANDVARDHANCHILUMULA, Date: 2026-04-17 -->
| incubator.networking.internalTlsTraffic.enabled | false | <!-- Commit: e1001703, Author: Manish Kumar, Date: 2026-03-18 -->
| incubator.networking.internalTlsTraffic.tlsCertSecret | dx-tls-cert | <!-- Commit: be00c32f, Author: Manish Kumar, Date: 2026-03-16 -->

**Removed Keys:**

| Key |
|-----|
| incubator.configuration.digitalAssetManagement.enableTrashAutoClearance |
| incubator.configuration.digitalAssetManagement.trashClearanceTimeInDays |
| incubator.configuration.digitalAssetManagement.trashClearanceHeartbeatInMinutes |

**Changed Values:**

| Key | Old Value | New Value |
|-----|-----------|-----------|
| applications.dxPicker | true | false | <!-- Commit: 160ff26f, Author: Jan Carlo Cardama, Date: 2026-03-19 -->
| configuration.digitalAssetManagement.pluginsConfiguration.image-processor.url | http://RELEASE_NAME-image-processor:DAM_HTTP_PORT/dx/api/image-processor/v1/plugin | INTERNAL_APP_PROTOCOL://RELEASE_NAME-image-processor:DAM_HTTP_PORT/dx/api/image-processor/v1/plugin | <!-- Commit: a98bf849, Author: Kevin Hendel, Date: 2026-04-07 -->
| configuration.digitalAssetManagement.pluginsConfiguration.image-processor.callBackHost | http://RELEASE_NAME-digital-asset-management:DAM_HTTP_PORT | INTERNAL_APP_PROTOCOL://RELEASE_NAME-digital-asset-management:DAM_HTTP_PORT | <!-- Commit: a98bf849, Author: Kevin Hendel, Date: 2026-04-07 -->
| configuration.digitalAssetManagement.pluginsConfiguration.kaltura-plugin.url | http://RELEASE_NAME-dam-plugin-kaltura:DAM_HTTP_PORT/dx/api/kaltura/v1/plugin | INTERNAL_APP_PROTOCOL://RELEASE_NAME-dam-plugin-kaltura:DAM_HTTP_PORT/dx/api/kaltura/v1/plugin | <!-- Commit: a98bf849, Author: Kevin Hendel, Date: 2026-04-07 -->
| configuration.digitalAssetManagement.pluginsConfiguration.kaltura-plugin.callBackHost | http://RELEASE_NAME-digital-asset-management:DAM_HTTP_PORT | INTERNAL_APP_PROTOCOL://RELEASE_NAME-digital-asset-management:DAM_HTTP_PORT | <!-- Commit: a98bf849, Author: Kevin Hendel, Date: 2026-04-07 -->
| configuration.digitalAssetManagement.pluginsConfiguration.google-vision.url | http://RELEASE_NAME-dam-plugin-google-vision:DAM_HTTP_PORT/dx/api/google-vision/v1/googleVisionAI | INTERNAL_APP_PROTOCOL://RELEASE_NAME-dam-plugin-google-vision:DAM_HTTP_PORT/dx/api/google-vision/v1/googleVisionAI | <!-- Commit: a98bf849, Author: Kevin Hendel, Date: 2026-04-07 -->
| configuration.digitalAssetManagement.pluginsConfiguration.google-vision.callBackHost | http://RELEASE_NAME-digital-asset-management:DAM_HTTP_PORT | INTERNAL_APP_PROTOCOL://RELEASE_NAME-digital-asset-management:DAM_HTTP_PORT | <!-- Commit: a98bf849, Author: Kevin Hendel, Date: 2026-04-07 -->
| incubator.configuration.digitalAssetManagement.enableSoftDelete | false | true | <!-- Commit: e20969ae, Author: butham-rakesh, Date: 2026-03-27 -->

### CF234

**Added Keys:**

| Key | Default Value |
|-----|---------------|
| volumes.persistenceNode.sharedmemorymount.sizeLimit | 64Mi | <!-- Commit: 04b54adc, Author: Jenny Bethea, Date: 2025-12-17 -->
| networking.addon.ringApi.caTrustSecret | "" | <!-- Commit: 9bf70745, Author: Jack Derbyshire, Date: 2025-09-25 -->
| networking.haproxy.customHeader | [] | <!-- Commit: 0d0efbeb, Author: Kevin Hendel, Date: 2025-08-25 -->
| networking.haproxy.deleteHeader | [] | <!-- Commit: 0d0efbeb, Author: Kevin Hendel, Date: 2025-08-25 -->
| networking.haproxy.sslDefaultBindCiphers | "" | <!-- Commit: 263d4cbb, Author: Manish Kumar, Date: 2026-01-09 -->
| networking.haproxy.sslDefaultBindCiphersuites | "" | <!-- Commit: 263d4cbb, Author: Manish Kumar, Date: 2026-01-09 -->
| networking.haproxy.sslDefaultBindOptions | [] | <!-- Commit: 263d4cbb, Author: Manish Kumar, Date: 2026-01-09 -->
| security.webEngine.webEngineAdminGroup | wpsadmins | <!-- Commit: 2bc91385, Author: Neelkanth Patel, Date: 2026-02-08 -->
| security.webEngine.basicRegistry.enabled | true | <!-- Commit: 2bc91385, Author: Neelkanth Patel, Date: 2026-02-08 -->
| security.webEngine.basicRegistry.realm | defaultWIMFileBasedRealm | <!-- Commit: 2bc91385, Author: Neelkanth Patel, Date: 2026-02-08 -->
| probes.core.readinessProbe.customProbeURL | "" | <!-- Commit: 21b45e19, Author: Kevin Hendel, Date: 2025-11-10 -->
| probes.core.startupProbe.customProbeURL | "" | <!-- Commit: 21b45e19, Author: Kevin Hendel, Date: 2025-11-10 -->
| configuration.core.invalidationDomain | RELEASE | <!-- Commit: ac247961, Author: Alex Lang, Date: 2025-09-03 -->
| configuration.digitalAssetManagement.newDbManagement | false | <!-- Commit: 6a54ffb2, Author: Philipp Milich, Date: 2025-10-08 -->
| configuration.digitalAssetManagement.defaultCollectionFetchLimit | 100 | <!-- Commit: 8bde0e11, Author: Ramachandran Mani, Date: 2026-01-21 -->
| configuration.searchMiddleware.damIndexing | true | <!-- Commit: 3fcb5eee, Author: Kristine Gazeline Apalla, Date: 2026-02-03 -->
| configuration.persistence.databaseName | dxmediadb | <!-- Commit: 216d4458, Author: Ramachandran Mani, Date: 2025-10-17 -->
| configuration.persistence.ssl | false | <!-- Commit: a31b4597, Author: Ramachandran Mani, Date: 2025-04-24 -->
| incubator.enableConfigurationSharing | false | <!-- Commit: 9ec286b5, Author: Alina Thomas, Date: 2025-09-09 -->
| incubator.consumeSharedConfigs | [] | <!-- Commit: 6d929ed2, Author: Kevin Hendel, Date: 2025-12-24 -->
| incubator.openTelemetry.enabled | false | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.collector.exportUrl | "" | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.collector.protocol | http/protobuf | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.service.name | "" | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.service.namespace | "" | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.default | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.services.core | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.services.contentComposer | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.services.digitalAssetManagement | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.services.imageProcessor | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.services.licenseManager | info | <!-- Commit: 1866b422, Author: srinath.tr@hcl.com, Date: 2025-12-05 -->
| incubator.openTelemetry.logging.services.openLdap | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.services.persistence | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.services.remoteSearch | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.services.ringApi | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.services.runtimeController | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.services.webEngine | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.debug.enabled | false | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.networking.dxIqService | "" | <!-- Commit: 94692859, Author: Harshith, Date: 2025-10-30 -->
| incubator.security.iq.dbUser | dx_iq_db_user | <!-- Commit: d2f61098, Author: rubyann.matias@hcl.com, Date: 2026-01-07 -->
| incubator.security.iq.dbPassword | d1gitalExperience | <!-- Commit: e2d97aae, Author: rubyann.matias@hcl.com, Date: 2026-01-06 -->
| incubator.security.iq.customDbSecret | "" | <!-- Commit: e2d97aae, Author: rubyann.matias@hcl.com, Date: 2026-01-06 -->
| incubator.configuration.persistence.dbInitByDam | true | <!-- Commit: 94c17a45, Author: Ramachandran Mani, Date: 2025-07-14 -->
| incubator.configuration.blueprint.enableAssets | true | <!-- Commit: 10ca0fe6, Author: Debendra Panigrahi, Date: 2025-11-03 -->
| incubator.configuration.blueprint.enableNexHaven | true | <!-- Commit: 10ca0fe6, Author: Debendra Panigrahi, Date: 2025-11-03 -->
| incubator.configuration.blueprint.skipAssetsUpdate | false | <!-- Commit: 10ca0fe6, Author: Debendra Panigrahi, Date: 2025-11-03 -->
| incubator.configuration.blueprint.skipNexHavenUpdate | false | <!-- Commit: 10ca0fe6, Author: Debendra Panigrahi, Date: 2025-11-03 -->
| incubator.configuration.cecv2.enabled | false | <!-- Commit: 78fd3198, Author: Kavitkar Harshal, Date: 2026-02-18 -->
| incubator.configuration.cecv2.enableAssets | false | <!-- Commit: 8fc0e0ae, Author: Kavitkar Harshal, Date: 2026-02-12 -->
| incubator.configuration.cecv2.skipAssetsUpdate | false | <!-- Commit: 8fc0e0ae, Author: Kavitkar Harshal, Date: 2026-02-12 -->
| incubator.configuration.webEngine.validatePostgresIntegrity | false | <!-- Commit: 1f081d3c, Author: Priyanka Priya, Date: 2026-01-12 -->
| incubator.configuration.digitalAssetManagement.enableTrashAutoClearance | false | <!-- Commit: 8cd86d4c, Author: ANANDVARDHANCHILUMULA, Date: 2025-12-22 -->
| incubator.configuration.digitalAssetManagement.trashClearanceTimeInDays | 30 | <!-- Commit: 8cd86d4c, Author: ANANDVARDHANCHILUMULA, Date: 2025-12-22 -->
| incubator.configuration.digitalAssetManagement.enableSoftDelete | false | <!-- Commit: 8cd86d4c, Author: ANANDVARDHANCHILUMULA, Date: 2025-12-22 -->
| incubator.configuration.digitalAssetManagement.trashClearanceHeartbeatInMinutes | 60 | <!-- Commit: 7da15046, Author: butham-rakesh, Date: 2026-01-21 -->

**Removed Keys:**

| Key |
|-----|
| hclFlexnetID | 
| hclFlexnetURL | 
| networking.licenseCertSecret | 
| security.licenseManager.licenseManagerUser | 
| security.licenseManager.licenseManagerPassword | 
| security.licenseManager.customLicenseManagerSecret | 
| security.licenseManager.customFlexnetLicenseManagerPrivateKeySecret | 
| configuration.digitalAssetManagement.enableAssetMoveRename | 
| configuration.digitalAssetManagement.enableCollectionMove | 
| configuration.licenseManager.licenseServerId | 
| configuration.licenseManager.licenseFeatureNameWithVersion | 

**Changed Values:**

| Key | Old Value | New Value |
|-----|-----------|-----------|
| incubator.configuration.digitalAssetManagement.enableRootCollectionSort | false | true | <!-- Commit: 94c8da7a, Author: ankit-raj, Date: 2025-05-22 -->
| peopleservice.networking.contextRoot.api | dx/api/people/v1 | /dx/api/people/v1 | <!-- Commit: 93998581, Author: Vinayak Patil, Date: 2025-06-25 -->
| peopleservice.networking.contextRoot.ui | dx/ui/people | /dx/ui/people | <!-- Commit: 93998581, Author: Vinayak Patil, Date: 2025-06-25 -->

### CF233

**Added Keys:**

| Key | Default Value |
|-----|---------------|
| volumes.persistenceNode.sharedmemorymount.sizeLimit | 64Mi | <!-- Commit: 04b54adc, Author: Jenny Bethea, Date: 2025-12-17 -->
| networking.haproxy.sslDefaultBindCiphers | "" | <!-- Commit: 263d4cbb, Author: Manish Kumar, Date: 2026-01-09 -->
| networking.haproxy.sslDefaultBindCiphersuites | "" | <!-- Commit: 263d4cbb, Author: Manish Kumar, Date: 2026-01-09 -->
| networking.haproxy.sslDefaultBindOptions | [] | <!-- Commit: 263d4cbb, Author: Manish Kumar, Date: 2026-01-09 -->
| configuration.digitalAssetManagement.defaultCollectionFetchLimit | 100 | <!-- Commit: 8bde0e11, Author: Ramachandran Mani, Date: 2026-01-21 -->
| configuration.searchMiddleware.damIndexing | true | <!-- Commit: 3fcb5eee, Author: Kristine Gazeline Apalla, Date: 2026-02-03 -->
| incubator.consumeSharedConfigs | [] | <!-- Commit: 6d929ed2, Author: Kevin Hendel, Date: 2025-12-24 -->
| incubator.openTelemetry.enabled | false | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.collector.exportUrl | "" | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.collector.protocol | http/protobuf | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.service.name | "" | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.service.namespace | "" | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.default | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.services.core | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.services.contentComposer | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.services.digitalAssetManagement | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.services.imageProcessor | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.services.licenseManager | info | <!-- Commit: 1866b422, Author: srinath.tr@hcl.com, Date: 2025-12-05 -->
| incubator.openTelemetry.logging.services.openLdap | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.services.persistence | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.services.remoteSearch | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.services.ringApi | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.services.runtimeController | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.logging.services.webEngine | info | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.openTelemetry.debug.enabled | false | <!-- Commit: d9b54d1a, Author: srinath.tr@hcl.com, Date: 2025-11-25 -->
| incubator.security.iq.dbUser | dx_iq_db_user | <!-- Commit: d2f61098, Author: rubyann.matias@hcl.com, Date: 2026-01-07 -->
| incubator.security.iq.dbPassword | d1gitalExperience | <!-- Commit: e2d97aae, Author: rubyann.matias@hcl.com, Date: 2026-01-06 -->
| incubator.security.iq.customDbSecret | "" | <!-- Commit: e2d97aae, Author: rubyann.matias@hcl.com, Date: 2026-01-06 -->
| incubator.configuration.digitalAssetManagement.enableTrashAutoClearance | false | <!-- Commit: 8cd86d4c, Author: ANANDVARDHANCHILUMULA, Date: 2025-12-22 -->
| incubator.configuration.digitalAssetManagement.trashClearanceTimeInDays | 30 | <!-- Commit: 8cd86d4c, Author: ANANDVARDHANCHILUMULA, Date: 2025-12-22 -->
| incubator.configuration.digitalAssetManagement.enableSoftDelete | false | <!-- Commit: 8cd86d4c, Author: ANANDVARDHANCHILUMULA, Date: 2025-12-22 -->
| incubator.configuration.digitalAssetManagement.trashClearanceHeartbeatInMinutes | 1440 | <!-- Commit: 8cd86d4c, Author: ANANDVARDHANCHILUMULA, Date: 2025-12-22 -->

**Removed Keys:**

| Key |
|-----|
| incubator.configuration.searchMiddleware.version | 
| incubator.configuration.searchMiddleware.contextRoot.api | 
| incubator.configuration.searchMiddleware.contextRoot.pickerUI | 

**Changed Values:**

None

### CF232

**Added Keys:**

| Key | Default Value |
|-----|---------------|
| networking.addon.ringApi.caTrustSecret | "" |
| probes.core.readinessProbe.customProbeURL | "" |
| probes.core.startupProbe.customProbeURL | "" |
| configuration.core.invalidationDomain | RELEASE |
| incubator.networking.dxIqService | "" |
| incubator.configuration.blueprint.enableAssets | true |
| incubator.configuration.blueprint.enableNexHaven | true |
| incubator.configuration.blueprint.skipAssetsUpdate | false |
| incubator.configuration.blueprint.skipNexHavenUpdate | false |

**Removed Keys:**

None

**Changed Values:**

None

### CF231

**Added Keys:**

| Key | Default Value |
|-----|---------------|
| configuration.digitalAssetManagement.newDbManagement | false |
| configuration.persistence.databaseName | dxmediadb |
| incubator.enableConfigurationSharing | false |

**Removed Keys:**

| Key |
|-----|
| configuration.digitalAssetManagement.enableAssetMoveRename |
| configuration.digitalAssetManagement.enableCollectionMove |
| incubator.configuration.digitalAssetManagement.newDbManagement |

**Changed Values:**

None

### CF230

**Added Keys:**

| Key | Default Value |
|-----|---------------|
| networking.haproxy.customHeader | [] |
| networking.haproxy.deleteHeader | [] |
| incubator.configuration.searchMiddleware.version | v2 |
| incubator.configuration.searchMiddleware.contextRoot.api | /dx/api/search |
| incubator.configuration.searchMiddleware.contextRoot.pickerUI | /dx/ui/search/picker |

**Removed Keys:**

None

**Changed Values:**

None

### CF229

**Added Keys:**

| Key | Default Value |
|-----|---------------|
| configuration.persistence.ssl | false |
| incubator.configuration.persistence.dbInitByDam | true |
| incubator.configuration.digitalAssetManagement.newDbManagement | false |

**Removed Keys:**

| Key |
|-----|
| hclFlexnetID |
| hclFlexnetURL |
| networking.licenseCertSecret |
| security.licenseManager.licenseManagerUser |
| security.licenseManager.licenseManagerPassword |
| security.licenseManager.customLicenseManagerSecret |
| security.licenseManager.customFlexnetLicenseManagerPrivateKeySecret |
| configuration.licenseManager.licenseServerId |
| configuration.licenseManager.licenseFeatureNameWithVersion |

**Changed Values:**

| Key | Old Value | New Value |
|-----|-----------|-----------|
| incubator.configuration.digitalAssetManagement.enableRootCollectionSort | false | true |
| peopleservice.networking.contextRoot.api | dx/api/people/v1 | /dx/api/people/v1 |
| peopleservice.networking.contextRoot.ui | dx/ui/people | /dx/ui/people |

### CF228

**Added Keys:**

| Key | Default Value |
|-----|---------------|
| networking.haproxy.affinityCookieDomain | [] |
| configuration.digitalAssetManagement.maxBulkUploadWithoutWarning | 100 |
| configuration.runtimeController.leaderElection.leaseExpiryTime | 15 |
| configuration.runtimeController.leaderElection.leasePollingTime | 5 |
| configuration.webEngine.transientUserRegistry.enabled | false |
| configuration.webEngine.wabEnabled | false |
| incubator.configuration.digitalAssetManagement.enableRootCollectionSort | false |

**Removed Keys:**

None

**Changed Values:**

| Key | Old Value | New Value |
|-----|-----------|-----------|
| probes.remoteSearch.readinessProbe.failureThreshold | 120 | 2 |
| probes.remoteSearch.readinessProbe.periodSeconds | 60 | 30 |
| configuration.licenseManager.licenseServerUri | - | https://api.hcltechsw.com |

### CF227

**Added Keys:**

| Key   | Default Value  |
|-------|----------------|
|   scaling.replicas.runtimeController | 1 |
|   networking.haproxy.alwaysEnableSessionAffinity   | false |
|   configuration.digitalAssetManagement.aclCacheTtl | 10 |
|   configuration.digitalAssetManagement.authCacheTtl  | 600  |
|   configuration.digitalAssetManagement.nodeRequestTimeoutInMinutes  | 15 |
|   incubator.configuration.dxPicker.renderPickerSearch  | false |

**Removed Keys:**

None

**Changed Values:**

| Key   | Old Value  | New Value  |
|-------|------------|------------|
| configuration.webEngine.dbTypeProperties.db2.DbLibrary | /opt/openliberty/wlp/usr/svrcfg/bin/db2jcc4.jar  | /opt/openliberty/wlp/usr/svrcfg/templates/jars/db2/db2jcc4.jar |

### CF226

**Added Keys:**

| Key   | Default Value  |
|-------|----------------|
|   configuration.digitalAssetManagement.allowEditorToCreateCollections | true  |
|   configuration.persistence.host   | "" |
|   configuration.webEngine.customKeystoreSecrets | {} |
|   configuration.webEngine.customTruststoreSecrets  | {}  |
|   peopleservice.configuration.search.middleware.enabled   | false |
|   peopleservice.configuration.search.contentSourceId    | "" |

**Removed Keys:**

None

**Changed Values:**

| Key   | Old Value  | New Value  |
|-------|------------|------------|
| logging.damPluginGoogleVision.level.0  | api:server-v0:*=info  | api:server-v1:*=info |
| logging.damPluginKaltura.level.0  | api:server-v0:*=info  | api:server-v1:*=info |
| configuration.digitalAssetManagement.pluginsConfiguration.kaltura-plugin.url  | http://RELEASE_NAME-dam-plugin-kaltura:DAM_HTTP_PORT/dx/api/kaltura/v0/plugin  | http://RELEASE_NAME-dam-plugin-kaltura:DAM_HTTP_PORT/dx/api/kaltura/v1/plugin |
| configuration.digitalAssetManagement.pluginsConfiguration.google-vision.url | http://RELEASE_NAME-dam-plugin-google-vision:DAM_HTTP_PORT/dx/api/google-vision/v0/googleVisionAI  | http://RELEASE_NAME-dam-plugin-google-vision:DAM_HTTP_PORT/dx/api/google-vision/v1/googleVisionAI |

### CF225

**Added Keys:**

| Key   | Default Value  |
|-------|----------------|
|   volumes.webEngine.customPVCs    |       []         |
|   probes.core.livenessProbe.customProbeURL    | "" |
|   configuration.licenseManager.customMhsDeploymentKeySecret    | "" |
|   configuration.licenseManager.mhsDeploymentKey   | ""   |
|   global.serviceAccountName    | ""    |

**Removed Keys:**

None

**Changed Values:**

None

### CF224

**Added Keys:**

| Key   | Default Value  |
|-------|----------------|
|   hostAliases.contentComposer   |       []         |
|   hostAliases.core   |       []         |
|   hostAliases.damPluginGoogleVision   |       []         |
|   hostAliases.digitalAssetManagement   |       []         |
|   hostAliases.imageProcessor   |       []         |
|   hostAliases.openLdap   |       []         |
|   hostAliases.persistenceNode   |       []         |
|   hostAliases.persistenceConnectionPool   |       []         |
|   hostAliases.remoteSearch   |       []         |
|   hostAliases.ringApi   |       []         |
|   hostAliases.runtimeController   |       []         |
|   hostAliases.haproxy   |       []         |
|   hostAliases.licenseManager   |       []         |
|   hostAliases.damPluginKaltura   |       []         |
|   hostAliases.webEngine   |       []         |
|   peopleservice.enabled   |  false  |
|   peopleservice.configuration.production   | true  |
|   peopleservice.configuration.authStrategy   |  "DX"   |
|   peopleservice.integration.dx   |  true   |
|   peopleservice.configuration.dx.sessionCookieName   | "JSESSIONID"  |
|   peopleservice.configuration.dx.userValidationEndpoint | "/auth/validate"  |
|   peopleservice.configuration.dx.currentUserAccessEndpoint   |  "/dxmyrest/access/current-user?resourceId=wps.USERS"  |
|   peopleservice.configuration.dx.userAccessPrivilegedRoles   |  "Administrator,Privileged User,Editor" |
|   peopleservice.configuration.dx.portletPageContextRoot   | "/wps/myportal/Practitioner/PeopleService" |
|   peopleservice.networking.ssl.enabled | true |
|   peopleservice.networking.host  | "" |
|   peopleservice.networking.contextRoot.api  | "dx/api/people/v1" |
|   peopleservice.networking.contextRoot.ui | "dx/ui/people" |
| images.tags.webEngine | "CF224_20241213-2134" |
| images.names.webEngine | "dx/webengine" |
| resources.webEngine.requests.cpu | "2000m" |
| resources.webEngine.requests.memory | "4096Mi" |
| resources.webEngine.limits.cpu | "4000m" |
| resources.webEngine.limits.memory | "6144Mi" |
| annotations.service.webEngine | [] |
| annotations.pod.webEngine | [] |
| labels.service.webEngine | [] |
| labels.pod.webEngine | [] |
| scaling.replicas.webEngine | 1 |
| scaling.horizontalPodAutoScaler.webEngine.enabled | false|
| scaling.horizontalPodAutoScaler.webEngine.minReplicas | 1|
| scaling.horizontalPodAutoScaler.webEngine.maxReplicas | 3|
| scaling.horizontalPodAutoScaler.webEngine.targetCPUUtilizationPercentage | 75|
|scaling.horizontalPodAutoScaler.webEngine.targetMemoryUtilizationPercentage | 80|
| nodeSelector.webEngine | "" |
| affinity.webEngine | "" |
| nodeName.webEngine | "" |
| tolerations.webEngine | "" |
| topologySpreadConstraints.webEngine | "" |
| volumes.webEngine.customization.storageClassName | manual |
| volumes.webEngine.customization.requests.storage | 500Mi |
| volumes.webEngine.customization.selector | "" |
| volumes.webEngine.customization.volumeName | "" |
| volumes.log.storageClassName | manual |
| volumes.log.requests.storage | 250Mi |
| volumes.log.selector | "" |
| volumes.log.volumeName | "" |
| applications.webEngine | false |
| networking.webEngine.host | "" |
| networking.webEngine.port | "" |
| networking.webEngine.ssl | true |
| networking.webEngine.contextRoot | wps |
| networking.webEngine.personalizedHome | myportal |
| networking.webEngine.home | portal |
| networking.webEngine.cookieSameSiteAttribute | "" |
| networking.webEngine.cspFrameAncestorsEnabled | false |
| networking.webEngine.cspFrameAncestorsAllowedSourceURLs | [] |
| security.webEngine.webEngineUser | wpsadmin |
| security.webEngine.webEnginePassword | "" |
| security.webEngine.customWebEngineSecret | "" |
| security.webEngine.webEngineContentAIProviderAPIKey | "" |
| security.webEngine.customWebEngineContentAISecret | "" |
| probes.webEngine.livenessProbe.failureThreshold | 6 |
| probes.webEngine.livenessProbe.initialDelaySeconds | 30 |
| probes.webEngine.livenessProbe.periodSeconds | 10 |
| probes.webEngine.livenessProbe.successThreshold | 1 |
| probes.webEngine.livenessProbe.timeoutSeconds | 10 |
| probes.webEngine.readinessProbe.failureThreshold | 1 |
| probes.webEngine.readinessProbe.initialDelaySeconds | 30 |
| probes.webEngine.readinessProbe.periodSeconds | 10 |
| probes.webEngine.readinessProbe.successThreshold | 1 |
| probes.webEngine.readinessProbe.timeoutSeconds | 30 |
| probes.webEngine.startupProbe.failureThreshold | 360 |
| probes.webEngine.startupProbe.initialDelaySeconds | 30 |
| probes.webEngine.startupProbe.periodSeconds | 20 |
| probes.webEngine.startupProbe.successThreshold | 1 |
| probes.webEngine.startupProbe.timeoutSeconds | 10 |
| logging.webEngine.level | "*=info" |
| logging.webEngine.level | "com.ibm.wps.logging.ExceptionLogger=all" |
| logging.customLogSidecarContainers | "" |
| metrics.webEngine.scrape | true |
| metrics.webEngine.prometheusDiscoveryType | annotation |
| configuration.webEngine.configOverrideFiles | {} |
| configuration.webEngine.debug | false |
| configuration.webEngine.propertiesFilesOverrides | {} |
| configuration.webEngine.propertiesDisable | {} |
| configuration.webEngine.useExternalDatabase | false |
| configuration.webEngine.dropDatabaseTables | false |
| configuration.webEngine.customDbDomainPropertiesSecret | "" |
| configuration.webEngine.dbDomainProperties.InitializeFeedbackDB | "true" |
| configuration.webEngine.dbDomainProperties.feedback.DbType | db2 |
| configuration.webEngine.dbDomainProperties.feedback.DbName | WPFDBK |
| configuration.webEngine.dbDomainProperties.feedback.DbSchema | feedback |
| configuration.webEngine.dbDomainProperties.feedback.DataSourceName | wpfdbkdbDS |
| configuration.webEngine.dbDomainProperties.feedback.DbUrl | "jdbc:db2://<replace-db-host\>:<replace-db-port\>/WPFDBK:returnAlias=0;" |
| configuration.webEngine.dbDomainProperties.feedback.DbUser | <replace-db-user\> |
| configuration.webEngine.dbDomainProperties.feedback.DbPassword | <replace-db-password\> |
| configuration.webEngine.dbDomainProperties.feedback.DbRuntimeUser | <replace-db-user\> |
| configuration.webEngine.dbDomainProperties.feedback.DbRuntimePassword | <replace-db-password\> |
| configuration.webEngine.dbDomainProperties.feedback.DBA.DbUser | <replace-db-user\> |
| configuration.webEngine.dbDomainProperties.feedback.DBA.DbPassword | <replace-db-password\> |
| configuration.webEngine.dbDomainProperties.feedback.DbConfigRoleName | WP_PZN_CONFIG_USERS |
| configuration.webEngine.dbDomainProperties.feedback.DbRuntimeRoleName | WP_PZN_RUNTIME_USERS |
| configuration.webEngine.dbDomainProperties.feedback.XDbName | WPFDBK |
| configuration.webEngine.dbDomainProperties.feedback.DbNode | pznNode |
| configuration.webEngine.dbDomainProperties.likeminds.DbType | db2 |
| configuration.webEngine.dbDomainProperties.likeminds.DbName | WPLM |
| configuration.webEngine.dbDomainProperties.likeminds.DbSchema | likeminds |
| configuration.webEngine.dbDomainProperties.likeminds.DataSourceName | wplmdbDS |
| configuration.webEngine.dbDomainProperties.likeminds.DbUrl | "jdbc:db2://<replace-db-host\>:<replace-db-port\>/WPLM:returnAlias=0;" |
| configuration.webEngine.dbDomainProperties.likeminds.DbUser | <replace-db-user\> |
| configuration.webEngine.dbDomainProperties.likeminds.DbPassword | <replace-db-password\> |
| configuration.webEngine.dbDomainProperties.likeminds.DbRuntimeUser | <replace-db-user\> |
| configuration.webEngine.dbDomainProperties.likeminds.DbRuntimePassword | <replace-db-password\> |
| configuration.webEngine.dbDomainProperties.likeminds.DBA.DbUser | <replace-db-user\> |
| configuration.webEngine.dbDomainProperties.likeminds.DBA.DbPassword | <replace-db-password\> |
| configuration.webEngine.dbDomainProperties.likeminds.DbConfigRoleName | WP_PZN_CONFIG_USERS |
| configuration.webEngine.dbDomainProperties.likeminds.DbRuntimeRoleName | WP_PZN_RUNTIME_USERS |
| configuration.webEngine.dbDomainProperties.likeminds.XDbName | WPLM |
| configuration.webEngine.dbDomainProperties.likeminds.DbNode | pznNode |
| configuration.webEngine.dbDomainProperties.release.DbType | db2 |
| configuration.webEngine.dbDomainProperties.release.DbName | WPREL |
| configuration.webEngine.dbDomainProperties.release.DbSchema | release |
| configuration.webEngine.dbDomainProperties.release.DataSourceName | wpreldbDS |
| configuration.webEngine.dbDomainProperties.release.DbUrl | "jdbc:db2://<replace-db-host\>:<replace-db-port\>/WPREL:returnAlias=0;" |
| configuration.webEngine.dbDomainProperties.release.DbUser | <replace-db-user\> |
| configuration.webEngine.dbDomainProperties.release.DbPassword | <replace-db-password\> |
| configuration.webEngine.dbDomainProperties.release.DbRuntimeUser | <replace-db-user\> |
| configuration.webEngine.dbDomainProperties.release.DbRuntimePassword | <replace-db-password\> |
| configuration.webEngine.dbDomainProperties.release.DBA.DbUser | <replace-db-user\> |
| configuration.webEngine.dbDomainProperties.release.DBA.DbPassword | <replace-db-password\> |
| configuration.webEngine.dbDomainProperties.release.DbConfigRoleName | WP_BASE_CONFIG_USERS |
| configuration.webEngine.dbDomainProperties.release.DbRuntimeRoleName | WP_BASE_RUNTIME_USERS |
| configuration.webEngine.dbDomainProperties.release.XDbName | WPREL |
| configuration.webEngine.dbDomainProperties.release.DbNode | wpsNode |
| configuration.webEngine.dbDomainProperties.community.DbType | db2 |
| configuration.webEngine.dbDomainProperties.community.DbName | WPCOMM |
| configuration.webEngine.dbDomainProperties.community.DbSchema | community |
| configuration.webEngine.dbDomainProperties.community.DataSourceName | wpcommdbDS |
| configuration.webEngine.dbDomainProperties.community.DbUrl | "jdbc:db2://<replace-db-host\>:<replace-db-port\>/WPCOMM:returnAlias=0;" |
| configuration.webEngine.dbDomainProperties.community.DbUser | <replace-db-user\> |
| configuration.webEngine.dbDomainProperties.community.DbPassword | <replace-db-password\> |
| configuration.webEngine.dbDomainProperties.community.DbRuntimeUser | <replace-db-user\> |
| configuration.webEngine.dbDomainProperties.community.DbRuntimePassword | <replace-db-password\> |
| configuration.webEngine.dbDomainProperties.community.DBA.DbUser | <replace-db-user\> |
| configuration.webEngine.dbDomainProperties.community.DBA.DbPassword | <replace-db-password\> |
| configuration.webEngine.dbDomainProperties.community.DbConfigRoleName | WP_BASE_CONFIG_USERS |
| configuration.webEngine.dbDomainProperties.community.DbRuntimeRoleName | WP_BASE_RUNTIME_USERS |
| configuration.webEngine.dbDomainProperties.community.XDbName | WPCOMM |
| configuration.webEngine.dbDomainProperties.community.DbNode | wpsNode |
| configuration.webEngine.dbDomainProperties.customization.DbType | db2 |
| configuration.webEngine.dbDomainProperties.customization.DbName | WPCUST |
| configuration.webEngine.dbDomainProperties.customization.DbSchema | customization |
| configuration.webEngine.dbDomainProperties.customization.DataSourceName | wpcustdbDS |
| configuration.webEngine.dbDomainProperties.customization.DbUrl | "jdbc:db2://<replace-db-host\>:<replace-db-port\>/WPCUST:returnAlias=0;" |
| configuration.webEngine.dbDomainProperties.customization.DbUser | <replace-db-user\> |
| configuration.webEngine.dbDomainProperties.customization.DbPassword | <replace-db-password\> |
| configuration.webEngine.dbDomainProperties.customization.DbRuntimeUser | <replace-db-user\> |
| configuration.webEngine.dbDomainProperties.customization.DbRuntimePassword | <replace-db-password\> |
| configuration.webEngine.dbDomainProperties.customization.DBA.DbUser | <replace-db-user\> |
| configuration.webEngine.dbDomainProperties.customization.DBA.DbPassword | <replace-db-password\> |
| configuration.webEngine.dbDomainProperties.customization.DbConfigRoleName | WP_BASE_CONFIG_USERS |
| configuration.webEngine.dbDomainProperties.customization.DbRuntimeRoleName | WP_BASE_RUNTIME_USERS |
| configuration.webEngine.dbDomainProperties.customization.XDbName | WPCUST |
| configuration.webEngine.dbDomainProperties.customization.DbNode | wpsNode |
| configuration.webEngine.dbDomainProperties.jcr.DbType | db2 |
| configuration.webEngine.dbDomainProperties.jcr.DbName | WPJCR |
| configuration.webEngine.dbDomainProperties.jcr.DbSchema | jcr |
| configuration.webEngine.dbDomainProperties.jcr.DataSourceName | wpjcrdbDS |
| configuration.webEngine.dbDomainProperties.jcr.DbUrl | "jdbc:db2://<replace-db-host\>:<replace-db-port\>/WPJCR:returnAlias=0;" |
| configuration.webEngine.dbDomainProperties.jcr.DbUser | <replace-db-user\> |
| configuration.webEngine.dbDomainProperties.jcr.DbPassword | <replace-db-password\> |
| configuration.webEngine.dbDomainProperties.jcr.DbRuntimeUser | <replace-db-user\> |
| configuration.webEngine.dbDomainProperties.jcr.DbRuntimePassword | <replace-db-password\> |
| configuration.webEngine.dbDomainProperties.jcr.DBA.DbUser | <replace-db-user\> |
| configuration.webEngine.dbDomainProperties.jcr.DBA.DbPassword | <replace-db-password\> |
| configuration.webEngine.dbDomainProperties.jcr.DbConfigRoleName | WP_JCR_CONFIG_USERS |
| configuration.webEngine.dbDomainProperties.jcr.DbRuntimeRoleName | WP_JCR_RUNTIME_USERS |
| configuration.webEngine.dbDomainProperties.jcr.XDbName | WPJCR |
| configuration.webEngine.dbDomainProperties.jcr.DbNode | wpsNode |
| configuration.webEngine.customDbTypePropertiesSecret | "" |
| configuration.webEngine.dbTypeProperties.derby.DbDriver | org.apache.derby.jdbc.EmbeddedDriver |
| configuration.webEngine.dbTypeProperties.derby.DbLibrary | /opt/HCL/AppServer/derby/lib/derby.jar |
| configuration.webEngine.dbTypeProperties.derby.JdbcProviderName | wpdbJDBC_derby |
| configuration.webEngine.dbTypeProperties.db2.DbDriver | com.ibm.db2.jcc.DB2Driver |
| configuration.webEngine.dbTypeProperties.db2.DbLibrary | /opt/openliberty/wlp/usr/svrcfg/bin/db2jcc4.jar |
| configuration.webEngine.dbTypeProperties.db2.JdbcProviderName | wpdbJDBC_db2 |
| configuration.webEngine.ldap.type | none |
| configuration.webEngine.ldap.bindUser | "" |
| configuration.webEngine.ldap.bindPassword | "" |
| configuration.webEngine.ldap.customLdapSecret | "" |
| configuration.webEngine.ldap.suffix | "" |
| configuration.webEngine.ldap.host | "" |
| configuration.webEngine.ldap.port | "" |
| configuration.webEngine.ldap.serverType | Custom |
| configuration.webEngine.ldap.id | dx_ldap |
| configuration.webEngine.ldap.attributeMappingLdap | \["mail", "title", "userPassword"] |
| configuration.webEngine.ldap.attributeMappingPortal | \["ibm-primaryEmail", "ibm-jobTitle", "password"] |
| configuration.webEngine.ldap.attributeNonSupported | \["certificate", "members"] |
| configuration.webEngine.tuning.authoring | true |
| configuration.webEngine.ltpa.customLtpaSecret | "" |
| configuration.webEngine.exposeConfigurationConsole | true |
| configuration.webEngine.contentAI.enabled | false |
| configuration.webEngine.contentAI.provider | OPEN_AI |
| configuration.webEngine.contentAI.className | "" |
| configuration.webEngine.search.uiV2Enabled | true |
| configuration.webEngine.search.inputRedirectVersion | v2 |
| configuration.webEngine.search.wcmVersion | v2 |
| configuration.webEngine.customSecrets | {} |
| configuration.core.search.uiV2Enabled | false |
| configuration.core.search.inputRedirectVersion | v1 |
| configuration.core.search.wcmVersion | v1 |
| environment.pod.webEngine | [] |
| maintenanceMode.webEngine | false |

**Removed Keys:**

| Key   | Default Value  |
|-------|----------------|
| incubator.resources.webEngine.requests.cpu | 2000m |
| incubator.resources.webEngine.requests.memory | 4096Mi |
| incubator.resources.webEngine.limits.cpu | 4000m |
| incubator.resources.webEngine.limits.memory | 6144Mi |
| incubator.logging.webEngine.level | [] |
| incubator.logging.webEngine.customLogSidecarContainers | [] |
| incubator.annotations.service.webEngine | [] |
| incubator.annotations.pod.webEngine | [] |
| incubator.labels.service.webEngine | [] |
| incubator.labels.pod.webEngine | [] |
| incubator.environment.pod.webEngine | [] |
| incubator.topologySpreadConstraints.webEngine | "" |
| incubator.nodeSelector.webEngine | "" |
| incubator.nodeName.webEngine | "" |
| incubator.tolerations.webEngine | "" |
| incubator.affinity.webEngine | "" |
| incubator.maintenanceMode.webEngine | false |
| incubator.applications.webEngine | false |
| incubator.images.tags.webEngine | v95_CF199_20240610-0714_rohan_develop |
| incubator.images.names.webEngine | dx-build-output/core-liberty/hcldx-core-liberty |
| incubator.security.webEngine.adminUser | wpsadmin |
| incubator.security.webEngine.adminPassword | "" |
| incubator.security.webEngine.customWebEngineAdminUserSecret | "" |
| incubator.security.webEngine.webEngineUser | wpsadmin |
| incubator.security.webEngine.webEnginePassword | "" |
| incubator.security.webEngine.customWebEngineSecret | "" |
| incubator.security.webEngine.webEngineContentAIProviderAPIKey | "" |
| incubator.security.webEngine.customWebEngineContentAISecret | "" |
| incubator.networking.webEngine.host | "" |
| incubator.networking.webEngine.port | "" |
| incubator.networking.webEngine.ssl | true |
| incubator.networking.webEngine.contextRoot | wps |
| incubator.networking.webEngine.personalizedHome | myportal |
| incubator.networking.webEngine.home | portal |
| incubator.networking.webEngine.cookieSameSiteAttribute | "" |
| incubator.networking.webEngine.cspFrameAncestorsEnabled | false |
| incubator.networking.webEngine.cspFrameAncestorsAllowedSourceURLs | [] |
| incubator.metrics.webEngine.scrape | true |
| incubator.metrics.webEngine.prometheusDiscoveryType | annotation |
| incubator.probes.webEngine.livenessProbe.failureThreshold | 6 |
| incubator.probes.webEngine.livenessProbe.initialDelaySeconds | 30 |
| incubator.probes.webEngine.livenessProbe.periodSeconds | 10 |
| incubator.probes.webEngine.livenessProbe.successThreshold | 1 |
| incubator.probes.webEngine.livenessProbe.timeoutSeconds | 10 |
| incubator.probes.webEngine.readinessProbe.failureThreshold | 1 |
| incubator.probes.webEngine.readinessProbe.initialDelaySeconds | 30 |
| incubator.probes.webEngine.readinessProbe.periodSeconds | 10 |
| incubator.probes.webEngine.readinessProbe.successThreshold | 1 |
| incubator.probes.webEngine.readinessProbe.timeoutSeconds | 30 |
| incubator.probes.webEngine.startupProbe.failureThreshold | 4320 |
| incubator.probes.webEngine.startupProbe.initialDelaySeconds | 0 |
| incubator.probes.webEngine.startupProbe.periodSeconds | 10 |
| incubator.probes.webEngine.startupProbe.successThreshold | 1 |
| incubator.probes.webEngine.startupProbe.timeoutSeconds | 10 |
| incubator.scaling.replicas.webEngine | 1 |
| incubator.scaling.horizontalPodAutoScaler.webEngine.enabled | false |
| incubator.scaling.horizontalPodAutoScaler.webEngine.minReplicas | 1 |
| incubator.scaling.horizontalPodAutoScaler.webEngine.maxReplicas | 3 |
| incubator.scaling.horizontalPodAutoScaler.webEngine.targetCPUUtilizationPercentage | 75 |
| incubator.scaling.horizontalPodAutoScaler.webEngine.targetMemoryUtilizationPercentage | 80 |
| incubator.volumes.webEngine.customization.storageClassName | manual |
| incubator.volumes.webEngine.customization.requests.storage | 500Mi |
| incubator.volumes.webEngine.customization.selector | "" |
| incubator.volumes.webEngine.customization.volumeName | "" |
| incubator.volumes.webEngine.log.storageClassName | manual |
| incubator.volumes.webEngine.log.requests.storage | 250Mi |
| incubator.volumes.webEngine.log.selector | "" |
| incubator.volumes.webEngine.log.volumeName | "" |
| incubator.configuration.webEngine.configOverrideFiles | {} |
| incubator.configuration.webEngine.propertiesFilesOverrides | {} |
| incubator.configuration.webEngine.propertiesDisable | {} |
| incubator.configuration.webEngine.ldap.type | none |
| incubator.configuration.webEngine.ldap.bindUser | "" |
| incubator.configuration.webEngine.ldap.bindPassword | "" |
| incubator.configuration.webEngine.ldap.customLdapSecret | "" |
| incubator.configuration.webEngine.ldap.suffix | "" |
| incubator.configuration.webEngine.ldap.host | "" |
| incubator.configuration.webEngine.ldap.port | "" |
| incubator.configuration.webEngine.ldap.serverType | CUSTOM |
| incubator.configuration.webEngine.ldap.id | dx_ldap |
| incubator.configuration.webEngine.ldap.attributeMappingLdap | \["mail", "title", "userPassword"] |
| incubator.configuration.webEngine.ldap.attributeMappingPortal | \["ibm-primaryEmail", "ibm-jobTitle", "password"] |
| incubator.configuration.webEngine.ldap.attributeNonSupported | \["certificate", "members"] |
| incubator.configuration.webEngine.tuning.authoring | true |
| incubator.configuration.webEngine.ltpa.version | "" |
| incubator.configuration.webEngine.ltpa.enabled | false |
| incubator.configuration.webEngine.ltpa.password | "" |
| incubator.configuration.webEngine.ltpa.realm | "" |
| incubator.configuration.webEngine.ltpa.desKey | "" |
| incubator.configuration.webEngine.ltpa.privateKey | "" |
| incubator.configuration.webEngine.ltpa.publicKey | "" |
| incubator.configuration.webEngine.ltpa.customLtpaSecret | "" |
| incubator.configuration.webEngine.exposeConfigurationConsole | true |
| incubator.configuration.webEngine.contentAI.enabled | false |
| incubator.configuration.webEngine.contentAI.provider | OPEN_AI |
| incubator.configuration.webEngine.contentAI.className | "" |
| incubator.configuration.core.presentationDesigner.enabled | false |

**Changed Values:**

| Key   | Old Value  | New Value  |
|-------|------------|------------|
| configuration.searchMiddleware.pushAdminUser | pushAdmin | pushadmin |
| configuration.searchMiddleware.pushAdminPassword | adminPush | adminpush |
| incubator.configuration.digitalAssetManagement.renderNewUI | false | true |

## HCLSoftware U learning materials

For an introduction and a demo on how to upgrade your HCL Digital Experience deployment to the latest Cumulative Fix, go to [Upgrade the HCL Digital Experience software](https://hclsoftwareu.hcl-software.com/component/axs/?view=sso_config&id=4&forward=https%3A%2F%2Fhclsoftwareu.hcl-software.com%2Fcourses%2Flesson%2F%3Fid%3D1461){target="_blank"}.