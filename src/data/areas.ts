import type { Area } from "@/data/types";

export const areas: Area[] = [
  {
    id: "civil",
    title: "Derecho Civil",
    description:
      "Protegemos tus derechos e intereses en asuntos relacionados con contratos, obligaciones, bienes y responsabilidades civiles.",
    services: [
      "Elaboración y revisión de contratos",
      "Indemnización por daños y perjuicios",
      "Cumplimiento de obligaciones contractuales",
      "Desalojo y recuperación de bienes",
      "Conflictos patrimoniales",
      "Compraventa de inmuebles",
    ],
    icon: "file-signature",
    whatsappContext: "civil",
  },
  {
    id: "familia",
    title: "Derecho de Familia",
    description:
      "Brindamos orientación y soluciones legales para situaciones familiares, procurando proteger los derechos e intereses de sus integrantes.",
    services: [
      "Divorcio y separación convencional",
      "Pensión de alimentos",
      "Aumento o reducción de pensiones",
      "Tenencia y régimen de visitas",
      "Reconocimiento de paternidad",
      "Liquidación de sociedad de gananciales",
      "Violencia familiar y medidas de protección",
    ],
    icon: "users-round",
    whatsappContext: "familia",
  },
  {
    id: "penal",
    title: "Derecho Penal",
    description:
      "Ofrecemos asesoría y representación legal durante investigaciones y procesos penales, tanto para personas investigadas como para víctimas.",
    services: [
      "Defensa de personas investigadas o acusadas",
      "Asesoría a víctimas de delitos",
      "Acompañamiento en investigaciones policiales y fiscales",
      "Defensa en procesos judiciales",
      "Presentación y seguimiento de denuncias",
      "Solicitud de medidas de protección y reparación civil",
    ],
    icon: "shield-check",
    whatsappContext: "penal",
  },
];
