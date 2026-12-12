// Cada función devuelve el HTML de una pantalla.
const formatNumber = (value) => value.toLocaleString('es-CL', { useGrouping: 'always', maximumFractionDigits: 1 });
const xpPercent = () => Math.round((user.xp / user.xpToNextLevel) * 100);

function progressBar(percent, label) {
  return `
    <div class="h-2 bg-white/20 rounded-full overflow-hidden" role="progressbar" aria-label="${label}" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100">
      <div class="h-full bg-eco-gold rounded-full" style="width: ${percent}%"></div>
    </div>`;
}

function statCard(icon, value, label) {
  return `
    <div class="glass-card text-center py-3 px-2">
      <div class="text-xl mb-1" aria-hidden="true">${icon}</div>
      <div class="font-bold text-eco-dark">${value}</div>
      <div class="text-xs text-gray-500">${label}</div>
    </div>`;
}

function impactStat(icon, value, label, background) {
  return `
    <div class="text-center p-3 ${background} rounded-2xl">
      <div class="text-2xl mb-1" aria-hidden="true">${icon}</div>
      <div class="text-xl font-bold text-eco-dark">${value}</div>
      <div class="text-xs text-gray-500">${label}</div>
    </div>`;
}

function recommendation(icon, tone, title, text, action) {
  return `
    <div class="flex items-start gap-3 p-3 bg-gray-50 rounded-2xl">
      <div class="w-10 h-10 rounded-xl ${tone} flex items-center justify-center">${icon}</div>
      <div class="flex-1">
        <h3 class="font-medium text-sm text-eco-dark">${title}</h3>
        <p class="text-xs text-gray-500 mb-1">${text}</p>
        <button type="button" data-action="navigate" data-page="map" class="text-xs text-eco-green font-semibold flex items-center gap-1">
          ${action} ${icons.ChevronRight}
        </button>
      </div>
    </div>`;
}

