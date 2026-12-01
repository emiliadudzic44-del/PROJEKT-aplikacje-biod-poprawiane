const defaultAttractions = [
    { id: 1, name: "Zamek w Łańcucie", city: "Łańcut", type: "Zabytek", cost: 46.00, rating: 4.6, imageUrl: "https://upload.wikimedia.org/wikipedia/commons/0/08/Zamek_-_Lancut.jpg", isApproved: true },
    { id: 2, name: "Połonina Wetlińska", city: "Cisna", type: "Natura", cost: 11.00, rating: 4.9, imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVboxNYZrJmc4Rn_R9SMOcdzoMf5g3cJLwFOKRH-jKqg&s=10", isApproved: true },
    { id: 3, name: "Zapora Solina", city: "Solina", type: "Rozrywka", cost: 0.00, rating: 4.7, imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOggROXRfudXxfDQhCrcoMCZOWhADhkkkZEZuZrOmy9aJNF-R0twsD4g0&s=10", isApproved: true },
    { id: 4, name: "Muzeum Budownictwa Ludowego w Sanoku", city: "Sanok", type: "Zabytek", cost: 32.00, rating: 4.7, imageUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Pog%C3%B3rze_zach._skansen_Sanok.jpg?utm_source=pl.wikipedia.org&utm_campaign=index&utm_content=original", isApproved: true },
    { id: 5, name: "Bieszczadzki Park Narodowy", city: "Ustrzyki Górne", type: "Natura", cost: 11.00, rating: 4.9, imageUrl: "https://bdpn.gov.pl/uploads/thumbs/66ad4f678412f466910203.webp", isApproved: true },
    { id: 6, name: "Rzeszowskie Piwnice", city: "Rzeszów", type: "Zabytek", cost: 25.00, rating: 4.7, imageUrl: "https://cdn.podroze.onet.pl/1/0Kxk9lBaHR0cHM6Ly9vY2RuLmV1L3B1bHNjbXMvTURBXy83ZmZmMjQ1YjNjMmVhMDQzMTNkMzI2ZGQ2MTlmNjcwNy5qcGeSlQMAGc0DIM0BwpMFzQlgzQTs3gACoTAHoTEE", isApproved: true },
    { id: 7, name: "Zamek Baranów Sandomierski", city: "Baranów Sandomierski", type: "Zabytek", cost: 32.00, rating: 4.5, imageUrl: "https://r.profitroom.com/zamekwbaranowiesandomierskim/images/202502181000170.ogr_d_4ang.jpg", isApproved: true },
    { id: 8, name: "Rezerwat Prządki", city: "Korczyna", type: "Natura", cost: 0.00, rating: 4.8, imageUrl: "https://upload.wikimedia.org/wikipedia/commons/3/32/Przadki_6.jpg?utm_source=pl.wikipedia.org&utm_campaign=index&utm_content=original", isApproved: true },
    { id: 9, name: "Kolej Gondolowa w Solinie", city: "Solina", type: "Rozrywka", cost: 49.00, rating: 4.8, imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-8nPpObzxOD_L-QSjDcZXYjl9Rdc-etBHeduKS2q6QE2wWQXdl74qeJim&s=10", isApproved: true },
    { id: 10, name: "Arboretum Bolestraszyce", city: "Bolestraszyce", type: "Natura", cost: 27.00, rating: 4.7, imageUrl: "https://mynaszlaku.pl/wp-content/uploads/2021/07/arboretum-bol-wpis.jpg", isApproved: true },
    { id: 11, name: "Bieszczadzka Kolejka Leśna", city: "Majdan", type: "Rozrywka", cost: 47.00, rating: 4.5, imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTm_3ZMzkR_e5kgJiH1AeW2G8KP4tFWA02RfRAxLdnUstxWYEKLpN4FB-A&s=10", isApproved: true },
    { id: 12, name: "Centrum Dziedzictwa Szkła w Krośnie", city: "Krosno", type: "Rozrywka", cost: 33.00, rating: 4.7, imageUrl: "https://miastoszkla.pl/wp-content/uploads/2021/02/17_1533659834.jpg", isApproved: true },
    { id: 13, name: "Klasztor Zagórz", city: "Zagórz", type: "Zabytek", cost: 20.00, rating: 4.7, imageUrl: "https://bieszczader.pl/wp-content/uploads/2017/12/PC260162.jpg", isApproved: true },
    { id: 14, name: "Cerkiew pw. Michała Archanioła", city: "Turzańsk", type: "Zabytek", cost: 0.00, rating: 4.6, imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj47osxM-W33_Ilw1QiAs7Tx6nwfRQfP1ZFDfXDl83gw&s=10", isApproved: true },
    { id: 15, name: "Wodospad w Iwli", city: "Iwla", type: "Natura", cost: 0.00, rating: 4.6, imageUrl: "https://www.aktywniwpodrozy.pl/wp-content/uploads/2024/02/Wodospad-Iwla-aktywniwpodrozy-01-sm.jpg", isApproved: true }
];

// Zabezpieczenie przed Stored XSS
function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, function (char) {
        const entities = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };

        return entities[char];
    });
}

function safeLoadJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return fallback;
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : fallback;
    } catch (err) {
        console.warn(`Wykryto uszkodzone dane JSON w kluczu "${key}". Przywracanie danych domyślnych.`, err);
        return fallback;
    }
}

let attractions = safeLoadJSON('podkarpacie_data', structuredClone(defaultAttractions));
let users = safeLoadJSON('podkarpacie_users', [{ username: 'admin', password: 'admin123' }]);
let reviews = safeLoadJSON('podkarpacie_reviews', [
    { id: 101, attractionId: 1, user: "JanKowalski", text: "Przepiękne miejsce, warte zobaczenia!", rating: 5, isApproved: true },
    { id: 102, attractionId: 1, user: "Anna_M", text: "Znakomity przewodnik i niesamowite wnętrza zamku.", rating: 5, isApproved: true },
    { id: 103, attractionId: 2, user: "Piotr_B", text: "Widoki na szlaku zapierają dech w piersiach", rating: 5, isApproved: true },
    { id: 104, attractionId: 3, user: "KatarzynaW", text: "Fajny spacer po koronie zapory, polecam wieczorem.", rating: 4, isApproved: true },
    { id: 105, attractionId: 6, user: "Marek_Rz", text: "Interaktywne wystawy, super dla całej rodziny.", rating: 5, isApproved: true },
    { id: 106, attractionId: 9, user: "Tomasz_S", text: "Przejazd kolejką robi niesamowite wrażenie na dzieciach.", rating: 5, isApproved: true }
]);
// Sesja jest przechowywana tylko w pamięci aplikacji.
// Wartość podmieniona ręcznie w Local Storage nie przywróci uprawnień.
let currentUser = null;
let myPlan = [];

let chartInstance = null;
let expectedFormCaptcha = 0;
let expectedLoginCaptcha = 0;
// Ograniczenie liczby nieudanych prób logowania
const MAX_LOGIN_ATTEMPTS = 5;
const LOGIN_LOCK_DURATION = 30 * 1000;

let failedLoginAttempts =
    Number(localStorage.getItem('podkarpacie_login_attempts')) || 0;

let loginLockedUntil =
    Number(localStorage.getItem('podkarpacie_login_locked_until')) || 0;
let currentPage = 1;
const rowsPerPage = 5;

// Generowanie solonego skrótu hasła przy użyciu PBKDF2
async function hashPassword(password) {
    const encoder = new TextEncoder();
    const salt = crypto.getRandomValues(new Uint8Array(16));

    const keyMaterial = await crypto.subtle.importKey(
        'raw',
        encoder.encode(password),
        'PBKDF2',
        false,
        ['deriveBits']
    );

    const hashBuffer = await crypto.subtle.deriveBits(
        {
            name: 'PBKDF2',
            salt: salt,
            iterations: 310000,
            hash: 'SHA-256'
        },
        keyMaterial,
        256
    );

    const toHex = bytes =>
        Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');

    return {
        salt: toHex(salt),
        hash: toHex(new Uint8Array(hashBuffer)),
        algorithm: 'PBKDF2-SHA256',
        iterations: 310000
    };
}

// Weryfikacja hasła podczas logowania
async function verifyPassword(password, storedPassword) {
    if (!storedPassword || !storedPassword.salt || !storedPassword.hash) {
        return false;
    }

    const encoder = new TextEncoder();
    const salt = new Uint8Array(
        storedPassword.salt.match(/.{2}/g).map(byte => parseInt(byte, 16))
    );

    const keyMaterial = await crypto.subtle.importKey(
        'raw',
        encoder.encode(password),
        'PBKDF2',
        false,
        ['deriveBits']
    );

    const hashBuffer = await crypto.subtle.deriveBits(
        {
            name: 'PBKDF2',
            salt: salt,
            iterations: storedPassword.iterations,
            hash: 'SHA-256'
        },
        keyMaterial,
        256
    );

    const calculatedHash = Array.from(new Uint8Array(hashBuffer))
        .map(byte => byte.toString(16).padStart(2, '0'))
        .join('');

    return calculatedHash === storedPassword.hash;
}

// Migracja istniejących haseł zapisanych otwartym tekstem
async function migratePasswordsToHashes() {
    let changed = false;

    for (const user of users) {
        if (typeof user.password === 'string') {
            user.passwordHash = await hashPassword(user.password);
            delete user.password;
            changed = true;
        }
    }

    if (changed) {
        saveToStorage();
    }
}

async function saveToStorage() {
    localStorage.setItem('podkarpacie_data', JSON.stringify(attractions));
    localStorage.setItem('podkarpacie_users', JSON.stringify(users));
    localStorage.setItem('podkarpacie_reviews', JSON.stringify(reviews));
    await updateDataIntegityHash();
    
    if (currentUser) {
        localStorage.setItem(`plan_${currentUser}`, JSON.stringify(myPlan));
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    await migratePasswordsToHashes();
    setupNavigation();
    setupThemeToggle();
    setupImageModal();
    checkAuthSession();
    renderTable();
    renderPlan();
    updateDashboard();
    initChart();
    generateCaptchas();

    document.querySelector('#search-input').addEventListener('input', () => { currentPage = 1; renderTable(); });
    document.querySelector('#filter-type').addEventListener('change', () => { currentPage = 1; renderTable(); });
    document.querySelector('#sort-select').addEventListener('change', () => { currentPage = 1; renderTable(); });
    document.querySelector('#add-form').addEventListener('submit', handleAddForm);
    
    document.querySelector('#btn-login').addEventListener('click', handleLogin);
    document.querySelector('#btn-register').addEventListener('click', handleRegister);
    document.querySelector('#btn-logout').addEventListener('click', handleLogout);
    document.querySelector('#admin-show-pending').addEventListener('click', toggleAdminView);

    document.querySelector('#prev-page').addEventListener('click', () => {
        if (currentPage > 1) { currentPage--; renderTable(); }
    });
    document.querySelector('#next-page').addEventListener('click', () => {
        currentPage++; renderTable();
    });

    await verifyDataIntegrity();
    const verifyDbBtn = document.getElementById('btn-verify-db');
    if (verifyDbBtn) {
        verifyDbBtn.addEventListener('click', verifyDataIntegrity);
    }
    let demoAesKey = null, demoIv = null, demoCipher = null;
    const encBtn = document.getElementById('btn-aes-encrypt');
    const decBtn = document.getElementById('btn-aes-decrypt');

    if (encBtn && decBtn) {
        encBtn.addEventListener('click', async () => {
            const plainText = document.getElementById('aes-plaintext').value;
            demoAesKey = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
            demoIv = crypto.getRandomValues(new Uint8Array(12));
            demoCipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: demoIv }, demoAesKey, new TextEncoder().encode(plainText));

            const exportedKey = await crypto.subtle.exportKey('jwk', demoAesKey);
            const toB64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));

            document.getElementById('aes-key-out').textContent = exportedKey.k;
            document.getElementById('aes-iv-out').textContent = toB64(demoIv);
            document.getElementById('aes-cipher-out').textContent = toB64(demoCipher);
            document.getElementById('aes-decrypted-out').textContent = '(oczekuje na deszyfrowanie...)';
            document.getElementById('aes-result-box').classList.remove('hidden');
            decBtn.disabled = false;
        });

        decBtn.addEventListener('click', async () => {
            if (!demoAesKey || !demoIv || !demoCipher) return;
            const decrypted = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: demoIv }, demoAesKey, demoCipher);
            document.getElementById('aes-decrypted-out').textContent = new TextDecoder().decode(decrypted);
        });
    }
});

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-btn');
    const scrollBtns = document.querySelectorAll('.scroll-btn');
    const pageBtns = document.querySelectorAll('.page-btn');

    function switchView(targetId) {
        document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

        const targetTab = document.querySelector(`#${targetId}`);
        if (targetTab) targetTab.classList.add('active');

        const activeNavBtn = document.querySelector(`.nav-btn[data-target="${targetId}"]`);
        if (activeNavBtn) activeNavBtn.classList.add('active');

        if (targetId === 'start') setTimeout(initChart, 100);
    }

    function scrollToSection(sectionId) {
        switchView('start');
        setTimeout(() => {
            const section = document.querySelector(`#${sectionId}`);
            if (section) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight || 70;
                const elementPosition = section.getBoundingClientRect().top + window.pageYOffset;
                window.scrollTo({ top: elementPosition - navbarHeight - 20, behavior: 'smooth' });
            }
        }, 50);
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetView = link.getAttribute('data-target');
            const scrollTarget = link.getAttribute('data-scroll');
            switchView(targetView);
            if (scrollTarget) scrollToSection(scrollTarget);
            else window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    scrollBtns.forEach(btn => {
        btn.addEventListener('click', () => scrollToSection(btn.getAttribute('data-scroll')));
    });

    pageBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            switchView(btn.getAttribute('data-target'));
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
}

