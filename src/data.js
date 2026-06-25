// Mock catalogue for the M6+ demo.
// Reflects the real M6+ (ex-6play) information architecture: top nav
// categories, the channel bouquet, and genuine program titles (titles are
// factual). Artwork is generated via CSS gradients in the Card component so
// the demo runs fully offline with no copyrighted image assets.

export const navItems = [
  { label: 'Accueil' },
  { label: 'Direct', live: true },
  { label: 'Télé-réalité' },
  { label: 'Séries & Fictions' },
  { label: 'Divertissement' },
  { label: 'Découverte & Docu' },
  { label: 'Info' },
  { label: 'Sport' },
  { label: 'Jeunesse' },
  { label: 'Cinéma' },
]

// The M6 Group channel bouquet available on M6+.
export const channels = [
  { name: 'M6', g: 'linear-gradient(135deg,#ff2d7e,#7b2ff7)' },
  { name: 'W9', g: 'linear-gradient(135deg,#0ea5e9,#1e3a8a)' },
  { name: '6ter', g: 'linear-gradient(135deg,#22c55e,#15803d)' },
  { name: 'Gulli', g: 'linear-gradient(135deg,#f59e0b,#ef4444)' },
  { name: 'Téva', g: 'linear-gradient(135deg,#ec4899,#831843)' },
  { name: 'Paris Première', g: 'linear-gradient(135deg,#64748b,#1e293b)' },
]

export const hero = {
  kicker: 'Émission · Télé-réalité',
  channel: 'M6',
  title: 'Top Chef',
  edition: 'Saison 16 · Épisode inédit',
  description:
    "Les meilleurs candidats de France s'affrontent autour de défis culinaires toujours plus ambitieux, jugés par un jury de chefs étoilés. Qui rejoindra le palmarès cette saison ?",
  meta: ['Inédit', '2026', '1h55', 'Tous publics'],
  free: true,
  gradient: 'linear-gradient(115deg,#1a0625 0%,#5b1bb8 42%,#ff2d7e 100%)',
}

// "Direct" strip — the six channels with a program currently on air.
export const liveNow = [
  { ch: 'M6', prog: 'Le 12.45', sub: 'Journal', g: 'linear-gradient(135deg,#ff2d7e,#7b2ff7)', start: '12:45', end: '13:30', pct: 60 },
  { ch: 'W9', prog: 'Les Marseillais', sub: 'Télé-réalité', g: 'linear-gradient(135deg,#0ea5e9,#1e3a8a)', start: '11:50', end: '13:40', pct: 40 },
  { ch: '6ter', prog: 'Storage Wars', sub: 'Découverte', g: 'linear-gradient(135deg,#22c55e,#15803d)', start: '12:10', end: '13:05', pct: 75 },
  { ch: 'Gulli', prog: 'Pat’ Patrouille', sub: 'Jeunesse', g: 'linear-gradient(135deg,#f59e0b,#ef4444)', start: '12:30', end: '13:00', pct: 50 },
  { ch: 'Téva', prog: 'Maison à vendre', sub: 'Art de vivre', g: 'linear-gradient(135deg,#ec4899,#831843)', start: '12:00', end: '13:25', pct: 55 },
  { ch: 'Paris Première', prog: 'Le Grand Restaurant', sub: 'Spectacle', g: 'linear-gradient(135deg,#64748b,#1e293b)', start: '12:15', end: '13:50', pct: 35 },
]

