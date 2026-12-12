// Navegación, ventanas modales y eventos.
const pages = {
  home: HomePage,
  recycling: RecyclingPage,
  marketplace: MarketplacePage,
  map: MapPage,
  profile: ProfilePage,
};

const SCAN_DEMO_KG = 1.2;
const SCAN_STEP_MS = 1500;

const appContent = document.getElementById('app-content');
const modalRoot = document.getElementById('modal-root');
const toast = document.getElementById('toast');
const backgroundElements = [appContent, document.querySelector('.bottom-nav')];

let currentPage = 'home';
let scanType = recyclingTypes[0];
let scanTimers = [];
let toastTimer;
let lastFocused;

function render(...args) {
  appContent.innerHTML = pages[currentPage](...args);
}

function navigateTo(page) {
  if (!pages[page]) return;
  currentPage = page;
  render();
  appContent.scrollTop = 0;
  document.querySelectorAll('.nav-item').forEach((item) => {
    const active = item.dataset.page === page;
    item.classList.toggle('active', active);
    if (active) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  });
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('visible');
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2500);
}

function openModal(content) {
  if (!modalRoot.childElementCount) lastFocused = document.activeElement;
  modalRoot.innerHTML = `
    <div class="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      ${content}
    </div>`;
  backgroundElements.forEach((element) => { element.inert = true; });
  modalRoot.querySelector('button').focus();
}

function closeModal() {
  if (!modalRoot.childElementCount) return;
  scanTimers.forEach(clearTimeout);
  scanTimers = [];
  modalRoot.innerHTML = '';
  backgroundElements.forEach((element) => { element.inert = false; });
  // La pantalla pudo redibujarse, así que el botón original quizá ya no exista.
  if (lastFocused?.isConnected) lastFocused.focus();
}

const primaryButton = (action, label) =>
  `<button type="button" data-action="${action}" class="gradient-card w-full py-3 rounded-2xl font-semibold">${label}</button>`;

function openScanModal(typeId) {
  scanType = recyclingTypes.find((type) => type.id === typeId) ?? recyclingTypes[0];
  openModal(`
    <div class="relative h-52 bg-gradient-to-b from-eco-green/20 to-eco-blue/20 flex items-center justify-center">
      <div class="relative w-40 h-40">
        <div class="absolute top-0 left-0 w-10 h-10 border-t-4 border-l-4 border-eco-green rounded-tl-2xl"></div>
        <div class="absolute top-0 right-0 w-10 h-10 border-t-4 border-r-4 border-eco-green rounded-tr-2xl"></div>
        <div class="absolute bottom-0 left-0 w-10 h-10 border-b-4 border-l-4 border-eco-green rounded-bl-2xl"></div>
        <div class="absolute bottom-0 right-0 w-10 h-10 border-b-4 border-r-4 border-eco-green rounded-br-2xl"></div>
        <div id="scan-icon" class="absolute inset-0 flex items-center justify-center text-4xl" aria-hidden="true">📷</div>
      </div>
      <button type="button" data-action="close" aria-label="Cerrar" class="absolute top-4 right-4 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center">${icons.X}</button>
    </div>
    <div class="p-6 text-center" id="scan-content" aria-live="polite">
      <h2 id="modal-title" class="font-bold text-xl mb-2">Escanear QR · ${scanType.label}</h2>
      <p class="text-gray-500 text-sm mb-4">Aproxima el código del contenedor</p>
      ${primaryButton('start-scan', 'Iniciar Escaneo')}
    </div>`);
}

function setScanStep(icon, html) {
  document.getElementById('scan-icon').textContent = icon;
  document.getElementById('scan-content').innerHTML = html;
}

function finishScan() {
  const earned = Math.round(SCAN_DEMO_KG * scanType.pointsPerKg);
  user.pointsBalance += earned;
  user.totalRecycled += SCAN_DEMO_KG;
  render();
  setScanStep('✅', `
    <h2 id="modal-title" class="font-bold text-xl mb-2">¡Reciclaje Registrado!</h2>
    <div class="bg-eco-green/10 rounded-2xl p-4 mb-3">
      <p class="font-bold text-2xl">${formatNumber(SCAN_DEMO_KG)} kg de ${scanType.label.toLowerCase()}</p>
      <p class="text-eco-green font-bold">+${formatNumber(earned)} EP</p>
    </div>
    ${primaryButton('close', 'Continuar')}`);
}

function startScan() {
  setScanStep('📷', '<h2 id="modal-title" class="font-bold text-xl">Escaneando...</h2>');
  scanTimers = [
    setTimeout(() => setScanStep('⏳', '<h2 id="modal-title" class="font-bold text-xl mb-1">Validando...</h2><p class="text-sm text-gray-500">Verificando en blockchain (simulado)</p>'), SCAN_STEP_MS),
    setTimeout(finishScan, SCAN_STEP_MS * 2),
  ];
}

function redeem(benefitId) {
  const benefit = benefits.find((item) => item.id === benefitId);
  if (!benefit || user.pointsBalance < benefit.pointsCost) return;
  user.pointsBalance -= benefit.pointsCost;
  render();
  openModal(`
    <div class="p-8 text-center">
      <div class="w-20 h-20 mx-auto mb-4 gradient-card rounded-full flex items-center justify-center text-4xl" aria-hidden="true">🎉</div>
      <h2 id="modal-title" class="font-bold text-2xl mb-2">¡Canje Exitoso!</h2>
      <p class="text-gray-500 mb-4">${benefit.title}: <b class="text-eco-green">$ ${formatNumber(benefit.pointsCost)} EP</b></p>
      ${primaryButton('close', 'Continuar')}
    </div>`);
}

const actions = {
  navigate: ({ page }) => navigateTo(page),
  scan: ({ type }) => openScanModal(type),
  'start-scan': startScan,
  close: closeModal,
  redeem: ({ id }) => redeem(Number(id)),
  filter: ({ filter }) => {
    render(filter);
    appContent.querySelector(`[data-filter="${filter}"]`).focus();
  },
  point: ({ id }) => {
    const point = recyclingPoints.find((item) => item.id === Number(id));
    showToast(`${point.name}: ${pointStatus[point.status].label} (${point.fillLevel}% lleno)`);
  },
  soon: () => showToast('Disponible próximamente'),
};

document.addEventListener('click', (event) => {
  if (event.target === modalRoot) return closeModal();
  const navItem = event.target.closest('.nav-item');
  if (navItem) return navigateTo(navItem.dataset.page);
  const trigger = event.target.closest('[data-action]');
  if (trigger) actions[trigger.dataset.action]?.(trigger.dataset);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});

navigateTo('home');