function setupThemeToggle() {
    const btn = document.getElementById('theme-toggle');
    const isDark = localStorage.getItem('theme') === 'dark';
    if (isDark) document.body.classList.add('dark-mode');
    
    btn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
    });
}

function setupImageModal() {
    const modal = document.getElementById('photoModal');
    const modalImg = document.getElementById('modalImg');
    const modalCaption = document.getElementById('modalCaption');
    const figures = document.querySelectorAll('.hero-gallery figure');

    figures.forEach(figure => {
        const img = figure.querySelector('img');
        const caption = figure.querySelector('figcaption');
        img.style.cursor = 'pointer';
        img.addEventListener('click', () => {
            modal.style.display = 'flex';
            modalImg.src = img.src;
            modalCaption.textContent = caption ? caption.textContent : '';
        });
    });

    modal.addEventListener('click', () => { modal.style.display = 'none'; });
}

function renderTable() {
    const tbody = document.querySelector('#attractions-tbody');
    if (!tbody) return;

    const query = document.querySelector('#search-input').value.toLowerCase().trim();
    const type = document.querySelector('#filter-type').value;
    const sort = document.querySelector('#sort-select').value;

    let list = attractions.filter(item => {
        const matchesQuery = item.name.toLowerCase().includes(query) || item.city.toLowerCase().includes(query);
        const matchesType = type === 'all' || item.type === type;
        const matchesApproval = item.isApproved === true;
        return matchesQuery && matchesType && matchesApproval;
    });

    if (sort === 'price-asc') list.sort((a, b) => a.cost - b.cost);
    if (sort === 'price-desc') list.sort((a, b) => b.cost - a.cost);
    if (sort === 'rating-desc') list.sort((a, b) => b.rating - a.rating);

    const totalPages = Math.ceil(list.length / rowsPerPage) || 1;
    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;

    const start = (currentPage - 1) * rowsPerPage;
    const paginatedList = list.slice(start, start + rowsPerPage);

    tbody.innerHTML = '';

    paginatedList.forEach(item => {
        const tr = document.createElement('tr');
        const inPlan = myPlan.some(p => p.id === item.id);
        const isAdmin = currentUser === 'admin';

        tr.innerHTML = `
            <td>
                <button type="button" onclick="openDetailsModal(${item.id})" style="background: none; border: none; color: var(--primary-color); font-weight: bold; text-decoration: underline; padding: 0; font-size: 0.9rem; text-align: left;">
                    ${item.name}
                </button>
            </td>
            <td>${item.city}</td>
            <td>${item.type}</td>
            <td>${item.cost === 0 ? 'Darmowe' : item.cost.toFixed(2) + ' PLN'}</td>
            <td>⭐ ${item.rating.toFixed(1)}</td>
            <td>
                <button type="button" class="btn btn-secondary btn-sm" ${!currentUser ? 'disabled style="opacity:0.5" title="Zaloguj się"' : (inPlan ? 'disabled style="opacity:0.5"' : '')}>
                    ${inPlan ? 'Dodano ✓' : 'Dodaj do planu'}
                </button>
                ${isAdmin ? `<button type="button" class="btn btn-btn-delete btn-sm" onclick="deleteAttractionFromBase(${item.id})" style="margin-left: 5px;">Usuń</button>` : ''}
            </td>
        `;

        if (currentUser && !inPlan) {
            tr.querySelector('.btn-secondary').addEventListener('click', () => addToPlan(item.id));
        }
        tbody.appendChild(tr);
    });

    document.querySelector('#page-info').textContent = `Strona ${currentPage} z ${totalPages}`;
    document.querySelector('#prev-page').disabled = currentPage === 1;
    document.querySelector('#next-page').disabled = currentPage === totalPages || totalPages === 0;
}

