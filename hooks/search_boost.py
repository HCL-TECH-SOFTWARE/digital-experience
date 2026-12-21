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
    "whatsnew/index.md": 1.5,
    # Installation and upgrade
    "platform/kubernetes/operations/update_helm_deployment.md": 1.5,
    # Old CF pages, lowered so that current pages rank first for CF searches
    "whatsnew/cf17/index.md": 0.5,
    "whatsnew/cf18/index.md": 0.5,
    "whatsnew/cf19/index.md": 0.5,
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
