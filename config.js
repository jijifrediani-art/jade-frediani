// Configuration du Portfolio Mannequin - Jade Frediani
// Clé Supabase publique "Publishable" uniquement : toute écriture et donnée privée
// est protégée côté serveur par les règles RLS strictes (2 comptes autorisés : Jade & Jimmy).
window.JADE_PORTFOLIO_CONFIG = {
  fullName: 'Jade Frediani',
  email: 'contact.jadefrediani@gmail.com',
  instagramHandle: '@jade.frediani',
  instagramUrl: 'https://www.instagram.com/jade.frediani/',
  tiktokUrl: 'https://www.tiktok.com/@jade_frd',
  pinterestUrl: 'https://www.pinterest.com/jadefrediani',
  // Connexion Supabase partagée (mêmes identifiants privés Jade & Jimmy)
  supabaseUrl: 'https://evmbgwzszvjppuacgnrk.supabase.co',
  supabasePublishableKey: 'sb_publishable_GNSJkDLfWH5blkRL_oGX-g_RXcETk4r',
  studioId: 'studio-dore-la-garde',
  profileId: 'jade-frediani',
  // Valeurs par défaut (surchargées en direct par les publications de studio.html)
  selfTapeEmbedUrl: '',
  agencyLabel: '',
  liveDomainUrl: 'https://jadefrediani.fr',
  stats: {
    heightCm: '170 cm',
    heightImp: "5'7\"",
    bustCm: '80 cm',
    bustImp: '31"',
    waistCm: '64 cm',
    waistImp: '25"',
    hipsCm: '83 cm',
    hipsImp: '33"',
    dressEu: '34 FR',
    dressUs: 'XS / 2',
    shoesEu: '39 EU',
    shoesUs: '8 US',
    eyesFr: 'Verts',
    eyesEn: 'Green',
    hairFr: 'Châtain clair',
    hairEn: 'Light Brown',
    tattoosFr: '1 discret (poignet ext.)',
    tattoosEn: '1 small (outer wrist)',
    locationFr: 'Provence · Paris · Europe',
    locationEn: 'Provence · Paris · Europe'
  }
};
