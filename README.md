# Gabriel Martins — Portfólio

Meu portfólio pessoal: quem eu sou, os projetos em que trabalhei e meu currículo.
Sou estudante de Análise e Desenvolvimento de Sistemas, com 4 anos de experiência no setor financeiro em dados, crédito e implantação de sistemas.

**Acesse:** https://gabelowd.github.io/portfolio/

![Capa do portfólio](assets/og-image.png)

## O que tem no site

- Estudos de caso no formato problema → decisão técnica → resultado, com filtro por competência
- Capa interativa de papel rasgando (Canvas 2D e Web Audio API)
- Efeito de tinta na água que acompanha o cursor (WebGL)
- Tema claro e escuro, que segue o sistema e lembra a escolha
- Navegação por teclado e respeito à preferência por menos movimento
- Currículo em PDF
- Layout para celular e computador

## Tecnologias

HTML, CSS, JavaScript (sem framework), Tailwind CSS, Canvas 2D, WebGL e Web Audio API. Publicação com GitHub Pages.

## Estrutura

```
index.html      página única
css/            estilos, fontes e o CSS gerado pelo Tailwind
js/             theme, sound, hero, data (conteúdo dos cases), ui, ink
assets/         currículo, imagem de compartilhamento e fontes
```

## Como rodar

Abra o `index.html` no navegador.

Se você mudar classes do Tailwind no HTML ou no JavaScript, gere o CSS de novo:

```bash
npm install
npm run build:css
```

## Contato

- LinkedIn: https://www.linkedin.com/in/gabriel-martins-7a453ab6/
- E-mail: gmr9904@gmail.com