function HomePage() {
  return `
    <div class="px-5 pb-4">
      <header class="flex items-center justify-between mb-6">
        <div>
          <p class="text-white/70 text-sm">Buenos días 👋</p>
          <h1 class="text-white text-xl font-bold">${user.name}</h1>
        </div>
        <div class="flex items-center gap-3">
          <button type="button" data-action="soon" aria-label="Notificaciones" class="w-11 h-11 text-white bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
            ${icons.Bell}
          </button>
          <img src="${user.avatar}" alt="" class="w-11 h-11 rounded-2xl object-cover border-2 border-white/30">
        </div>
      </header>

      <div class="relative mb-5">
        <div class="gradient-card relative overflow-hidden">
          <div class="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10"></div>
          <div class="relative">
            <div class="flex items-center justify-between mb-4">
              <span class="text-white/80 text-sm">Tus Eco-Points</span>
              <span class="bg-white/20 px-3 py-1 rounded-full text-xs">Nivel <b class="text-base">${user.level}</b></span>
            </div>
            <div class="text-4xl font-bold mb-3">
              $ ${formatNumber(user.pointsBalance)}
              <span class="text-lg ml-1 opacity-80">EP</span>
            </div>
            ${progressBar(xpPercent(), 'Progreso al siguiente nivel')}
          </div>
        </div>
        <div class="absolute -top-3 -right-2 bg-eco-gold text-eco-dark px-3 py-1 rounded-2xl text-sm font-bold shadow-lg animate-float">
          🔥 ${user.streak} días
        </div>
      </div>

      <div class="grid grid-cols-3 gap-3 mb-5">
        ${statCard('🏆', user.achievements, 'Logros')}
        ${statCard('📊', `#${user.rank}`, 'Ranking')}
        ${statCard('🌿', `${formatNumber(user.totalRecycled)} kg`, 'Reciclado')}
      </div>

      <section class="glass-card mb-5">
        <h2 class="font-semibold text-eco-dark mb-4 flex items-center gap-2">
          <span class="w-8 h-8 rounded-xl bg-eco-green/20 flex items-center justify-center text-eco-green">${icons.Leaf}</span>
          Tu Impacto
        </h2>
        <div class="grid grid-cols-3 gap-3">
          ${impactStat('♻️', formatNumber(user.totalRecycled), 'kg reciclados', 'bg-eco-green/5')}
          ${impactStat('🌿', formatNumber(user.co2Saved), 'kg CO₂ ahorrado', 'bg-eco-blue/5')}
          ${impactStat('🌳', user.treesEquivalent, 'Árboles', 'bg-green-500/5')}
        </div>
      </section>

      <section class="glass-card">
        <h2 class="font-semibold text-eco-dark mb-4 flex items-center gap-2">
          <span class="w-8 h-8 rounded-xl bg-eco-gold/20 flex items-center justify-center text-eco-gold">${icons.Lightbulb}</span>
          Recomendaciones IA
        </h2>
        <div class="space-y-3">
          ${recommendation(icons.MapPin, 'bg-eco-green/20 text-eco-green', 'Contenedor cercano', 'Vidrio a 200 m disponible', 'Ver en mapa')}
          ${recommendation(icons.Lightbulb, 'bg-eco-gold/20 text-eco-gold', 'Optimiza tu ruta', 'Papel y vidrio hoy = bonus máximo', 'Ver ruta')}
        </div>
      </section>
    </div>`;
}

function RecyclingPage() {
  const types = recyclingTypes.map((type) => `
    <button type="button" data-action="scan" data-type="${type.id}" class="glass-card text-center py-4 active:scale-95 transition-transform">
      <span class="w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-br ${type.color} flex items-center justify-center text-2xl shadow-lg" aria-hidden="true">${type.icon}</span>
      <span class="block font-semibold text-eco-dark text-sm">${type.label}</span>
      <span class="block text-amber-600 font-bold text-sm">$${formatNumber(type.pointsPerKg)}/kg</span>
    </button>`).join('');

  return `
    <div class="px-5 pb-4">
      <header class="flex items-center justify-between mb-6">
        <div>
          <h1 class="text-white text-2xl font-bold">Reciclar</h1>
          <p class="text-white/70 text-sm">Escanea y gana puntos</p>
        </div>
        <span class="bg-eco-dark/30 px-3 py-1 rounded-full text-sm font-bold text-eco-gold">+25% bonus</span>
      </header>

      <button type="button" data-action="scan" class="w-full gradient-card p-5 mb-5 flex items-center gap-4 active:scale-95 transition-transform">
        <span class="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">${icons.QrCode}</span>
        <span class="text-left">
          <span class="block font-bold text-lg">Escanear QR</span>
          <span class="block text-white/80 text-sm">Detecta automáticamente</span>
        </span>
      </button>

      <h2 class="text-white font-semibold mb-3">Tipos de Reciclaje</h2>
      <div class="grid grid-cols-2 gap-3">${types}</div>
    </div>`;
}

function MarketplacePage() {
  const cards = benefits.map((benefit) => {
    const affordable = user.pointsBalance >= benefit.pointsCost;
    return `
      <article class="glass-card p-0 overflow-hidden flex flex-col">
        <div class="relative h-28">
          <img src="${benefit.image}" alt="" loading="lazy" class="w-full h-full object-cover">
          <span class="absolute top-2 left-2 bg-white/90 backdrop-blur px-2 py-0.5 rounded-full text-xs font-medium">${benefit.category}</span>
        </div>
        <div class="p-3 flex-1 flex flex-col">
          <h3 class="font-semibold text-eco-dark text-xs mb-1">${benefit.title}</h3>
          <p class="text-xs text-gray-500 mb-2">${benefit.company}</p>
          <p class="text-amber-600 font-bold text-sm mt-auto mb-2">$ ${formatNumber(benefit.pointsCost)}</p>
          <button type="button" data-action="redeem" data-id="${benefit.id}" ${affordable ? '' : 'disabled'} class="gradient-card px-3 py-1.5 rounded-xl text-xs font-semibold">
            ${affordable ? 'Canjear' : 'Sin puntos'}
          </button>
        </div>
      </article>`;
  }).join('');

  return `
    <div class="px-5 pb-4">
      <header class="flex items-center justify-between mb-5">
        <div>
          <h1 class="text-white text-2xl font-bold">Premios</h1>
          <p class="text-white/70 text-sm">Canjea tus Eco-Points</p>
        </div>
        <div class="gradient-card px-4 py-2 text-sm"><b>$ ${formatNumber(user.pointsBalance)}</b> <span class="opacity-80">EP</span></div>
      </header>
      <h2 class="text-white font-semibold mb-3">⭐ Destacados</h2>
      <div class="grid grid-cols-2 gap-3">${cards}</div>
    </div>`;
}

function MapPage(filter = 'all') {
  const visible = recyclingPoints.filter((point) => filter === 'all' || point.type === filter);
  const pins = visible.map((point) => {
    const status = pointStatus[point.status];
    return `
      <button type="button" data-action="point" data-id="${point.id}" aria-label="${point.name}, ${status.label}"
        class="absolute w-12 h-12 rounded-2xl flex items-center justify-center text-lg shadow-lg border-2 border-white hover:scale-110 transition-transform"
        style="left: ${point.position.left}; top: ${point.position.top}; background-color: ${status.color}">♻️</button>`;
  }).join('');

  const chips = mapFilters.map(({ id, label }) => `
    <button type="button" data-action="filter" data-filter="${id}" aria-pressed="${id === filter}"
      class="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${id === filter ? 'gradient-card shadow-none' : 'bg-gray-100 text-gray-600'}">${label}</button>`).join('');

  const summary = (value, label, background) => `
    <div class="text-center p-3 ${background} rounded-2xl">
      <p class="text-2xl font-bold text-eco-dark">${value}</p>
      <p class="text-xs text-gray-500">${label}</p>
    </div>`;

  return `
    <div class="h-full flex flex-col">
      <h1 class="sr-only">Mapa de puntos de reciclaje</h1>
      <div class="flex-1 min-h-0 relative bg-gradient-to-br from-cyan-100 via-teal-50 to-emerald-100">
        <p class="absolute inset-x-0 top-[58%] text-center text-sm text-gray-500">
          ${visible.length ? 'Mapa de Viña del Mar' : 'Sin puntos de este tipo'}
        </p>
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
          <div class="relative">
            <div class="absolute -inset-8 bg-eco-blue/20 rounded-full animate-halo"></div>
            <div class="relative w-5 h-5 bg-eco-blue rounded-full border-4 border-white shadow-lg"></div>
          </div>
        </div>
        ${pins}
      </div>

      <div class="relative -mt-6 bg-white rounded-t-[32px] p-5 shadow-2xl">
        <div class="flex flex-wrap gap-2 pb-4">${chips}</div>
        <div class="grid grid-cols-3 gap-3">
          ${summary(visible.length, 'Puntos', 'bg-eco-green/10')}
          ${summary(visible.filter((p) => p.status === 'available').length, 'Disponibles', 'bg-eco-blue/10')}
          ${summary(visible.filter((p) => p.status === 'full').length, 'Llenos', 'bg-red-50')}
        </div>
      </div>
    </div>`;
}

function ProfilePage() {
  const cards = achievements.map((item) => `
    <div class="glass-card relative p-4 ${item.unlocked ? '' : 'opacity-70'}">
      <div class="text-3xl mb-2" aria-hidden="true">${item.icon}</div>
      <h3 class="font-medium text-sm ${item.unlocked ? 'text-eco-dark' : 'text-gray-500'}">${item.title}</h3>
      ${item.unlocked
        ? `<div class="flex items-center gap-1 text-xs text-amber-600 mt-1">${icons.Check}<span>Desbloqueado</span></div>`
        : `<div class="mt-2 h-1.5 bg-gray-100 rounded-full overflow-hidden"><div class="h-full bg-eco-blue rounded-full" style="width: ${item.progress}%"></div></div>`}
    </div>`).join('');

  const settingsRow = (icon, label) => `
    <button type="button" data-action="soon" class="flex items-center gap-3 w-full p-4 text-left">
      <span class="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">${icon}</span>
      <span class="flex-1 font-medium text-eco-dark">${label}</span>
      <span class="text-gray-400">${icons.ChevronRight}</span>
    </button>`;

  return `
    <div class="px-5 pb-4">
      <header class="gradient-card p-5 mb-5 relative overflow-hidden">
        <div class="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-white/10"></div>
        <div class="relative flex items-center gap-4 mb-4">
          <div class="relative">
            <img src="${user.avatar}" alt="" class="w-20 h-20 rounded-3xl object-cover border-4 border-white/30">
            <div class="absolute -bottom-1 -right-1 w-8 h-8 bg-eco-gold rounded-xl flex items-center justify-center text-lg border-2 border-white" aria-hidden="true">🌿</div>
          </div>
          <div>
            <h1 class="font-bold text-xl">${user.name}</h1>
            <p class="text-white/70 text-sm">${user.email}</p>
            <div class="flex gap-2 mt-2">
              <span class="px-2 py-0.5 bg-white/20 rounded-full text-xs">${user.rankName}</span>
              <span class="px-2 py-0.5 bg-eco-dark/30 rounded-full text-xs text-eco-gold">Nivel ${user.level}</span>
            </div>
          </div>
        </div>
        <div class="relative bg-white/20 rounded-2xl p-3">
          <div class="flex justify-between text-sm mb-1">
            <span>Progreso al nivel ${user.level + 1}</span>
            <span>${formatNumber(user.xp)}/${formatNumber(user.xpToNextLevel)} XP</span>
          </div>
          ${progressBar(xpPercent(), `Progreso al nivel ${user.level + 1}`)}
        </div>
      </header>

      <div class="grid grid-cols-2 gap-3 mb-5">
        ${statCard('🔥', `${user.streak} días`, 'Racha actual')}
        ${statCard('🏆', user.achievements, 'Logros')}
      </div>

      <h2 class="font-semibold text-eco-dark mb-3 flex items-center gap-2">
        <span class="text-eco-gold">${icons.Award}</span> Logros
      </h2>
      <div class="grid grid-cols-2 gap-3 mb-5">${cards}</div>

      <div class="glass-card p-0 divide-y divide-gray-100">
        ${settingsRow(icons.User, 'Editar perfil')}
        ${settingsRow(icons.Settings, 'Configuración')}
      </div>
      <button type="button" data-action="soon" class="flex items-center gap-3 w-full p-4 text-left text-red-600 mt-3 bg-white/95 rounded-3xl">
        <span class="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">${icons.LogOut}</span>
        <span class="font-medium">Cerrar sesión</span>
      </button>
    </div>`;
}
