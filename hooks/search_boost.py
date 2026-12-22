"""Boost selected pages in the site search without editing each page.

MkDocs runs this hook during the build. For each page listed in BOOSTS, it sets
the page metadata `search.boost`, which the Material search plugin uses to rank
that page higher. A boost already set in the page's own front matter wins.

To change a boost, edit BOOSTS. Paths are relative to the docs folder.
"""

import logging

log = logging.getLogger("mkdocs.hooks.search_boost")

# Page path (relative to docs/) -> boost. 1.25 lifts a page; 1.5 lifts a main
# product page; 2 is for a few key pages tested on sc-ls-test. Values above 2
# let broad pages outrank exact title matches (Install at 3 is the tested
# exception). 0.5 lowers old CF pages.
BOOSTS = {
    # Product overview and feature landing pages
    "get_started/product_overview/content_management.md": 1.5,
    "get_started/product_overview/asset_management.md": 1.5,
    "manage_content/wcm_authoring/inline_editing/index.md": 2,
    "build_sites/practitioner_studio/dashboard.md": 2,
    "manage_content/wcm_configuration/cfg_webcontent_auth_env/rich_text_editors/wcm_config_ephox_custom.md": 2,
    "manage_content/wcm_configuration/cfg_webcontent_auth_env/rich_text_editors/core_editor/index.md": 1.25,
    "manage_content/wcm_delivery/deliver_webcontent_on_dx/customizing_content/wcm_config_wcmviewer_seo.md": 1.25,
    "manage_content/wcm_delivery/syndication/index.md": 1.25,
    "build_sites/search_v2/index.md": 1.25,
    "build_sites/virtual_portal/index.md": 1.25,
    "build_sites/themes_skins/index.md": 1.25,
    "extend_dx/integration/people_service/index.md": 1.25,
    "extend_dx/apis/hcl_experience_api/api_explorers.md": 1.5,
    "get_started/system_requirements/index.md": 1.25,
    "whatsnew/index.md": 1.5,
    "deployment/manage/portal_admin_tools/xml_config_interface/index.md": 1.25,
    # Installation and upgrade
    "deployment/install/index.md": 3,
    "deployment/install/container/helm_deployment/preparation/index.md": 1.5,
    "deployment/install/traditional/installing_dx/index.md": 1.5,
    "deployment/install/traditional/cf_install/index.md": 2,
    "deployment/install/container/helm_deployment/update_helm_deployment.md": 1.5,
    "deployment/install/container/index.md": 1.5,
    # Container configuration
    "deployment/install/container/helm_deployment/preparation/optional_tasks/optional_configure_ltpa_key.md": 1.25,
    "deployment/install/container/helm_deployment/preparation/optional_tasks/optional_gitops_opensearch.md": 1.25,
    # Section landing pages that did not rank first for their own title
    # Site building
    "build_sites/sitebuilder/index.md": 1.25,
    "build_sites/search_v2_authoring/index.md": 1.25,
    "build_sites/practitioner_studio/index.md": 1.25,
    "build_sites/tagging_rating/index.md": 1.25,
    "build_sites/social_rendering/index.md": 1.25,
    "build_sites/search/index.md": 1.25,
    "build_sites/search/remotesearch/index.md": 1.25,
    # Web Content Manager
    "manage_content/wcm_configuration/index.md": 2,
    "manage_content/wcm_development/wcm_rest/index.md": 1.25,
    "manage_content/wcm_development/wcm_rest_v2/index.md": 1.25,
    "manage_content/wcm_authoring/content_composer/index.md": 1.25,
    "manage_content/wcm_authoring/content_reporting/index.md": 1.25,
    "manage_content/wcm_authoring/renditions/index.md": 1.25,
    "manage_content/wcm_delivery/content_as_a_service/index.md": 1.25,
    "manage_content/wcm_delivery/socialmedia_publisher/index.md": 1.25,
    # Deployment and administration
    "deployment/install/traditional/index.md": 1.25,
    "deployment/manage/config_cluster/index.md": 1.25,
    "deployment/manage/migrate/index.md": 1.25,
    "deployment/manage/monitoring/index.md": 1.25,
    "deployment/manage/staging_to_production/index.md": 1.25,
    "deployment/manage/config_webservers/index.md": 1.25,
    "deployment/manage/siteurl_cfg/index.md": 1.25,
    "deployment/manage/security/index.md": 1.25,
    # Development
    "extend_dx/script_application/index.md": 1.25,
    "extend_dx/screenflow/index.md": 1.25,
    "extend_dx/apis/hcl_experience_api/index.md": 1.25,
    "extend_dx/apis/puma_spi/index.md": 1.25,
    "extend_dx/development_tools/wsrp/index.md": 1.25,
    # Logging and performance
    "deployment/manage/troubleshooting/logging_and_tracing/index.md": 1.25,
    "guide_me/guides/index.md": 1.25,
    "guide_me/guides/performance_tuning/index.md": 1.25,
    "deployment/install/container/helm_deployment/preparation/optional_tasks/optional-configure-access-layer.md": 1.25,
    # Old CF pages, lowered so that current pages rank first for CF searches
    "whatsnew/cf17/index.md": 0.5,
    "whatsnew/cf18/index.md": 0.5,
    "whatsnew/cf19/index.md": 0.5,
    "deployment/manage/migrate/next_steps/post_mig_activities/mig_post_cf.md": 0.5,
    "deployment/manage/siteurl_cfg/changing_portal_uri_after_install/cfg_intr_CF07_earlier.md": 0.5,
    "deployment/manage/siteurl_cfg/changing_siteurl/cw_navstate/mp_friendly_short_url_prevcf7.md": 0.5,
    "deployment/manage/siteurl_cfg/changing_siteurl/cw_navstate/mp_fsu_prevcf.md": 0.5,
}

# Path prefix -> boost, for pages that BOOSTS does not list. What's New CF
# pages are lowered so that topic pages rank first.
PREFIX_BOOSTS = {
    "whatsnew/cf": 0.75,
}

_seen = set()


def on_page_markdown(markdown, page, config, files):
    path = page.file.src_uri
    boost = BOOSTS.get(path)
    if boost is not None:
        _seen.add(path)
    else:
        boost = next((b for prefix, b in PREFIX_BOOSTS.items() if path.startswith(prefix)), None)
    if boost is not None:
        search = page.meta.setdefault("search", {})
        search.setdefault("boost", boost)
    return markdown


def on_post_build(config):
    # Warn about listed pages that no longer exist (moved or renamed).
    for path in sorted(set(BOOSTS) - _seen):
        log.warning("search_boost: page not found: %s", path)
