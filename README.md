# 🍱 Tempero da casa - Sistema de Pedidos de Marmitas

Este é um sistema web simples e responsivo desenvolvido para facilitar o processo de pedidos de marmitas da empresa **Tempero da Casa**. O cliente escolhe o dia da semana, visualiza o cardápio específico daquele dia, define as quantidades e envia o pedido diretamente para o WhatsApp do estabelecimento.

## 🚀 Como Funciona o Sistema

1. **Identificação:** O cliente digita o seu Nome e o Nome da Empresa onde trabalha.
2. **Escolha do Dia:** O usuário seleciona o dia da semana desejado. O sistema exibe **apenas** o cardápio daquele dia, impedindo pedidos para múltiplos dias simultaneamente.
3. **Seleção e Quantidade:** Ao marcar uma marmita, um seletor de quantidade (`+` e `-`) aparece dinamicamente na tela.
4. **Envio Direto:** Ao clicar em "Enviar Pedido no WhatsApp", o sistema valida os campos, monta um texto totalmente formatado (com emojis e negritos) e abre o aplicativo do WhatsApp do smartphone ou computador com o pedido pronto para envio.

## 🛠️ Tecnologias Utilizadas

O projeto foi desenvolvido utilizando tecnologias web (Front-end), sem a necessidade de banco de dados ou servidores pesados:
* **HTML5:** Estruturação do formulário e dos elementos da página.
* **CSS3:** Design moderno, cores quentes focadas em delivery e total responsividade para telas de celulares.
* **JavaScript (Vanilla):** Lógica de alternância dos cardápios diários, controle dinâmico de quantidades, validação de campos obrigatórios e integração nativa com a API do WhatsApp.

## 📁 Estrutura do Projeto

O projeto é composto por apenas 3 arquivos principais que trabalham em conjunto:
* `index.html` - Estrutura e interface do formulário.
* `style.css` - Estilização e identidade visual da marca.
* `script.js` - Lógica de funcionamento e envio dos dados.

---
*Desenvolvido para automatizar e agilizar o atendimento do Tempero Caseiro.*
