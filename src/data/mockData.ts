export const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "Fonctionnalités", href: "#fonctionnalites" },
  { label: "Missions", href: "#missions" },
  { label: "Comment ça marche", href: "#comment-ca-marche" },
  { label: "Témoignages", href: "#temoignages" },
];

export const features = [
  {
    id: 1,
    title: "Missions en temps réel",
    description:
      "Publiez et trouvez des missions temporaires instantanément dans le tourisme, l'hôtellerie et la restauration.",
    gradient: "from-[#40E0D0] to-[#00BFFF]",
    icon: "⚡",
  },
  {
    id: 2,
    title: "Géolocalisation intelligente",
    description:
      "Trouvez les opportunités les plus proches grâce à notre système de cartographie intégré.",
    gradient: "from-[#00BFFF] to-[#40E0D0]",
    icon: "📍",
  },
  {
    id: 3,
    title: "Paiements sécurisés",
    description:
      "Transactions protégées par SSL/TLS avec commission automatique de 13 % à la clôture de mission.",
    gradient: "from-[#FFA500] to-[#DEB887]",
    icon: "🔒",
  },
  {
    id: 4,
    title: "Notation & confiance",
    description:
      "Système d'évaluation bidirectionnel pour garantir la qualité des prestations et des collaborations.",
    gradient: "from-[#DEB887] to-[#FFA500]",
    icon: "⭐",
  },
  {
    id: 5,
    title: "Messagerie intégrée",
    description:
      "Communiquez directement avec employeurs et travailleurs via une messagerie fluide et sécurisée.",
    gradient: "from-[#40E0D0] to-[#FFA500]",
    icon: "💬",
  },
  {
    id: 6,
    title: "Notifications push",
    description:
      "Recevez des alertes en temps réel pour chaque nouvelle mission, candidature ou paiement.",
    gradient: "from-[#00BFFF] to-[#DEB887]",
    icon: "🔔",
  },
];

export const steps = [
  {
    step: "01",
    title: "Créez votre profil",
    description:
      "Employeurs et travailleurs configurent leur profil complet avec compétences, disponibilités et secteur d'activité.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=400&fit=crop",
  },
  {
    step: "02",
    title: "Publiez ou postulez",
    description:
      "Les employeurs publient des missions temporaires, les travailleurs qualifiés candidatent en un clic.",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&h=400&fit=crop",
  },
  {
    step: "03",
    title: "Mission & paiement",
    description:
      "Une fois la mission terminée, le paiement est effectué automatiquement via l'application.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
  },
];

export const stats = [
  { value: 12500, suffix: "+", label: "Travailleurs actifs" },
  { value: 3200, suffix: "+", label: "Employeurs partenaires" },
  { value: 48000, suffix: "+", label: "Missions réalisées" },
  { value: 4.8, suffix: "/5", label: "Note moyenne", decimals: 1 },
];

export const missions = [
  {
    id: 1,
    title: "Serveur événementiel",
    company: "Grand Hôtel Riviera",
    location: "Nice, France",
    rate: "18 €/h",
    duration: "3 jours",
    sector: "Hôtellerie",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop",
    urgent: true,
  },
  {
    id: 2,
    title: "Chef de rang",
    company: "Brasserie Le Mistral",
    location: "Marseille, France",
    rate: "16 €/h",
    duration: "1 semaine",
    sector: "Restauration",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop",
    urgent: false,
  },
  {
    id: 3,
    title: "Hôte d'accueil salon",
    company: "Events Pro Cannes",
    location: "Cannes, France",
    rate: "20 €/h",
    duration: "2 jours",
    sector: "Événementiel",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=300&fit=crop",
    urgent: true,
  },
  {
    id: 4,
    title: "Guide touristique",
    company: "Azur Voyages",
    location: "Monaco",
    rate: "22 €/h",
    duration: "5 jours",
    sector: "Tourisme",
    image:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop",
    urgent: false,
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Sophie Martin",
    role: "Directrice RH, Hôtel Azur",
    quote:
      "AzulStaff a révolutionné notre recrutement saisonnier. En 48 heures, nous avons trouvé 15 serveurs qualifiés pour notre grand événement.",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop",
    rating: 5,
  },
  {
    id: 2,
    name: "Karim Benali",
    role: "Serveur indépendant",
    quote:
      "Grâce à AzulStaff, je gère mon emploi du temps librement et je trouve des missions bien payées près de chez moi. Le paiement est toujours rapide.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    rating: 5,
  },
  {
    id: 3,
    name: "Émilie Rousseau",
    role: "Gérante, Restaurant Le Port",
    quote:
      "La géolocalisation et le système de notation nous donnent une confiance totale. Nos équipes temporaires sont toujours au top.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    rating: 5,
  },
];

export const sectors = [
  { name: "Tourisme", count: "2 400+", color: "#40E0D0" },
  { name: "Hôtellerie", count: "3 100+", color: "#00BFFF" },
  { name: "Restauration", count: "4 800+", color: "#FFA500" },
  { name: "Événementiel", count: "1 900+", color: "#DEB887" },
];

export const footerLinks = {
  produit: [
    { label: "Fonctionnalités", href: "#fonctionnalites" },
    { label: "Tarifs", href: "#" },
    { label: "Sécurité", href: "#" },
    { label: "Application mobile", href: "#" },
  ],
  entreprise: [
    { label: "À propos", href: "#" },
    { label: "Carrières", href: "#" },
    { label: "Presse", href: "#" },
    { label: "Contact", href: "#" },
  ],
  legal: [
    { label: "Mentions légales", href: "#" },
    { label: "Politique de confidentialité", href: "#" },
    { label: "CGU", href: "#" },
    { label: "Cookies", href: "#" },
  ],
};

export const socialLinks = [
  { name: "LinkedIn", href: "#", icon: "in" },
  { name: "Instagram", href: "#", icon: "ig" },
  { name: "Twitter", href: "#", icon: "tw" },
  { name: "Facebook", href: "#", icon: "fb" },
];
