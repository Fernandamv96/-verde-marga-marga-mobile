// Datos de ejemplo. En una versión real vendrían de una API.
const user = {
  name: 'María González',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
  email: 'maria@email.cl',
  level: 12,
  rankName: 'Arbusto',
  xp: 3450,
  xpToNextLevel: 4000,
  pointsBalance: 1420000,
  totalRecycled: 156.5,
  co2Saved: 423,
  treesEquivalent: 18,
  streak: 14,
  achievements: 24,
  rank: 3,
};

const benefits = [
  { id: 1, title: 'Café gratis grande', company: 'Café Marga', pointsCost: 7500, category: 'Alimentación', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300&h=200&fit=crop' },
  { id: 2, title: '30% descuento sushi', company: 'Sushi House', pointsCost: 15000, category: 'Alimentación', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300&h=200&fit=crop' },
  { id: 3, title: 'Boleto cine 2D', company: 'Cine Marga', pointsCost: 25000, category: 'Entretención', image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=300&h=200&fit=crop' },
  { id: 4, title: 'Paseo en barco', company: 'Tour Marga', pointsCost: 40000, category: 'Experiencias', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=300&h=200&fit=crop' },
];

const recyclingPoints = [
  { id: 1, name: 'Punto Verde Reñaca', type: 'general', status: 'available', fillLevel: 45, position: { left: '15%', top: '25%' } },
  { id: 2, name: 'EcoPunto Centro', type: 'electronic', status: 'available', fillLevel: 72, position: { left: '75%', top: '20%' } },
  { id: 3, name: 'Contenedor Juana Ross', type: 'glass', status: 'full', fillLevel: 95, position: { left: '20%', top: '70%' } },
  { id: 4, name: 'Punto Verde Jardín', type: 'general', status: 'available', fillLevel: 30, position: { left: '70%', top: '75%' } },
];

const pointStatus = {
  available: { color: '#10B981', label: 'Disponible' },
  near_full: { color: '#F59E0B', label: 'Casi lleno' },
  full: { color: '#EF4444', label: 'Lleno' },
};

const mapFilters = [
  { id: 'all', label: 'Todos' },
  { id: 'general', label: 'General' },
  { id: 'glass', label: 'Vidrio' },
  { id: 'paper', label: 'Papel' },
  { id: 'electronic', label: 'Electrónico' },
];

const achievements = [
  { id: 1, title: 'Primer Paso Verde', icon: '🌱', unlocked: true },
  { id: 2, title: 'Reciclador Serial', icon: '♻️', unlocked: true },
  { id: 3, title: 'Guerrero del Planeta', icon: '🌍', unlocked: true },
  { id: 4, title: 'Maestro del Compost', icon: '🍃', unlocked: false, progress: 60 },
];

const recyclingTypes = [
  { id: 'glass', label: 'Vidrio', icon: '🍷', pointsPerKg: 7500, color: 'from-teal-400 to-cyan-500' },
  { id: 'paper', label: 'Papel', icon: '📄', pointsPerKg: 6000, color: 'from-blue-400 to-indigo-500' },
  { id: 'plastic', label: 'Plástico', icon: '🥤', pointsPerKg: 5000, color: 'from-amber-400 to-orange-500' },
  { id: 'metal', label: 'Metal', icon: '🥫', pointsPerKg: 9000, color: 'from-slate-400 to-gray-600' },
  { id: 'electronic', label: 'Electrónico', icon: '📱', pointsPerKg: 12500, color: 'from-purple-400 to-violet-500' },
  { id: 'organic', label: 'Orgánico', icon: '🍃', pointsPerKg: 4000, color: 'from-lime-400 to-emerald-500' },
];
