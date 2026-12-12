"""Vérifier la configuration et les liens Obsidian sans générer de HTML."""

import logging
from pathlib import Path

from markdown import Markdown
from mkdocs.config import load_config
from mkdocs.structure.files import get_files
from mkdocs.structure.pages import Page


class Diagnostics(logging.Handler):
    """Compter les avertissements et erreurs de MkDocs et de ses plugins."""

    def __init__(self):
        super().__init__(logging.WARNING)
        self.messages = []

    def emit(self, record):
        self.messages.append(record.getMessage())


def main():
    root = Path(__file__).resolve().parents[1]
    diagnostics = Diagnostics()
    logger = logging.getLogger("mkdocs")
    logger.addHandler(diagnostics)
    try:
        config = load_config(str(root / "mkdocs.yml"), strict=True)
        config = config.plugins.on_config(config)
        Markdown(
            extensions=config.markdown_extensions,
            extension_configs=config.mdx_configs,
        )
        files = config.plugins.on_files(get_files(config), config=config)
        pages = list(files.documentation_pages())
        for file in pages:
            config.plugins.on_page_markdown(
                Path(file.abs_src_path).read_text(encoding="utf-8"),
                page=Page(None, file, config),
                config=config,
                files=files,
            )
        if diagnostics.messages:
            raise SystemExit("\n".join(diagnostics.messages))
        print(f"Configuration, extensions et liens Obsidian : OK ({len(pages)} notes).")
        print("Aucun HTML généré. Le rendu et les ancres restent à vérifier dans l’aperçu.")
    finally:
        logger.removeHandler(diagnostics)


if __name__ == "__main__":
    main()
