# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dois públicos com o mesmo peso. Em caso de conflito, nenhum dos dois é sacrificado pelo outro:

- **Quem está começando:** quer aprender tecnologia praticando e precisa saber que é bem-vindo. Caminho principal: os labs.
- **Quem já programa:** quer contribuir com open source ou aprender outra stack. Caminho principal: os projetos no GitHub.

Público secundário: parceiros, organizadores de eventos e recrutadores que querem entender o que é a Caramelo Tech.

## Product Purpose

Site da Caramelo Tech, comunidade open source que nasceu em Fortaleza e é aberta a quem quiser colaborar de qualquer lugar.

O site funcionou quando a pessoa sai sabendo quem é a Caramelo Tech, o que ela constrói e por que confiar nela. Contribuir, estudar pelos labs e seguir nas redes são os próximos passos, não a medida principal.

## Positioning

Propósito: crescer em tecnologia construindo projetos de verdade, em conjunto. Pessoas experientes constroem ao lado de quem está começando e orientam no caminho. A comunidade não tem fins lucrativos. Cada contribuição fica pública no GitHub, com o nome de quem fez.

## Operating Context

- O site é a porta de entrada. A participação acontece fora dele: código, issues e Discussions no GitHub, novidades no Instagram.
- Os labs são materiais de estudo em português, publicados em `caramelotech.com.br/labs/`.
- O guia de contribuição da organização fica no repositório `caramelotech/.github`.

## Capabilities and Constraints

- Página única com hero, sobre, comunidade, projetos, labs, formas de contribuir e links sociais, além da página 404.
- Site estático, sem backend, cadastro ou formulário. Todo push na `main` publica o site no GitHub Pages.
- Projetos e membros vêm de `src/data/projects.json` e `src/data/members.json`. As listas crescem, então a página precisa aguentar mais itens.
- Texto para visitantes em pt-BR. Código, ids e comentários em inglês. Seções e elementos importantes têm id.
- "Projeto" é aplicação ou ferramenta; "lab" é material de estudo. Projeto em construção aparece como tal.

Precisa ser mantido em mudanças futuras (confirmado):

- A seção de membros, com pessoas reais, avatar ilustrado e texto de cada uma.
- Os temas claro e escuro.

## Brand Commitments

- Nome: **Caramelo Tech**. Depois da primeira menção, "Caramelo" basta.
- Referência de marca: manual em `brand/index.html`, no repositório `caramelotech/.github`. O site segue o manual hoje.
- Princípio do manual: descontraída na conversa, séria na entrega.
- Voz: próxima, clara, direta e honesta. No site, uma referência ao universo do caramelo por tela; nenhuma em botões e mensagens de erro.
- O logo identifica e o mascote conversa. Um não substitui o outro.

## Evidence on Hand

- Projetos e labs reais, com repositório público: `src/data/projects.json`.
- Membros reais: `src/data/members.json` e `public/members/`.
- Mascote e logo oficiais, no site e no manual da marca.

Não há no repositório: número de participantes, depoimentos, histórias de contratação, parceiros ou prazo de revisão de pull request. O manual pede para prometer só o que tem prova, então esses itens não devem ser inventados.

## Product Principles

1. **Explicar quem somos antes de pedir algo.** A confiança vem antes do clique.
2. **Dois caminhos, o mesmo peso.** Quem começa e quem já programa encontram cedo o que fazer.
3. **Mostrar gente e trabalho reais.** Membros, código e projetos valem mais do que adjetivos.
4. **Honestidade sobre o estado das coisas.** O que está em construção é dito com clareza.

## Accessibility & Inclusion

- O manual da marca pede contraste de 4,5:1 em texto normal e 3:1 em texto grande e ícones, nos dois temas.
- Foco de teclado visível, alvos de toque de pelo menos 44 px e respeito à preferência por menos movimento.
- Linguagem neutra sem trocar letras, e termo técnico explicado na primeira vez em que aparece.
