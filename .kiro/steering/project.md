# Projeto - Contexto Geral

## Descrição
Calculadora simples que recebe dois números e exibe a soma deles.

## Stack / Tecnologias
- HTML
- JavaScript

## Convenções
- Nomes de arquivos e pastas sempre em português
- Idioma dos comentários: português
- Padrão de nomenclatura: camelCase para variáveis e funções JS

## Design System

### Paleta de Cores — Corporativo Clássico
| Token        | Hex       | Uso                        |
|--------------|-----------|----------------------------|
| `--escuro`   | `#1a2a4a` | Cabeçalho, textos          |
| `--primario` | `#1a4fa0` | Botões, destaques          |
| `--borda`    | `#c0c8d8` | Bordas de inputs           |
| `--fundo`    | `#f4f6f9` | Background da página       |
| `--branco`   | `#ffffff` | Fundo de inputs e cartões  |

### Tipografia
- Fonte: **Inter** (Google Fonts)
- Títulos: `font-weight: 700`
- Corpo: `font-weight: 400`

### Componentes
- **Botão:** estilo pílula (`border-radius: 50px`), fundo `#1a4fa0`, texto branco
- **Input:** estilo padrão, borda `2px solid #c0c8d8`, `border-radius: 8px`, fundo branco
- **Resultado:** `border-radius: 8px`, fundo `#e8ecf4`, texto `#1a2a4a`
- **Arredondamento geral:** `8px`

## Estrutura de Pastas
```
Programa Teste/
├── index.html
├── estilos/
│   └── principal.css
└── scripts/
    └── calculadora.js
```

## Regras importantes
- Nomes de arquivos e pastas devem ser sempre em português.
- Sempre usar as variáveis CSS do design system definidas acima.
- Sempre importar a fonte Inter do Google Fonts.