// Modal Szczegółów
window.openDetailsModal = function(id) {
    const item = attractions.find(a => a.id === id);
    if (!item) return;

    document.getElementById('det-name').textContent = item.name;
    document.getElementById('det-location').textContent = `Lokalizacja: ${item.city} | Kategoria: ${item.type}`;
    
    const imgEl = document.getElementById('det-img');
    imgEl.src = item.imageUrl || "https://upload.wikimedia.org/wikipedia/commons/0/08/Zamek_-_Lancut.jpg";

    document.getElementById('det-info').innerHTML = `
        <strong>Koszt wstępu:</strong> ${item.cost === 0 ? 'Darmowe' : item.cost.toFixed(2) + ' PLN'}<br>
        <strong>Średnia ocena:</strong> ⭐ ${item.rating.toFixed(1)}
    `;

    const itemReviews = reviews.filter(r => r.attractionId === item.id && r.isApproved);
    const reviewsDiv = document.getElementById('det-reviews');
    
    if (itemReviews.length === 0) {
        reviewsDiv.innerHTML = '<p style="color: var(--text-muted); font-size: 0.85rem; text-align: center; padding: 0.5rem;">Brak opinii dla tej atrakcji. Bądź pierwsza!</p>';
    } else {
        let revHtml = '';
        itemReviews.forEach(r => {
            revHtml += `<div style="border-bottom: 1px solid var(--border-color); padding: 6px 0; font-size: 0.85rem; color: var(--text-color);">
                <strong style="color: var(--primary-color);">${escapeHTML(r.user)}</strong> (⭐ ${r.rating}):<br>
                <span style="color: var(--text-color); font-style: italic;">"${escapeHTML(r.text)}"</span>
            </div>`;
        });
        reviewsDiv.innerHTML = revHtml;
    }

    const reviewBtn = document.getElementById('det-review-btn');
    if (currentUser) {
        reviewBtn.style.display = 'inline-block';
        reviewBtn.onclick = () => {
            closeDetailsModal();
            openReviewModal(item.id);
        };
    } else {
        reviewBtn.style.display = 'none';
    }

    document.getElementById('detailsModal').style.display = 'flex';
};

