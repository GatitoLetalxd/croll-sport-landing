export interface AcademyShift {
  id: string;
  label: string;
  timeRange: string;
  shortTime: string;
  focusTag: string;
  description: string;
}

export interface AcademyBenefit {
  id: string;
  title: string;
  description: string;
  icon: 'users' | 'target' | 'layers' | 'shield' | 'award' | 'thermometer';
}

export interface AcademyPhone {
  id: string;
  label: string;
  display: string;
  e164: string;
}

export interface AcademyFaq {
  id: string;
  question: string;
  answer: string;
}

export interface SwimmingHealthBenefit {
  id: string;
  title: string;
  description: string;
  icon: 'wind' | 'activity' | 'shield' | 'brain' | 'smile' | 'heart-pulse';
}

export interface SwimmingStyle {
  id: 'crol' | 'espalda' | 'pecho' | 'mariposa';
  name: string;
  shortLabel: string;
  tagline: string;
  level: string;
  focus: string;
  summary: string;
  keyPoints: string[];
  academyTip: string;
}

export const ACADEMY = {
  brandName: 'Croll Sport',
  fullName: 'Academia de Natación Croll Sport',
  season: 'Verano 2027',
  director: 'Prof. Roger Montufar Villena',
  startDateDisplay: 'Martes 05 de enero de 2027',
  startDateShort: 'Martes 05 de enero',
  startDateIso: '2027-01-05T09:00:00-05:00',
  urgencyBadge: '¡Vacantes Limitadas!',
  days: 'Martes – Jueves – Sábados',
  poolFeature: 'Piscina temperada',
  location: {
    short: 'Cruce Penal – Socabaya',
    district: 'Socabaya, Arequipa, Perú',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Cruce+Penal+Socabaya+Arequipa+Peru',
    // Replace with your exact Google Maps Embed iframe src URL when available
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Cruce+Penal+Socabaya+Arequipa+Peru&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  phones: [
    {
      id: 'primary',
      label: 'Informes principal',
      display: '968 562 703',
      e164: '51968562703',
    },
    {
      id: 'secondary',
      label: 'Informes alterno',
      display: '941 413 884',
      e164: '51941413884',
    },
  ] satisfies AcademyPhone[],
  shifts: [
    {
      id: 'turno-1',
      label: '1.º Turno',
      timeRange: '9:00 a. m. a 10:00 a. m.',
      shortTime: '9:00 – 10:00 a. m.',
      focusTag: 'Primera hora de la mañana',
      description:
        'Arranca la mañana con energía en nuestra piscina temperada desde primera hora.',
    },
    {
      id: 'turno-2',
      label: '2.º Turno',
      timeRange: '10:00 a. m. a 11:00 a. m.',
      shortTime: '10:00 – 11:00 a. m.',
      focusTag: 'Horario intermedio',
      description:
        'El horario favorito de las familias: agua rica, sol suave y ritmo dinámico.',
    },
    {
      id: 'turno-3',
      label: '3.º Turno',
      timeRange: '11:00 a. m. a 12:00 p. m.',
      shortTime: '11:00 a. m. – 12:00 p. m.',
      focusTag: 'Media mañana',
      description:
        'Cierra la mañana nadando, jugando y ganando confianza junto a tus profes.',
    },
  ] satisfies AcademyShift[],
  benefits: [
    {
      id: 'three-coaches',
      title: 'Contamos con 3 profesores por turno',
      description:
        'Tres profes en el agua guiando y cuidando cada avance.',
      icon: 'users',
    },
    {
      id: 'personalized',
      title: 'Enseñanza personalizada',
      description:
        'Cada alumno aprende a su ritmo, con paciencia y alegría.',
      icon: 'target',
    },
    {
      id: 'small-groups',
      title: 'Grupos reducidos',
      description:
        'Menos espera en el borde y mucho más tiempo nadando.',
      icon: 'layers',
    },
    {
      id: 'safety',
      title: 'Seguridad permanente en la piscina',
      description:
        'Supervisión constante dentro y fuera de la piscina en todo momento.',
      icon: 'shield',
    },
    {
      id: 'qualified',
      title: 'Profesores calificados y con experiencia',
      description:
        'Equipo calificado, cercano y con vocación junto al Prof. Roger.',
      icon: 'award',
    },
    {
      id: 'heated-pool',
      title: 'Piscina temperada',
      description:
        'Agua calentita y agradable desde las 9:00 a. m. hasta el mediodía.',
      icon: 'thermometer',
    },
  ] satisfies AcademyBenefit[],
  faqs: [
    {
      id: 'inicio-dias',
      question: '¿Cuándo inician las clases y qué días se entrena?',
      answer:
        'Arrancamos el martes 05 de enero de 2027. Entrenamos tres veces por semana: martes, jueves y sábados por la mañana.',
    },
    {
      id: 'piscina-temperada',
      question: '¿La piscina es temperada?',
      answer:
        '¡Sí! Nuestra piscina es temperada para que entrenen cómodos y felices en cualquiera de los 3 turnos (de 9:00 a. m. a 12:00 p. m.).',
    },
    {
      id: 'como-reservar',
      question: '¿Cómo reservo una vacante o consulto los costos?',
      answer:
        'Escríbenos por WhatsApp al 968 562 703 o al 941 413 884 (o usa el formulario de arriba) y te confirmamos cupos y tarifas al instante.',
    },
    {
      id: 'tres-profesores',
      question: '¿Cómo trabajan los 3 profesores por turno?',
      answer:
        'En cada hora hay 3 profes atendiendo grupos reducidos por nivel, para que cada alumno reciba guía cercana desde el día uno.',
    },
    {
      id: 'sin-experiencia',
      question: '¿Necesita saber nadar previamente para inscribirse?',
      answer:
        '¡Para nada! Enseñamos desde adaptación y confianza en el agua hasta técnica de estilos, siempre al ritmo de cada alumno.',
    },
    {
      id: 'implementos',
      question: '¿Qué implementos básicos conviene llevar a clase?',
      answer:
        'Ropa de baño cómoda, gorro de natación, lentes de agua, toalla y sandalias antideslizantes.',
    },
    {
      id: 'ubicacion',
      question: '¿Dónde está ubicada exactamente la academia?',
      answer:
        'Estamos en Cruce Penal – Socabaya (Arequipa). Pídenos la ubicación por WhatsApp para llegar directo sin rodeos.',
    },
  ] satisfies AcademyFaq[],
  swimmingBenefits: [
    {
      id: 'capacidad-pulmonar',
      title: 'Pulmones fuertes',
      description:
        'Mejora la respiración y resistencia, ideal para la altura de Arequipa.',
      icon: 'wind',
    },
    {
      id: 'postura-completa',
      title: 'Mejor postura',
      description:
        'Fortalece brazos, piernas y espalda de forma pareja y sin impacto.',
      icon: 'activity',
    },
    {
      id: 'seguridad-vida',
      title: 'Seguridad para toda la vida',
      description:
        'Aprender a flotar y desplazarse da tranquilidad real en piscinas y playas.',
      icon: 'shield',
    },
    {
      id: 'coordinacion-mente',
      title: 'Más coordinación y enfoque',
      description:
        'Unir brazada, patada y respiración despierta ritmo y concentración.',
      icon: 'brain',
    },
    {
      id: 'confianza-verano',
      title: 'Menos pantallas, más verano',
      description:
        'Nuevos amigos, autoestima arriba y un verano lleno de energía sana.',
      icon: 'smile',
    },
    {
      id: 'bajo-impacto',
      title: 'Mejor descanso cada noche',
      description:
        'El agua temperada libera energía positivamente y ayuda a dormir feliz.',
      icon: 'heart-pulse',
    },
  ] satisfies SwimmingHealthBenefit[],
  stylesGuide: [
    {
      id: 'crol',
      name: 'Crol (Estilo libre)',
      shortLabel: 'Crol (Libre)',
      tagline: 'Rápido, natural y divertido',
      level: 'Iniciación e intermedio',
      focus: 'Respiración lateral y ritmo fluido',
      summary:
        '¡El favorito para deslizarse rápido, respirar con soltura y ganar confianza desde las primeras clases!',
      keyPoints: [
        'Brazos alternos entrando suave delante del hombro.',
        'Patada continua desde la cadera con pies relajados.',
        'Giro lateral de cabeza para respirar sin frenar.',
      ],
      academyTip:
        'Es el primer estilo que consolidamos tras la flotación porque da soltura rápida en el agua.',
    },
    {
      id: 'espalda',
      name: 'Espalda (Dorso)',
      shortLabel: 'Espalda',
      tagline: 'Postura de campeón y aire libre',
      level: 'Básico e intermedio',
      focus: 'Alineación dorsal y confianza boca arriba',
      summary:
        'Mirada al cielo, respiración libre y una postura de campeón con el rostro siempre fuera del agua.',
      keyPoints: [
        'Cabeza estable mirando arriba con orejas en el agua.',
        'Brazada alterna acompañando el giro suave de hombros.',
        'Patada constante que mantiene el cuerpo a flote.',
      ],
      academyTip:
        'Lo practicamos muy temprano junto al crol para cuidar la espalda y quitar todo miedo.',
    },
    {
      id: 'pecho',
      name: 'Pecho (Braza)',
      shortLabel: 'Pecho (Braza)',
      tagline: 'Ritmo tranquilo y desplazamiento suave',
      level: 'Básico a intermedio',
      focus: 'Coordinación simétrica y deslizamiento',
      summary:
        'Ritmo tranquilo, patada de rana y desplazamiento cómodo sin apuros para disfrutar cada largo.',
      keyPoints: [
        'Brazada circular al frente para sacar la cabeza a respirar.',
        'Patada simultánea con impulso firme hacia atrás.',
        'Breve deslizamiento estirado para avanzar con menos esfuerzo.',
      ],
      academyTip:
        'Ideal para aprender a dosificar la energía y flotar relajado durante más tiempo.',
    },
    {
      id: 'mariposa',
      name: 'Mariposa',
      shortLabel: 'Mariposa',
      tagline: '¡Pura energía y onda de delfín!',
      level: 'Avanzado / perfeccionamiento',
      focus: 'Ondulación corporal y brazada simultánea',
      summary:
        '¡Pura energía y onda de delfín para quienes ya dominan lo básico y quieren subir de nivel!',
      keyPoints: [
        'Onda continua que nace en el pecho y la cadera.',
        'Doble patada de delfín en cada ciclo de brazos.',
        'Respiración frontal rápida aprovechando el impulso.',
      ],
      academyTip:
        'Lo enseñamos con juegos de delfín cuando la base está firme, potenciando fuerza y coordinación.',
    },
  ] satisfies SwimmingStyle[],
  // Optional fields ready to populate when additional academy details are provided:
  // pricing: { monthlyFee: 'S/ ...', registrationFee: 'S/ ...' },
  // ageRange: 'Niños desde ... años, jóvenes y adultos',
  // socialLinks: { facebook: '', instagram: '', tiktok: '' },
} as const;

export function buildWhatsAppUrl(phoneE164: string, message: string): string {
  const cleanPhone = phoneE164.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hola Prof. Roger, vi la web de Academia de Natación Croll Sport (Verano 2027) y quisiera información sobre vacantes, edades y horarios.';
