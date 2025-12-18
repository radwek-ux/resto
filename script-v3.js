const products = [
    { id: 1, name: "Canvas Trench", price: 1850000, img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80" },
    { id: 2, name: "Raw Denim Kit", price: 950000, img: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80" },
    { id: 3, name: "Brushed Mohair", price: 2100000, img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80" },
    { id: 4, name: "Leather Vessel", price: 3200000, img: "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=800&q=80" },
    { id: 5, name: "Studio Glasses", price: 750000, img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80" },
    { id: 6, name: "Form Hat", price: 450000, img: "https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?auto=format&fit=crop&w=800&q=80" },
    { id: 7, name: "Minimal Watch", price: 4100000, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80" },
    { id: 8, name: "Scented Balm", price: 350000, img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80" },
    { id: 9, name: "Canvas Boot", price: 2400000, img: "https://images.unsplash.com/photo-1699779328119-ff71af60a19b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNhbnZhcyUyMGJvb3R8ZW58MHx8MHx8fDA%3D" },
    { id: 10, name: "Wool Wrap", price: 1100000, img: "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=800&q=80" },
    { id: 11, name: "Brass Keyring", price: 150000, img: "https://images.unsplash.com/photo-1581351123004-757df051db8e?auto=format&fit=crop&w=800&q=80" },
    { id: 12, name: "Stone Bowl", price: 650000, img: "https://images.unsplash.com/photo-1579032121374-31c8ba70ec65?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHN0b25lJTIwYm93bHxlbnwwfHwwfHx8MA%3D%3D" },
    { id: 13, name: "Paper Journal", price: 250000, img: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=800&q=80" },
    { id: 14, name: "Linen Tote", price: 550000, img: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=800&q=80" },
    { id: 15, name: "Ash Table Lamp", price: 2900000, img: "https://images.unsplash.com/photo-1689519304039-6662ac14e89a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8YXNoJTIwdGFibGUlMjBsYW1wfGVufDB8fDB8fHww" }
];

let cart = [];

function init() {
    const list = document.getElementById('product-list');
    list.innerHTML = products.map(p => `
        <div class="product-v3">
            <div class="img-v3-wrap">
                <img src="${p.img}" alt="${p.name}">
            </div>
            <div class="info-v3">
                <h3>${p.name}</h3>
                <span>Rp ${p.price.toLocaleString('id-ID')}</span>
                <button class="add-v3" onclick="addToCart(${p.id})">ADD TO COLLECTION</button>
            </div>
        </div>
    `).join('');
}

function addToCart(id) {
    const p = products.find(x => x.id === id);
    cart.push(p);
    updateCart();
    toggleCart(); // Auto open
}

function updateCart() {
    document.getElementById('cart-count').innerText = cart.length;
    const items = document.getElementById('cart-items');
    items.innerHTML = cart.map((item, i) => `
        <div style="display:flex; justify-content:space-between; margin-bottom:30px; border-bottom: 1px solid rgba(230,226,211,0.1); padding-bottom: 15px;">
            <div>
                <h4 style="font-family:'Oswald', sans-serif; font-size: 1.2rem;">${item.name}</h4>
                <p style="font-size: 0.8rem; color: var(--accent); margin-top: 5px;">Rp ${item.price.toLocaleString('id-ID')}</p>
            </div>
            <button onclick="remove(${i})" style="background:none; border:none; color:var(--text); opacity:0.5; cursor:pointer;">REMOVE</button>
        </div>
    `).join('');
    
    const total = cart.reduce((acc, curr) => acc + curr.price, 0);
    document.getElementById('total-price').innerText = `Rp ${total.toLocaleString('id-ID')}`;
}

function remove(i) { cart.splice(i, 1); updateCart(); }
function toggleCart() { document.getElementById('side-cart').classList.toggle('active'); }
function openPayment() { document.getElementById('pay-modal').style.display = 'flex'; }
function closePayment() { document.getElementById('pay-modal').style.display = 'none'; }

function confirmWA() {
    const total = document.getElementById('total-price').innerText;
    window.open(`https://wa.me/6281234567890?text=Editorial%20Order:%20${total}`);
}

init();