export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export const services: Service[] = [
  {
    id: 1,
    title: "Découpe sur mesure",
    description: "Service de découpe personnalisée pour répondre aux besoins spécifiques de votre entreprise. Filets, pavés, tronçons, selon vos spécifications.",
    icon: "FiScissors",
    image: "https://images.pexels.com/photos/6419747/pexels-photo-6419747.jpeg"
  },
  {
    id: 2,
    title: "Fumage artisanal",
    description: "Fumage traditionnel au bois de hêtre pour sublimer la saveur naturelle de nos truites. Différents degrés de fumage disponibles.",
    icon: "FiCloud",
    image: "https://images.pexels.com/photos/2871757/pexels-photo-2871757.jpeg"
  },
  {
    id: 3,
    title: "Valorisation des sous-produits",
    description: "Transformation complète et valorisation de tous les sous-produits pour une démarche éco-responsable et zéro déchet.",
    icon: "FiRefreshCcw",
    image: "https://images.pexels.com/photos/2252584/pexels-photo-2252584.jpeg"
  },
  {
    id: 4,
    title: "Conditionnement",
    description: "Solutions de conditionnement adaptées à vos besoins : sous vide, barquette, en vrac. Options d'étiquetage personnalisé.",
    icon: "FiPackage",
    image: "https://images.pexels.com/photos/8980974/pexels-photo-8980974.jpeg"
  },
  {
    id: 5,
    title: "Logistique",
    description: "Service logistique complet avec livraison réfrigérée pour garantir la fraîcheur de vos produits jusqu'à leur destination.",
    icon: "FiTruck",
    image: "https://images.pexels.com/photos/6169651/pexels-photo-6169651.jpeg"
  },
  {
    id: 6,
    title: "Développement de produits",
    description: "Accompagnement dans la création de nouveaux produits à base de truite pour diversifier votre offre commerciale.",
    icon: "FiTrendingUp",
    image: "https://images.pexels.com/photos/8980977/pexels-photo-8980977.jpeg"
  }
];
