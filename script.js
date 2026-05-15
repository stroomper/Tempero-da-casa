const NOME_EMPRESA = "Tempero Caseiro";

const cardapios = {
    "Segunda-feira": ["Frango Grelhado com Purê", "Carne de Panela", "Omelete Fit"],
    "Terça-feira": ["Feijoada Light", "Iscas de Carne Acebolada", "Legumes ao Forno"],
    "Quarta-feira": ["Strogonoff de Frango", "Peixe Grelhado", "Macarrão Integral"],
    "Quinta-feira": ["Lasanha de Berinjela", "Cupim Assado", "Frango com Quiabo"],
    "Sexta-feira": ["Feijoada Tradicional", "Bife a Cavalo", "Nhoque de Batata Doce"],
    "Sábado": ["Churrasco Misto", "Frango Assado com Batatas", "Risoto de Alho Poró"]
};

const formPedido = document.getElementById("formPedido");
const diaSemana = document.getElementById("diaSemana");
const cardapioContainer = document.getElementById("cardapio-container");
const listaMarmitas = document.getElementById("lista-marmitas");

diaSemana.addEventListener("change", atualizarCardapio);
formPedido.addEventListener("submit", enviarWhatsApp);

function atualizarCardapio() {
    const dia = diaSemana.value;
    listaMarmitas.innerHTML = "";

    if (!dia) {
        cardapioContainer.hidden = true;
        return;
    }

    cardapioContainer.hidden = false;

    cardapios[dia].forEach((marmita, index) => {
        const item = document.createElement("div");
        item.className = "marmita-item";

        item.innerHTML = `
            <div class="marmita-info">
                <input type="checkbox" id="marmita_${index}" value="${marmita}">
                <label for="marmita_${index}">${marmita}</label>
            </div>
            <div class="qtd-container" id="qtd_container_${index}" hidden>
                <button type="button" class="qtd-btn" data-index="${index}" data-valor="-1" aria-label="Diminuir quantidade">-</button>
                <span class="qtd-val" id="qtd_val_${index}">1</span>
                <button type="button" class="qtd-btn" data-index="${index}" data-valor="1" aria-label="Aumentar quantidade">+</button>
            </div>
        `;

        const checkbox = item.querySelector(`#marmita_${index}`);
        checkbox.addEventListener("change", () => alternarQuantidade(index));

        item.querySelectorAll(".qtd-btn").forEach((botao) => {
            botao.addEventListener("click", () => alterarQuantidade(index, Number(botao.dataset.valor)));
        });

        listaMarmitas.appendChild(item);
    });
}

function alternarQuantidade(index) {
    const checkbox = document.getElementById(`marmita_${index}`);
    const quantidadeContainer = document.getElementById(`qtd_container_${index}`);
    const quantidadeValor = document.getElementById(`qtd_val_${index}`);

    quantidadeContainer.hidden = !checkbox.checked;

    if (!checkbox.checked) {
        quantidadeValor.innerText = "1";
    }
}

function alterarQuantidade(index, valor) {
    const quantidadeValor = document.getElementById(`qtd_val_${index}`);
    const novaQuantidade = Math.max(1, Number(quantidadeValor.innerText) + valor);

    quantidadeValor.innerText = String(novaQuantidade);
}

function enviarWhatsApp(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const empresa = document.getElementById("empresa").value.trim();
    const dia = diaSemana.value;

    if (!nome || !empresa || !dia) {
        alert("Por favor, preencha seu nome, empresa ou local de entrega e selecione o dia.");
        return;
    }

    const itensPedidos = [];
    const checkboxes = document.querySelectorAll('#lista-marmitas input[type="checkbox"]');

    checkboxes.forEach((checkbox, index) => {
        if (checkbox.checked) {
            const quantidade = document.getElementById(`qtd_val_${index}`).innerText;
            itensPedidos.push(`- ${quantidade}x ${checkbox.value}`);
        }
    });

    if (itensPedidos.length === 0) {
        alert("Por favor, selecione pelo menos uma marmita do cardápio.");
        return;
    }

    const textoMensagem = [
        `*${NOME_EMPRESA}*`,
        "*Novo pedido de marmita*",
        "",
        `*Cliente:* ${nome}`,
        `*Empresa/local:* ${empresa}`,
        `*Dia escolhido:* ${dia}`,
        "",
        "*Itens escolhidos:*",
        itensPedidos.join("\n")
    ].join("\n");

    const url = `https://wa.me/5511996840437?text=${encodeURIComponent(textoMensagem)}`;
    window.open(url, "_blank");
}
