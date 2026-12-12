"""Conserver les alias Obsidian échappés dans les tableaux Markdown."""

import re

from mkdocs.plugins import event_priority


@event_priority(100)
def on_page_markdown(markdown, **kwargs):
    """Normaliser les alias avant leur conversion par obsidian-bridge."""
    return re.sub(
        r"\[\[[^\]\n]+\]\]",
        lambda match: match.group().replace(r"\|", "|"),
        markdown,
    )
