import React from "react";
import LegalLayout from "@/components/petfast/LegalLayout";
import LegalDocument from "@/components/petfast/LegalDocument";

const SECTIONS = [
  {
    title: "Aceptación",
    paragraphs: [
      "El acceso y uso del sitio de PETFAST (en adelante, «el Sitio»), operado por Bimeda México (en adelante, «Bimeda»), implica que usted acepta en su totalidad los presentes Términos y Condiciones de Uso. Si no está de acuerdo con ellos, le pedimos abstenerse de utilizar el Sitio.",
    ],
  },
  {
    title: "Naturaleza informativa del Sitio",
    paragraphs: [
      "El Sitio tiene fines informativos y de generación de contactos sobre los productos de la línea PETFAST. La información publicada, incluyendo el test de vitalidad, los beneficios descritos y las recomendaciones orientativas, no constituye diagnóstico ni prescripción veterinaria.",
      "La elección y administración de cualquier producto debe realizarse bajo la valoración de un médico veterinario. Nunca suspendas un tratamiento indicado por tu veterinario con base en el contenido de este Sitio.",
    ],
  },
  {
    title: "Uso permitido",
    paragraphs: ["Al usar el Sitio te comprometes a:"],
    bullets: [
      "Proporcionar información veraz, actualizada y de tu autoría en los formularios.",
      "Utilizar el Sitio únicamente con fines personales o profesionales lícitos, relacionados con la consulta sobre los productos PETFAST.",
      "No realizar actividades que dañen, interfieran o saturen el funcionamiento del Sitio, ni intentar acceder a áreas, datos o sistemas no autorizados.",
      "No reproducir, copiar ni explotar comercialmente el contenido del Sitio sin autorización previa y por escrito de Bimeda.",
    ],
  },
  {
    title: "Perfil veterinario y distribución",
    paragraphs: [
      "La información técnica o comercial dirigida a médicos veterinarios, estudiantes y distribuidores se presenta con fines de consulta profesional. Bimeda podrá solicitar datos que permitan validar el perfil del solicitante antes de compartir material técnico o información de precios.",
    ],
  },
  {
    title: "Productos, disponibilidad y compra",
    paragraphs: [
      "El Sitio no realiza ventas directas y no procesa pagos. La disponibilidad de los productos PETFAST depende de la región y de la red de distribuidores y médicos veterinarios autorizados. Las referencias a tiendas en línea corresponden a sitios de terceros independientes, y sus precios, políticas y procesos de compra son responsabilidad de dichas tiendas.",
    ],
  },
  {
    title: "Enlaces a sitios de terceros",
    paragraphs: [
      "El Sitio puede incluir enlaces a sitios de terceros, como redes sociales o tiendas en línea. Bimeda no controla dichos sitios ni es responsable de su contenido, políticas de privacidad o prácticas comerciales. El acceso a esos enlaces es bajo tu propia responsabilidad.",
    ],
  },
  {
    title: "Propiedad intelectual",
    paragraphs: [
      "Las marcas, logotipos, textos, imágenes, videos, diseños y demás contenido del Sitio son propiedad de Bimeda o se utilizan con autorización de sus titulares. Queda prohibido su uso, reproducción, distribución o modificación sin consentimiento previo y por escrito, salvo el uso informativo personal que no implique confusión o explotación comercial.",
    ],
  },
  {
    title: "Datos personales",
    paragraphs: [
      "El tratamiento de los datos personales que compartes en el Sitio se rige por nuestro Aviso de Privacidad, disponible en este mismo sitio. Al enviar un formulario confirmas haberlo leído y aceptado.",
    ],
  },
  {
    title: "Limitación de responsabilidad",
    paragraphs: [
      "Bimeda procura que la información del Sitio sea correcta y se encuentre actualizada; sin embargo, no garantiza la ausencia de errores, interrupciones o imprecisiones. En la medida permitida por la legislación aplicable, Bimeda no será responsable por daños derivados del uso o de la imposibilidad de uso del Sitio, del contenido publicado por terceros o del uso indebido de los productos sin la valoración de un médico veterinario.",
    ],
  },
  {
    title: "Menores de edad",
    paragraphs: [
      "El Sitio está dirigido a mayores de edad con capacidad legal para contratar. Si eres menor de edad, te pedimos no enviar datos personales sin la autorización de tu padre, madre o tutor.",
    ],
  },
  {
    title: "Modificaciones",
    paragraphs: [
      "Bimeda podrá modificar estos Términos y Condiciones en cualquier momento, publicando la versión vigente en esta misma página con su fecha de actualización. El uso continuado del Sitio después de una modificación implica su aceptación.",
    ],
  },
  {
    title: "Legislación aplicable y jurisdicción",
    paragraphs: [
      "Estos Términos y Condiciones se rigen por las leyes vigentes en los Estados Unidos Mexicanos. Para cualquier controversia derivada del uso del Sitio, las partes se someten a los tribunales competentes conforme a la legislación aplicable, sin perjuicio de los derechos que la ley reconoce al consumidor.",
    ],
  },
  {
    title: "Contacto",
    paragraphs: [
      "Para cualquier duda relacionada con estos Términos y Condiciones puedes escribirnos a contacto@petfast.com.mx, indicando en el asunto «Términos y condiciones».",
    ],
  },
];

export default function TermsOfService() {
  return (
    <LegalLayout>
      <LegalDocument
        eyebrow="Términos y condiciones"
        title="Términos y condiciones de uso"
        updated="noviembre de 2026"
        intro="Estos términos describen las reglas de uso de la plataforma PETFAST, el alcance de la información que compartimos y la responsabilidad de cada parte al navegar y enviar datos en el sitio operado por Bimeda México."
        sections={SECTIONS}
      />
    </LegalLayout>
  );
}