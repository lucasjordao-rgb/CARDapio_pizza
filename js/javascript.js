// ---- BASE DE DADOS DO CARDÁPIO (categorias e produtos lado a lado) ----
const menuData = {
    promocoes: {
        title: "🔥 PROMOÇÕES DO DIA 🔥",
        icon: "fa-tags",
        products: [
            { name: "Mega Pizza + Refri 2L", desc: "Qualquer pizza grande + refrigerante 2L", price: "R$ 59,90", promo: true, emoji: "🍕🥤" },
            { name: "Combo Família", desc: "2 pizzas médias + borda recheada grátis", price: "R$ 69,90", promo: true, emoji: "👨‍👩‍👧‍👦" },
            { name: "Terça da Pizza Doce", desc: "Pizza doce MÉDIA por apenas R$ 29,90", price: "R$ 29,90", promo: true, emoji: "🍫🍌" }
        ]
    },
    entradas: {
        title: "🍟 ENTRADAS",
        icon: "fa-utensils",
        products: [
            { name: "Bolinho de Queijo", desc: "6 unidades, crocante e cremoso", price: "R$ 19,90", emoji: "🧀" },
            { name: "Batata Frita Especial", desc: "Com cheddar e bacon crocante", price: "R$ 22,90", emoji: "🍟🥓" },
            { name: "Iscas de Frango", desc: "Com molho barbecue", price: "R$ 24,90", emoji: "🍗" }
        ]
    },
    salgadas: {
        title: "🍕 PIZZAS SALGADAS",
        icon: "fa-cheese",
        products: [
            { name: "Margherita", desc: "Molho, mussarela, tomate e manjericão", price: "R$ 49,90", emoji: "🍅" },
            { name: "Calabresa", desc: "Calabresa fatiada, cebola e azeitonas", price: "R$ 52,90", emoji: "🌭" },
            { name: "Portuguesa", desc: "Presunto, ovo, cebola, ervilha e queijo", price: "R$ 56,90", emoji: "🇵🇹" },
            { name: "Frango com Catupiry", desc: "Frango desfiado e catupiry original", price: "R$ 58,90", emoji: "🐔" },
            { name: "Quatro Queijos", desc: "Mussarela, provolone, parmesão e gorgonzola", price: "R$ 59,90", emoji: "🧀🧀" }
        ]
    },
    doces: {
        title: "🍫 PIZZAS DOCES",
        icon: "fa-candy-cane",
        products: [
            { name: "Chocolate com Morango", desc: "Chocolate ao leite e morangos frescos", price: "R$ 49,90", emoji: "🍓🍫" },
            { name: "Banana com Canela", desc: "Banana caramelizada, canela e leite condensado", price: "R$ 47,90", emoji: "🍌" },
            { name: "Romeu e Julieta", desc: "Goiabada e queijo mussarela cremoso", price: "R$ 49,90", emoji: "🧀🍬" }
        ]
    },
    bebidas: {
        title: "🥤 BEBIDAS",
        icon: "fa-wine-bottle",
        products: [
            { name: "Coca-Cola 2L", desc: "Geladíssima", price: "R$ 12,00", emoji: "🥤" },
            { name: "Guaraná Antarctica 2L", desc: "Original", price: "R$ 11,00", emoji: "🍹" },
            { name: "Suco Natural", desc: "Laranja, limão ou maracujá (500ml)", price: "R$ 8,90", emoji: "🍊" },
            { name: "Água Mineral", desc: "Sem gás / com gás", price: "R$ 4,50", emoji: "💧" }
        ]
    },
    combos: {
        title: "🍕🍟 COMBOS",
        icon: "fa-hand-holding-usd",
        products: [
            { name: "Combo Duo Salgada", desc: "2 pizzas grandes salgadas + refri 1.5L", price: "R$ 89,90", emoji: "🍕🍕" },
            { name: "Combo Pizza + Entrada", desc: "1 pizza grande + porção de batata frita", price: "R$ 69,90", emoji: "🍕🍟" },
            { name: "Combo Família Supreme", desc: "Pizza gigante + 2 entradas + 2l refri", price: "R$ 109,90", emoji: "👑" }
        ]
    },
    sobremesas: {
        title: "🍨 SOBREMESAS",
        icon: "fa-ice-cream",
        products: [
            { name: "Petit Gateau", desc: "Com sorvete de creme e calda de chocolate", price: "R$ 19,90", emoji: "🍫🍰" },
            { name: "Torta de Limão", desc: "Mousse de limão com merengue", price: "R$ 14,90", emoji: "🍋" },
            { name: "Brownie com Sorvete", desc: "Brownie quente + bola de sorvete", price: "R$ 18,90", emoji: "🍫🍦" }
        ]
    }
};

// Função para gerar o HTML de cada categoria
function renderMenu() {
    const container = document.getElementById('menu-container');
    if (!container) return;
    let htmlContent = '';

    for (const [key, category] of Object.entries(menuData)) {
        // Criação da seção com ID para scroll suave
        htmlContent += `
            <div class="category-section" id="section-${key}">
                <div class="category-title">
                    <i class="fas ${category.icon}"></i>
                    <span>${category.title}</span>
                </div>
                <div class="products-grid">
        `;
        // Percorrer produtos
        category.products.forEach(prod => {
            // Verifica se produto está em promoção para badge extra
            const promoBadge = prod.promo ? `<span class="badge-promo">PROMO</span>` : '';
            htmlContent += `
                <div class="product-card">
                    <div class="product-img">
                        <i class="fas fa-pizza-slice" style="font-size: 3rem; opacity: 0.8;"></i> 
                        <span style="margin-left: 8px; font-size: 2.5rem;">${prod.emoji || '🍕'}</span>
                    </div>
                    <div class="product-info">
                        <div class="product-name">
                            ${prod.name}
                            ${promoBadge}
                        </div>
                        <div class="product-desc">${prod.desc}</div>
                        <div class="product-price">${prod.price}</div>
                    </div>
                </div>
            `;
        });
        htmlContent += `</div></div>`; // Fecha grid e section
    }
    container.innerHTML = htmlContent;
}

// função para scroll suave aos clicar nos botões de atalho
function setupShortcuts() {
    const buttons = document.querySelectorAll('.cat-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const catId = btn.getAttribute('data-cat');
            if (!catId) return;
            const targetSection = document.getElementById(`section-${catId}`);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Adicionar um pequeno indicador visual de destaque ao scroll
function highlightActiveCategoryOnScroll() {
    const sections = document.querySelectorAll('.category-section');
    const navButtons = document.querySelectorAll('.cat-btn');
    if (!sections.length) return;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                if (id) {
                    const catKey = id.replace('section-', '');
                    navButtons.forEach(btn => {
                        const btnCat = btn.getAttribute('data-cat');
                        if (btnCat === catKey) {
                            btn.style.background = "#f57c00";
                            btn.style.color = "white";
                            btn.style.boxShadow = "0 4px 10px rgba(245,124,0,0.5)";
                        } else {
                            btn.style.background = "#fff0e0";
                            btn.style.color = "#bf360c";
                            btn.style.boxShadow = "none";
                        }
                    });
                }
            }
        });
    }, { threshold: 0.4 });
    sections.forEach(section => observer.observe(section));
}

// Inicialização
function init() {
    renderMenu();
    setupShortcuts();
    // Aguardar um pouco para os elementos estarem no DOM e aplicar o highlight
    setTimeout(() => {
        highlightActiveCategoryOnScroll();
    }, 100);
}

// Executar quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}