window.closeDetailsModal = function() {
    document.getElementById('detailsModal').style.display = 'none';
};

function addToPlan(id) {
    if (!currentUser) { alert("Musisz być zalogowany, aby dodawać obiekty do planu!"); return; }
    const item = attractions.find(a => a.id === id);
    if (item) { myPlan.push(item); saveToStorage(); renderPlan(); renderTable(); }
}

function removeFromPlan(id) {
    myPlan = myPlan.filter(p => p.id !== id);
    saveToStorage(); renderPlan(); renderTable();
}

function renderPlan() {
    const planTbody = document.querySelector('#plan-tbody');
    if (!planTbody) return;
    planTbody.innerHTML = '';
    let sum = 0;

    if (!currentUser) {
        planTbody.innerHTML = '<tr><td colspan="4" style="text-align:center; color:var(--text-muted); padding:2rem;">Zaloguj się w zakładce "Konto", aby zobaczyć swój plan wycieczki.</td></tr>';
    } else if (myPlan.length === 0) {
        planTbody.innerHTML = '<tr><td colspan="4" style="text-align:center; color:var(--text-muted); padding:2rem;">Brak wybranych atrakcji w Twoim planie. Przejdź do zakładki "Dane", aby je dodać.</td></tr>';
    } else {
        myPlan.forEach(item => {
            sum += item.cost;
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${item.name}</strong></td>
                <td>${item.city}</td>
                <td>${item.cost === 0 ? 'Darmowe' : item.cost.toFixed(2) + ' PLN'}</td>
                <td><button type="button" class="btn-btn-delete">Usuń</button></td>
            `;
            tr.querySelector('button').addEventListener('click', () => removeFromPlan(item.id));
            planTbody.appendChild(tr);
        });
    }
    document.querySelector('#plan-total').textContent = `${sum.toFixed(2)} PLN`;
}

function updateDashboard() {
    const approved = attractions.filter(a => a.isApproved);
    const total = approved.length;
    const free = approved.filter(a => a.cost === 0).length;
    const avg = total > 0 ? (approved.reduce((s, a) => s + a.cost, 0) / total).toFixed(2) : '0.00';

    document.querySelector('#kpi-total').textContent = total;
    document.querySelector('#kpi-avg').textContent = `${avg} PLN`;
    document.querySelector('#kpi-free').textContent = free;
}

function initChart() {
    const chartCanvas = document.querySelector('#attractionsChart');
    if (!chartCanvas) return;
    if (chartInstance) chartInstance.destroy();

    const approved = attractions.filter(a => a.isApproved);
    const zabytek = approved.filter(a => a.type === 'Zabytek').length;
    const natura = approved.filter(a => a.type === 'Natura').length;
    const rozrywka = approved.filter(a => a.type === 'Rozrywka').length;

    const ctx = chartCanvas.getContext('2d');
    chartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Zabytki', 'Natura', 'Rozrywka'],
            datasets: [{
                data: [zabytek, natura, rozrywka],
                backgroundColor: ['#be3c33', '#18b62a', '#dbdb15'],
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
        }
    });
}

function generateCaptchas() {
    const n1 = Math.floor(Math.random() * 9) + 1;
    const n2 = Math.floor(Math.random() * 9) + 1;
    expectedFormCaptcha = n1 + n2;
    const formQ = document.querySelector('#captcha-question');
    if (formQ) formQ.textContent = `${n1} + ${n2}`;

    const n3 = Math.floor(Math.random() * 9) + 1;
    const n4 = Math.floor(Math.random() * 9) + 1;
    expectedLoginCaptcha = n3 + n4;
    const loginQ = document.querySelector('#login-captcha-question');
    if (loginQ) loginQ.textContent = `${n3} + ${n4}`;
}


function handleAddForm(e) {
    e.preventDefault();

    const msgEl = document.querySelector('#form-message');
    const showError = (message) => {
        msgEl.textContent = message;
        msgEl.className = 'message';
        msgEl.style = 'background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5;';
        msgEl.classList.remove('hidden');
    };

    const name = document.querySelector('#form-name').value.trim();
    const city = document.querySelector('#form-city').value.trim();
    const type = document.querySelector('#form-type').value.trim();
    const costValue = document.querySelector('#form-cost').value.trim();
    const ratingValue = document.querySelector('#form-rating').value.trim();
    const email = document.querySelector('#form-email').value.trim();
    const zip = document.querySelector('#form-zip').value.trim();
    const imageUrl = document.querySelector('#form-url').value.trim();
    const termsChecked = document.querySelector('#form-terms').checked;
    const captchaValue = document.querySelector('#form-captcha').value.trim();

    const cost = Number(costValue);
    const rating = Number(ratingValue);
    const captcha = Number(captchaValue);

    // Walidacja danych niezależna od atrybutów HTML5
    if (
        name.length < 3 ||
        name.length > 100 ||
        city.length < 2 ||
        city.length > 80 ||
        costValue === '' ||
        !Number.isFinite(cost) ||
        cost < 0 ||
        cost > 10000 ||
        ratingValue === '' ||
        !Number.isFinite(rating) ||
        rating < 1 ||
        rating > 5
    ) {
        showError('Nieprawidłowe dane. Sprawdź nazwę, miasto, typ, cenę i ocenę.');
        return;
    }

    if (email.length > 120 || !EMAIL_REGEX.test(email)) {
        showError('Podaj poprawny adres e-mail zgłaszającego.');
        return;
    }

    if (zip.length > 6 || !ZIP_REGEX.test(zip)) {
        showError('Nieprawidłowy kod pocztowy. Wymagany format XX-XXX (np. 35-001).');
        return;
    }

    if (!imageUrl || imageUrl.length > 500) {
        showError('Podaj adres URL obrazka.');
        return;
    }
    try {
        const url = new URL(imageUrl);
        if (!['http:', 'https:'].includes(url.protocol)) {
            showError('Podaj prawidłowy adres obrazka (HTTP lub HTTPS).');
            return;
        }
    } catch {
        showError('Podaj prawidłowy adres obrazka.');
        return;
    }

    if (!termsChecked) {
        showError('Musisz potwierdzić oświadczenie o prawdziwości danych.');
        return;
    }

    const isDuplicate = attractions.some(
        a => a.name.toLowerCase() === name.toLowerCase() && a.city.toLowerCase() === city.toLowerCase()
    );
    if (isDuplicate) {
        showError('Taka atrakcja w podanej miejscowości już istnieje w bazie.');
        return;
    }

    // Weryfikacja CAPTCHA
    if (
        captchaValue === '' ||
        !Number.isInteger(captcha) ||
        captcha !== expectedFormCaptcha
    ) {
        showError('Błąd weryfikacji. Zły wynik obliczeń.');
        generateCaptchas();
        document.querySelector('#form-captcha').value = '';
        return;
    }

    attractions.push({
        id: Date.now(),
        name,
        city,
        type,
        cost,
        rating,
        imageUrl,
        isApproved: false,
        submittedBy: currentUser || 'Anonim'
    });

    saveToStorage();

    msgEl.textContent = 'Atrakcja zgłoszona! Oczekuje na weryfikację przez administratora.';
    msgEl.className = 'message success';
    msgEl.style = '';
    msgEl.classList.remove('hidden');

    document.querySelector('#add-form').reset();
    generateCaptchas();
}

function checkAuthSession() {
    const authContainer = document.querySelector('#auth-container');
    const userDashboard = document.querySelector('#user-dashboard');
    const adminSubpanel = document.querySelector('#admin-subpanel');
    const userActivity = document.querySelector('#user-activity');
    const userPlanBtn = document.querySelector('#btn-user-plan');
    const usernameSpan = document.querySelector('#current-username');

    if (currentUser) {
        authContainer.classList.add('hidden');
        userDashboard.classList.remove('hidden');
        usernameSpan.textContent = currentUser;

        if (currentUser === 'admin') {
            if (userActivity) userActivity.classList.add('hidden');
            if (userPlanBtn) userPlanBtn.classList.add('hidden');
            adminSubpanel.classList.remove('hidden');
        } else {
            if (userActivity) userActivity.classList.remove('hidden');
            if (userPlanBtn) userPlanBtn.classList.remove('hidden');
            adminSubpanel.classList.add('hidden');
            renderUserActivity();
        }
    } else {
        authContainer.classList.remove('hidden');
        userDashboard.classList.add('hidden');
    }
}

const ZIP_REGEX = /^\d{2}-\d{3}$/;
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]{1,64}@[a-zA-Z0-9.-]{1,190}\.[a-zA-Z]{2,10}$/;
const USERNAME_REGEX = /^[a-zA-Z0-9_-]{3,20}$/;
async function handleRegister() {
    const user = document.querySelector('#reg-user').value.trim();
    const pass = document.querySelector('#reg-pass').value.trim();
    const msg = document.querySelector('#reg-message');

    if (user.length > 20 || !USERNAME_REGEX.test(user)) {
    msg.textContent = "Login musi mieć 3–20 znaków i zawierać wyłącznie litery, cyfry, '_' lub '-'.";
    msg.style.cssText = "background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5;";
    msg.classList.remove('hidden');
    return;
}

if (pass.length < 8 || pass.length > 64) {
    msg.textContent = "Hasło musi mieć od 8 do 64 znaków!";
    msg.style.cssText = "background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5;";
    msg.classList.remove('hidden');
    return;
}

    if (users.some(u => u.username === user)) {
        msg.textContent = "Taki użytkownik już istnieje!";
        msg.style = "background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5;";
        msg.classList.remove('hidden');
        return;
    }

        const passwordHash = await hashPassword(pass);
    
    users.push({
        username: user,
        passwordHash: passwordHash
    });
    
    saveToStorage();

    msg.textContent = "Konto utworzone! Możesz się teraz zalogować.";
    msg.style = "background: #dcfce7; color: #166534; border: 1px solid #bbf7d0;";
    msg.classList.remove('hidden');
    document.querySelector('#reg-user').value = '';
    document.querySelector('#reg-pass').value = '';
}

async function handleLogin() {
    const user = document.querySelector('#login-user').value.trim();
    const pass = document.querySelector('#login-pass').value.trim();
    const captchaVal = parseInt(document.querySelector('#login-captcha').value);
    const errorEl = document.querySelector('#login-error');

    // Sprawdzenie, czy blokada nadal obowiązuje
    if (loginLockedUntil > Date.now()) {
        const remaining = Math.ceil((loginLockedUntil - Date.now()) / 1000);

        errorEl.textContent =
            `Zbyt wiele nieudanych prób. Spróbuj ponownie za ${remaining} s.`;

        errorEl.classList.remove('hidden');
        return;
    }

    // Usunięcie blokady po upływie czasu
    if (loginLockedUntil > 0 && loginLockedUntil <= Date.now()) {
        failedLoginAttempts = 0;
        loginLockedUntil = 0;

        localStorage.removeItem('podkarpacie_login_attempts');
        localStorage.removeItem('podkarpacie_login_locked_until');
    }

    // Sprawdzenie CAPTCHA
    if (isNaN(captchaVal) || captchaVal !== expectedLoginCaptcha) {
        errorEl.textContent =
            'Błąd weryfikacji. Wpisz poprawny wynik działania!';

        errorEl.classList.remove('hidden');
        generateCaptchas();
        document.querySelector('#login-captcha').value = '';
        return;
    }

    const foundUser = users.find(u => u.username === user);

    const passwordCorrect = foundUser
        ? await verifyPassword(pass, foundUser.passwordHash)
        : false;

    if (passwordCorrect) {
        // Poprawne logowanie – wyzerowanie licznika
        failedLoginAttempts = 0;
        loginLockedUntil = 0;

        localStorage.removeItem('podkarpacie_login_attempts');
        localStorage.removeItem('podkarpacie_login_locked_until');

        currentUser = user;
        myPlan = JSON.parse(localStorage.getItem(`plan_${currentUser}`)) || [];

        saveToStorage();
        checkAuthSession();
        renderTable();
        renderPlan();

        errorEl.classList.add('hidden');

        document.querySelector('#login-user').value = '';
        document.querySelector('#login-pass').value = '';
        document.querySelector('#login-captcha').value = '';

    } else {
        // Zwiększenie licznika błędnych prób
        failedLoginAttempts++;

        localStorage.setItem(
            'podkarpacie_login_attempts',
            failedLoginAttempts
        );

        if (failedLoginAttempts >= MAX_LOGIN_ATTEMPTS) {
            loginLockedUntil = Date.now() + LOGIN_LOCK_DURATION;

            localStorage.setItem(
                'podkarpacie_login_locked_until',
                loginLockedUntil
            );

            errorEl.textContent =
                'Zbyt wiele nieudanych prób logowania. Konto zostało czasowo zablokowane na 30 sekund.';

        } else {
            const remainingAttempts =
                MAX_LOGIN_ATTEMPTS - failedLoginAttempts;

            errorEl.textContent =
                `Błędny login lub hasło! Pozostało prób: ${remainingAttempts}.`;
        }

        errorEl.classList.remove('hidden');

        generateCaptchas();
        document.querySelector('#login-captcha').value = '';
    }
}

function handleLogout() {
    currentUser = null;
    myPlan = [];

    checkAuthSession();
    renderTable();
    renderPlan();
    generateCaptchas();
}

function toggleAdminView() {
        if (currentUser !== 'admin') {
        alert('Brak uprawnień administratora!');
        return;
    }
    const pending = attractions.filter(a => !a.isApproved);
    const pendingReviews = reviews.filter(r => !r.isApproved);
    const listContainer = document.querySelector('#admin-pending-list');
    listContainer.style.display = 'block';

    if (pending.length === 0 && pendingReviews.length === 0) {
        listContainer.innerHTML = '<p style="color: var(--text-muted); font-weight: bold;">Brak obiektów i opinii oczekujących na weryfikację.</p>';
        return;
    }
    
    let html = '';
    
    if (pending.length > 0) {
        html += '<h4 style="color: var(--primary-color); margin-bottom: 0.5rem;">Oczekujące atrakcje:</h4>';
        html += '<ul style="list-style: none; padding: 0; margin-bottom: 1rem;">';
        pending.forEach(p => {
            const costText = p.cost === 0 ? 'Darmowe' : `${p.cost.toFixed(2)} PLN`;
            html += `
                <li style="padding: 0.85rem; border: 1px solid var(--border-color); border-radius: 6px; margin-bottom: 0.5rem; display: flex; justify-content: space-between; align-items: center; background: var(--bg-color);">
                    <span><strong>${p.name}</strong> (${p.city}) — <span style="color: var(--text-muted);">${p.type}</span> | <strong>Koszt:</strong> ${costText} | ⭐ <strong>${p.rating}</strong></span>
                    <div>
                        <button onclick="approveAttraction(${p.id})" class="btn btn-primary btn-sm">Akceptuj</button>
                        <button onclick="rejectAttraction(${p.id})" class="btn btn-btn-delete btn-sm" style="margin-left: 0.5rem;">Odrzuć</button>
                    </div>
                </li>
            `;
        });
        html += '</ul>';
    }

    if (pendingReviews.length > 0) {
        html += '<h4 style="color: var(--primary-color); margin: 1rem 0 0.5rem 0;">Oczekujące opinie:</h4>';
        html += '<ul style="list-style: none; padding: 0; margin-bottom: 1rem;">';
        pendingReviews.forEach(r => {
            const attr = attractions.find(a => a.id === r.attractionId);
            const attrName = attr ? attr.name : 'Atrakcja';
            html += `
                <li style="padding: 0.85rem; border: 1px solid var(--border-color); border-radius: 6px; margin-bottom: 0.5rem; display: flex; justify-content: space-between; align-items: center; background: var(--bg-color);">
                    <span><strong>${escapeHTML(r.user)}</strong> o <em>${attrName}</em>: "${escapeHTML(r.text)}" (⭐${r.rating})</span>
                    <div>
                        <button onclick="approveReview(${r.id})" class="btn btn-primary btn-sm">Akceptuj</button>
                        <button onclick="rejectReview(${r.id})" class="btn btn-btn-delete btn-sm" style="margin-left: 0.5rem;">Odrzuć</button>
                    </div>
                </li>
            `;
        });
        html += '</ul>';
    }
    
    html += '<button id="admin-approve-all" class="btn btn-secondary">Akceptuj wszystko</button>';
    listContainer.innerHTML = html;

    document.getElementById('admin-approve-all').addEventListener('click', () => {
        if (currentUser !== 'admin') {
            alert('Brak uprawnień administratora!');
            return;
        }
    
        attractions.forEach(a => a.isApproved = true);
        reviews.forEach(r => r.isApproved = true);
        updateAllData();
    });
}

window.approveAttraction = function(id) {
    if (currentUser !== 'admin') {
        alert('Brak uprawnień administratora!');
        return;
    }

    const item = attractions.find(a => a.id === id);

    if (item) {
        item.isApproved = true;
        updateAllData();
    }
};

window.rejectAttraction = function(id) {
    if (currentUser !== 'admin') {
        alert('Brak uprawnień administratora!');
        return;
    }

    attractions = attractions.filter(a => a.id !== id);
    updateAllData();
};

window.approveReview = function(id) {
    if (currentUser !== 'admin') {
        alert('Brak uprawnień administratora!');
        return;
    }

    const rev = reviews.find(r => r.id === id);

    if (rev) {
        rev.isApproved = true;
        updateAllData();
    }
};

window.rejectReview = function(id) {
    if (currentUser !== 'admin') {
        alert('Brak uprawnień administratora!');
        return;
    }

    reviews = reviews.filter(r => r.id !== id);
    updateAllData();
};

window.openReviewModal = function(attractionId) {
    const text = prompt("Napisz swoją opinię o tej atrakcji:");
    if (!text) return;
    const ratingStr = prompt("Oceń atrakcję w skali od 1 do 5:");
    const rating = parseFloat(ratingStr);

    if (isNaN(rating) || rating < 1 || rating > 5) {
        alert("Ocena musi być liczbą od 1 do 5!");
        return;
    }

    reviews.push({
        id: Date.now(),
        attractionId: attractionId,
        user: currentUser,
        text: text.trim(),
        rating: rating,
        isApproved: false
    });

    saveToStorage();
    alert("Twoja opinia została dodana i oczekuje na zatwierdzenie przez administratora.");
};

window.deleteAttractionFromBase = function(id) {
    if (confirm("Czy na pewno chcesz trwale usunąć tę atrakcję z bazy?")) {
        attractions = attractions.filter(a => a.id !== id);
        updateAllData();
    }
};

function updateAllData() {
    saveToStorage();
    renderTable();
    updateDashboard();
    initChart();
    renderUserActivity();
    if (currentUser === 'admin') toggleAdminView();
}

function renderUserActivity() {
    if (!currentUser) return;

    // renderowanie zgłoszonych atrakcji użytkownika
    const userAttrDiv = document.querySelector('#user-submitted-attractions');
    const myAttractions = attractions.filter(a => a.submittedBy === currentUser);

    if (myAttractions.length === 0) {
        userAttrDiv.innerHTML = '<p style="color: var(--text-muted);">Nie zgłoszono jeszcze żadnych atrakcji.</p>';
    } else {
        let html = '<ul style="list-style: none; padding: 0;">';
        myAttractions.forEach(a => {
            const status = a.isApproved 
                ? '<span style="color: #166534; font-weight: bold;">[Zatwierdzona ✓]</span>' 
                : '<span style="color: #b45309; font-weight: bold;">[Oczekuje na akceptację ⏳]</span>';
            html += `<li style="padding: 4px 0; border-bottom: 1px solid var(--border-color);">
                <strong>${a.name}</strong> (${a.city}) — ${status}
            </li>`;
        });
        html += '</ul>';
        userAttrDiv.innerHTML = html;
    }

    // renderowanie opinii dodanych przez użytkownika
    const userRevDiv = document.querySelector('#user-submitted-reviews');
    const myReviews = reviews.filter(r => r.user === currentUser);

    if (myReviews.length === 0) {
        userRevDiv.innerHTML = '<p style="color: var(--text-muted);">Nie napisano jeszcze żadnych opinii.</p>';
    } else {
        let html = '<ul style="list-style: none; padding: 0;">';
        myReviews.forEach(r => {
            const attr = attractions.find(a => a.id === r.attractionId);
            const attrName = attr ? attr.name : 'Atrakcja';
            const status = r.isApproved 
                ? '<span style="color: #166534; font-weight: bold;">[Zatwierdzona ✓]</span>' 
                : '<span style="color: #b45309; font-weight: bold;">[Oczekuje na akceptację ⏳]</span>';
            html += `<li style="padding: 4px 0; border-bottom: 1px solid var(--border-color);">
                <em>${attrName}</em>: "${escapeHTML(r.text)}" (⭐${r.rating}) — ${status}
            </li>`;
        });
        html += '</ul>';
        userRevDiv.innerHTML = html;
    }
}

async function computeSHA256(text) {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
}

async function updateDataIntegrityHash() {
    const hash = await computeSHA256(JSON.stringify(attractions));
    localStorage.setItem('podkarpacie_data_sha256', hash);
}

async function verifyDataIntegrity() {
    const currentRaw = localStorage.getItem('podkarpacie_data') || JSON.stringify(attractions);
    const currentHash = await computeSHA256(currentRaw);
    const storedHash = localStorage.getItem('podkarpacie_data_sha256');
    const statusEl = document.getElementById('db-hash-status');

    if (!storedHash) {
        await updateDataIntegrityHash();
        if (statusEl) {
            statusEl.style.color = '#166534';
            statusEl.textContent = `Zainicjowano sumę kontrolną SHA-256: ${currentHash}`;
        }
        return;
    }

    if (storedHash !== currentHash) {
        if (statusEl) {
            statusEl.style.color = '#991b1b';
            statusEl.innerHTML = `<strong>WYKRYTO ZMIANĘ DANYCH!</strong> Skrót SHA-256 nie zgadza się z zapisanym.<br>Zapisany: ${storedHash}<br>Obecny: &nbsp;${currentHash}`;
        }
    } else {
        if (statusEl) {
            statusEl.style.color = '#166534';
            statusEl.textContent = `Integralność bazy zachowana. SHA-256: ${currentHash}`;
        }
    }
}
