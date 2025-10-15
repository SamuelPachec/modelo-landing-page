# Landing Page - Doce Sabor Confeitaria

Este é um projeto de uma landing page moderna e responsiva para uma confeitaria fictícia chamada "Doce Sabor". O design é elegante e focado em apresentar os produtos e a história da marca de forma atraente.

## ✨ Funcionalidades

- **Design Responsivo:** Totalmente adaptável para visualização em desktops, tablets e celulares.
- **Navegação Fixa e Suave:** O menu de navegação permanece no topo da página durante a rolagem e os links levam às seções com uma animação suave.
- **Menu Hambúrguer:** Um menu interativo para dispositivos móveis que garante uma experiência de usuário limpa e funcional.
- **Animações de Scroll:** Efeito de fade-in sutil nos elementos da página conforme o usuário rola, criado com a `Intersection Observer API`.
- **Estrutura Semântica:** HTML5 semântico para melhor acessibilidade e SEO.
- **Ícones:** Utilização da biblioteca Feather Icons para ícones leves e modernos.

## 🛠️ Tecnologias Utilizadas

- **HTML5**
- **CSS3**
  - Flexbox e Grid Layout para estruturas complexas.
  - Variáveis CSS (Custom Properties) para fácil customização do tema.
  - Media Queries para responsividade.
- **JavaScript (Vanilla)**
  - Manipulação do DOM para o menu hambúrguer.
  - `Intersection Observer API` para animações ao rolar a página.

## 📂 Estrutura do Projeto

```
Landing Page/
├── 📄 index.html       # Arquivo principal com a estrutura da página
├── 🎨 style.css        # Folha de estilos para o design
├── ⚙️ script.js        # Código JavaScript para interatividade
└── 🖼️ media/           # Pasta para armazenar as imagens
    ├── Bolo de morango.jpg
    ├── Biscoito.png
    ├── Pavê.png
    └── intro.png
```

## 🚀 Como Executar

1.  Clone ou baixe este repositório.
2.  Abra o arquivo `index.html` em seu navegador de preferência.

Não há necessidade de instalação de dependências ou de um servidor local, pois é um projeto front-end estático.

## 🎨 Customização

A personalização do site é simples e pode ser feita nos seguintes locais:

### Cores e Fontes

As cores primárias, secundárias, de fundo e de texto, bem como as fontes principais, podem ser facilmente alteradas no início do arquivo `style.css`, dentro do seletor `:root`.

```css
:root {
    --primary-color: #8B4513;
    --secondary-color: #FFDAB9;
    --background-color: #FFF8F0;
    --text-color: #5C3A21;
    --heading-font: 'Playfair Display', serif;
    --body-font: 'Poppins', sans-serif;
}
```

### Animações

Para adicionar ou remover o efeito de animação de fade-in em outros elementos, basta modificar a lista de seletores na constante `hiddenElements` no arquivo `script.js`.