export const rows = [
  {
    title: 'Reprendre la lecture',
    items: [
      { id: 'c1', title: 'Scènes de ménages', ch: 'M6', tag: 'S2026 · E118', kind: 'replay', dur: '22min', progress: 62, g: 'linear-gradient(135deg,#ff6a3d,#ff2d7e)' },
      { id: 'c2', title: 'Top Chef', ch: 'M6', tag: 'S16 · E04', kind: 'replay', dur: '1h55', progress: 28, g: 'linear-gradient(135deg,#7b2ff7,#2b0a3d)' },
      { id: 'c3', title: 'Zone Interdite', ch: 'M6', tag: 'Magazine', kind: 'replay', dur: '2h10', progress: 80, g: 'linear-gradient(135deg,#0ea5e9,#1e3a8a)' },
      { id: 'c4', title: 'La France a un incroyable talent', ch: 'M6', tag: 'S19 · E07', kind: 'replay', dur: '2h05', progress: 15, g: 'linear-gradient(135deg,#f59e0b,#ef4444)' },
      { id: 'c5', title: 'Capital', ch: 'M6', tag: 'Magazine éco', kind: 'replay', dur: '2h20', progress: 45, g: 'linear-gradient(135deg,#10b981,#065f46)' },
    ],
  },
  {
    title: 'Top 10 des programmes en France aujourd’hui',
    ranked: true,
    items: [
      { id: 'p1', title: 'Pékin Express', ch: 'M6', tag: 'Aventure', kind: 'replay', dur: '2h15', g: 'linear-gradient(135deg,#ef4444,#7c2d12)' },
      { id: 'p2', title: "L'amour est dans le pré", ch: 'M6', tag: 'Télé-réalité', kind: 'replay', dur: '1h50', g: 'linear-gradient(135deg,#84cc16,#15803d)' },
      { id: 'p3', title: 'Mariés au premier regard', ch: 'M6', tag: 'Télé-réalité', kind: 'replay', dur: '2h00', g: 'linear-gradient(135deg,#ec4899,#831843)' },
      { id: 'p4', title: 'Les Marseillais', ch: 'W9', tag: 'Télé-réalité', kind: 'replay', dur: '50min', g: 'linear-gradient(135deg,#06b6d4,#155e75)' },
      { id: 'p5', title: '66 Minutes', ch: 'M6', tag: 'Magazine', kind: 'replay', dur: '1h10', g: 'linear-gradient(135deg,#a855f7,#581c87)' },
      { id: 'p6', title: 'E=M6', ch: 'M6', tag: 'Découverte', kind: 'replay', dur: '40min', g: 'linear-gradient(135deg,#f97316,#9a3412)' },
      { id: 'p7', title: 'Recherche appartement ou maison', ch: 'M6', tag: 'Immobilier', kind: 'replay', dur: '1h40', g: 'linear-gradient(135deg,#14b8a6,#134e4a)' },
    ],
  },
  {
    title: 'Séries & Fictions',
    items: [
      { id: 's1', title: 'NCIS', ch: 'M6', tag: 'Saison 21', kind: 'série', dur: '45min', g: 'linear-gradient(135deg,#1e293b,#0f172a)' },
      { id: 's2', title: 'FBI', ch: 'M6', tag: 'Saison 6', kind: 'série', dur: '42min', g: 'linear-gradient(135deg,#334155,#020617)' },
      { id: 's3', title: 'Hawaii 5-0', ch: '6ter', tag: 'Intégrale', kind: 'série', dur: '43min', g: 'linear-gradient(135deg,#0891b2,#0c4a6e)' },
      { id: 's4', title: 'Bones', ch: '6ter', tag: 'Toutes saisons', kind: 'série', dur: '42min', g: 'linear-gradient(135deg,#475569,#1e293b)' },
      { id: 's5', title: "Les Mystères de l'amour", ch: 'W9', tag: 'Inédit', kind: 'série', dur: '50min', g: 'linear-gradient(135deg,#db2777,#500724)' },
      { id: 's6', title: 'Profilage', ch: 'M6', tag: 'Saison 11', kind: 'série', dur: '52min', g: 'linear-gradient(135deg,#4f46e5,#1e1b4b)' },
    ],
  },
  {
    title: 'Cuisine & Art de vivre',
    items: [
      { id: 'd1', title: 'La meilleure boulangerie de France', ch: 'M6', tag: 'Access', kind: 'replay', dur: '40min', g: 'linear-gradient(135deg,#d97706,#7c2d12)' },
      { id: 'd2', title: 'Tous en cuisine', ch: 'M6', tag: 'Cuisine', kind: 'replay', dur: '45min', g: 'linear-gradient(135deg,#16a34a,#14532d)' },
      { id: 'd3', title: 'Le Meilleur Pâtissier', ch: 'M6', tag: 'Nouvelle saison', kind: 'replay', dur: '2h10', g: 'linear-gradient(135deg,#e11d48,#4c0519)' },
      { id: 'd4', title: 'Cauchemar en cuisine', ch: 'M6', tag: 'Avec Philippe Etchebest', kind: 'replay', dur: '1h45', g: 'linear-gradient(135deg,#0d9488,#134e4a)' },
      { id: 'd5', title: 'Incroyables transformations', ch: 'M6', tag: 'Bien-être', kind: 'replay', dur: '1h30', g: 'linear-gradient(135deg,#8b5cf6,#3b0764)' },
      { id: 'd6', title: 'Maison à vendre', ch: 'Téva', tag: 'Immobilier', kind: 'replay', dur: '1h35', g: 'linear-gradient(135deg,#f43f5e,#881337)' },
    ],
  },
  {
    title: 'Jeunesse',
    items: [
      { id: 'j1', title: "Pat' Patrouille", ch: 'Gulli', tag: 'Dessin animé', kind: 'série', dur: '24min', g: 'linear-gradient(135deg,#3b82f6,#1e3a8a)' },
      { id: 'j2', title: 'Miraculous', ch: 'Gulli', tag: 'Les aventures de Ladybug', kind: 'série', dur: '22min', g: 'linear-gradient(135deg,#ef4444,#be123c)' },
      { id: 'j3', title: 'Pokémon', ch: 'Gulli', tag: 'Nouveaux épisodes', kind: 'série', dur: '21min', g: 'linear-gradient(135deg,#eab308,#a16207)' },
      { id: 'j4', title: 'Bluey', ch: 'Gulli', tag: 'Jeunesse', kind: 'série', dur: '8min', g: 'linear-gradient(135deg,#06b6d4,#0e7490)' },
      { id: 'j5', title: 'Les Sisters', ch: 'Gulli', tag: 'Dessin animé', kind: 'série', dur: '12min', g: 'linear-gradient(135deg,#a855f7,#6b21a8)' },
      { id: 'j6', title: 'Gabby et la maison magique', ch: 'Gulli', tag: 'Jeunesse', kind: 'série', dur: '24min', g: 'linear-gradient(135deg,#f472b6,#9d174d)' },
    ],
  },
]

export const channelColors = {
  M6: '#ff2d7e',
  W9: '#0ea5e9',
  '6ter': '#22c55e',
  Gulli: '#f59e0b',
  Téva: '#ec4899',
  'Paris Première': '#94a3b8',
}
