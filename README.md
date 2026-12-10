# SISA | Demos comerciais

Dois protótipos independentes, com marcas fictícias, para apresentar formas de vender serviços pelo site sem depender de um formulário genérico.

- **Climatização:** diagnóstico inicial e preparação de um pedido de orçamento, sem envio.
- **Arquitetura e interiores:** galeria por tipo de projeto e montagem de um briefing, sem envio.

Os temas foram escolhidos pelo contraste entre uma necessidade imediata de serviço e uma compra que depende de portfólio e confiança. Não há contatos de prospecção neste repositório.

## Referências e verificação

O [registro de referências da segunda versão](docs/referencias-v2.md) descreve as escolhas de conteúdo e jornada. Antes de uma publicação, verifique links e âncoras com:

```sh
python tools/verificar_sites.py
```

## Rodar localmente

Na raiz, execute `python -m http.server 8000` e abra `http://localhost:8000`. O projeto é estático e não exige build. Cada demonstração tem sua própria pasta de código e recursos.

## Publicação

[Índice das demos](https://saraingridsousa.github.io/sisa-demos/) · [Climatização](https://saraingridsousa.github.io/sisa-demos/climatizacao/) · [Arquitetura](https://saraingridsousa.github.io/sisa-demos/arquitetura/)

Origem do GitHub Pages: branch `main`, pasta raiz. Nenhum dado de formulário é enviado para sistemas externos.
