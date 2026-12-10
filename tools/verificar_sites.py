"""Verifica integridade das páginas estáticas antes de publicar.

Uso: python tools/verificar_sites.py
"""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import sys


ROOT = Path(__file__).resolve().parents[1]
ENTRADAS = ("index.html", "climatizacao/index.html", "arquitetura/index.html",
            "arquitetura/creditos.html")


class Pagina(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = set()
        self.duplicados = set()
        self.referencias = []
        self.h1 = 0
        self.viewport = False

    def handle_starttag(self, tag, pares):
        attrs = dict(pares)
        id_ = attrs.get("id")
        if id_:
            if id_ in self.ids:
                self.duplicados.add(id_)
            self.ids.add(id_)
        self.h1 += tag == "h1"
        self.viewport |= tag == "meta" and attrs.get("name") == "viewport"
        for key in ("href", "src"):
            if attrs.get(key):
                self.referencias.append(attrs[key])


def main():
    erros = []
    cache = {}

    def ler(caminho):
        if caminho not in cache:
            parser = Pagina()
            parser.feed(caminho.read_text(encoding="utf-8"))
            cache[caminho] = parser
        return cache[caminho]

    for relativo in ENTRADAS:
        arquivo = ROOT / relativo
        if not arquivo.is_file():
            erros.append(f"{relativo}: página ausente")
            continue
        p = ler(arquivo)
        if len(p.duplicados):
            erros.append(f"{relativo}: IDs repetidos {sorted(p.duplicados)}")
        if p.h1 != 1 or not p.viewport:
            erros.append(f"{relativo}: esperado um h1 e um meta viewport")
        for ref in p.referencias:
            url = urlsplit(ref)
            if url.scheme or url.netloc:
                continue
            if url.path.startswith("/"):
                erros.append(f"{relativo}: use caminho relativo no Pages: {ref}")
                continue
            alvo = (arquivo.parent / unquote(url.path)).resolve() if url.path else arquivo
            if not alvo.is_relative_to(ROOT):
                erros.append(f"{relativo}: referência sai do repositório: {ref}")
                continue
            if alvo.is_dir():
                alvo /= "index.html"
            if not alvo.is_file():
                erros.append(f"{relativo}: referência não encontrada: {ref}")
                continue
            if url.fragment and alvo.suffix == ".html" and unquote(url.fragment) not in ler(alvo).ids:
                erros.append(f"{relativo}: âncora não encontrada: {ref}")
    if erros:
        print("\n".join(erros), file=sys.stderr)
        return 1
    print(f"{len(ENTRADAS)} páginas verificadas: caminhos, âncoras, IDs e viewport.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
