import type { IconName } from "@/components/Icon";
import type { BenefitArtName } from "@/components/illustrations/BenefitArt";

export const methodSteps: { icon: IconName; number: string; title: string; text: string }[] = [
  {
    icon: "group",
    number: "01",
    title: "Grupos pequeños",
    text: "Máximo 8 alumnos para escuchar, preguntar y recibir ayuda.",
  },
  {
    icon: "target",
    number: "02",
    title: "Un proyecto final",
    text: "Cada curso termina con algo propio, funcional y presentable.",
  },
  {
    icon: "progress",
    number: "03",
    title: "Seguimiento del progreso",
    text: "Observamos el avance y reforzamos lo que necesite más práctica.",
  },
  {
    icon: "message",
    number: "04",
    title: "Comunicación directa",
    text: "Coordinamos avances y dudas con los padres o tutores.",
  },
];

export const safetyRules = [
  "Inscripción y comunicación solo con padres o tutores.",
  "No grabamos a los alumnos durante las clases.",
  "No agregamos a menores a grupos públicos.",
  "Enseñamos y orientamos; no hacemos tareas por los alumnos.",
];

export const prices: {
  icon: IconName;
  title: string;
  amount: number;
  detail: string;
  featured: boolean;
}[] = [
  {
    icon: "code",
    title: "Clase particular",
    amount: 35,
    detail: "1 hora · Atención individual",
    featured: false,
  },
  {
    icon: "calendar",
    title: "Paquete particular",
    amount: 120,
    detail: "4 horas · Coordina tus horarios",
    featured: true,
  },
  {
    icon: "group",
    title: "Curso grupal",
    amount: 150,
    detail: "S/120 de lanzamiento hasta el 6 de enero · 8 clases · Máximo 8 alumnos",
    featured: false,
  },
];

export const faqs = [
  {
    q: "¿Qué necesita mi hijo para participar?",
    a: "Una computadora o laptop (no tablet) con internet estable y micrófono. Para el curso de Scratch, una cuenta gratuita creada por el padre, madre o tutor. Antes de iniciar revisamos juntos que todo esté listo.",
  },
  {
    q: "¿Cómo son las clases online?",
    a: "Nos conectamos por Google Meet. El instructor explica en vivo, comparte ejemplos y acompaña a cada alumno mientras desarrolla su propio proyecto.",
  },
  {
    q: "¿Qué pasa si falta a una clase?",
    a: "Le enviamos un video corto del instructor con la demostración de esa sesión para que se ponga al día. No grabamos a los alumnos.",
  },
  {
    q: "¿Entregan certificado?",
    a: "Sí. Entregamos una constancia digital a quien asiste al menos a 6 de las 8 sesiones y presenta su proyecto final.",
  },
  {
    q: "¿Cómo se realiza el pago?",
    a: "Coordinamos la inscripción y el pago directamente con el padre, madre o tutor por WhatsApp, por Yape o Plin. Puedes pagar el curso grupal en 2 cuotas: S/120 = 2 x S/60 o S/150 = 2 x S/75, la segunda antes de la sesión 5. No solicitamos pagos desde esta web.",
  },
  {
    q: "¿Cuándo empiezan los cursos grupales?",
    a: "El primer ciclo va del 9 al 31 de enero de 2027, con clases los sábados y domingos (hora de Perú): Kids de 9:00 a 10:00 y Teens de 10:30 a 11:30. Las inscripciones cierran el miércoles 6 de enero. Cada grupo se abre con un mínimo de 4 inscritos; si no se llega, eliges entre la devolución del 100% o pasar al grupo de febrero.",
  },
  {
    q: "¿Y si a mi hijo no le gusta?",
    a: "Si después de la primera clase a tu hijo no le gusta, te devolvemos el 100 %. Solo escríbenos por WhatsApp antes de la segunda clase.",
  },
  {
    q: "¿Necesita experiencia previa?",
    a: "No. Los cursos de inicio están pensados para aprender desde cero, con retos adecuados para cada edad.",
  },
];

export const benefits: { art: BenefitArtName; title: string; text: string }[] = [
  {
    art: "live",
    title: "Clases en vivo por Google Meet",
    text: "El instructor explica en vivo y acompaña a cada alumno mientras desarrolla su propio proyecto.",
  },
  {
    art: "group",
    title: "Máximo 8 alumnos por grupo",
    text: "Grupos pequeños para escuchar, preguntar y recibir ayuda.",
  },
  {
    art: "weekend",
    title: "Los fines de semana",
    text: "Sábados y domingos, desde casa y sin traslados.",
  },
  {
    art: "project",
    title: "Crea su propio juego",
    text: "Kids termina con un videojuego en Scratch; Teens, con un mini-RPG en Python.",
  },
  {
    art: "ai",
    title: "Kids incluye una clase de IA",
    text: "Controla su juego con gestos usando Teachable Machine, sin cuentas.",
  },
  {
    art: "whatsapp",
    title: "Avances por WhatsApp",
    text: "La inscripción, los avisos y los reportes de avance van al padre, madre o tutor.",
  },
  {
    art: "demo",
    title: "Clase demostrativa gratis",
    text: "Conoce al instructor y la forma de trabajo antes de inscribirte, sin compromiso.",
  },
  {
    art: "refund",
    title: "Si no le gusta, te devolvemos el 100 %",
    text: "Si después de la primera clase a tu hijo no le gusta, te devolvemos el 100 %. Solo escríbenos por WhatsApp antes de la segunda clase.",
  },
  {
    art: "installments",
    title: "Pago en 2 cuotas",
    text: "Paga el curso grupal en 2 cuotas por Yape o Plin; la segunda, antes de la sesión 5.",
  },
];
