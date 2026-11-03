import React from "react";
import LegalLayout from "@/components/petfast/LegalLayout";
import LegalDocument from "@/components/petfast/LegalDocument";

const SECTIONS = [
  {
    title: "Identidad y domicilio del responsable",
    paragraphs: [
      "Bimeda México (en adelante, «Bimeda»), con domicilio en la República Mexicana, es responsable del tratamiento de los datos personales que usted nos proporciona a través del sitio de PETFAST (en adelante, «el Sitio»), en términos de la Ley Federal de Protección de Datos Personales en Posesión de los Particulares y su Reglamento.",
      "Para efectos de este aviso, el canal de atención es el correo electrónico contacto@petfast.com.mx.",
    ],
  },
  {
    title: "Datos personales que recabamos",
    paragraphs: [
      "Los datos que recabamos son los que usted decide compartirnos a través de nuestros formularios:",
    ],
    bullets: [
      "Datos de identificación y contacto: nombre completo, correo electrónico y teléfono.",
      "Datos de ubicación: ciudad o estado de residencia.",
      "Datos sobre su mascota: especie, edad y necesidades de salud que usted nos describe, incluidos los resultados del test de vitalidad.",
      "Datos profesionales, únicamente si usted es médico veterinario, estudiante o distribuidor: nombre de la clínica o negocio, escuela y, en su caso, número de cédula profesional.",
      "Productos de su interés y el tipo de solicitud que realiza.",
    ],
  },
  {
    title: "Finalidades primarias del tratamiento",
    paragraphs: ["Sus datos se utilizan para las siguientes finalidades necesarias para atender su solicitud:"],
    bullets: [
      "Identificarle y ponernos en contacto con usted por correo electrónico o teléfono.",
      "Atender solicitudes de información, asesoría, cotización o visita comercial relacionadas con los productos PETFAST.",
      "Canalizar su solicitud con distribuidores o médicos veterinarios autorizados de su región, cuando corresponda.",
      "Validar su perfil cuando solicite material técnico o información dirigida al sector veterinario.",
      "Dar seguimiento a solicitudes de muestras, material promocional o contacto comercial con Bimeda.",
      "Cumplir con obligaciones legales, regulatorias y de atención a requerimientos de autoridad competente.",
    ],
  },
  {
    title: "Finalidades secundarias",
    paragraphs: [
      "De manera adicional, y sólo si usted no se opone, utilizaremos su información de contacto para enviarle información sobre productos PETFAST, contenidos de salud y bienestar animal, promociones y comunicaciones de mercadotecnia de Bimeda.",
      "Si no desea que sus datos se traten para estas finalidades secundarias, puede manifestarlo enviando un correo a contacto@petfast.com.mx indicando su nombre y la leyenda «No deseo recibir comunicaciones promocionales». La negativa para estas finalidades no será motivo para negar la atención de su solicitud.",
    ],
  },
  {
    title: "Transferencias de datos personales",
    paragraphs: [
      "Sus datos personales no se venden, rentan ni comparten con terceros ajenos a Bimeda para fines distintos a los descritos en este aviso.",
      "Únicamente podrán transferirse a distribuidores y médicos veterinarios autorizados de PETFAST cuando sea necesario para atender la solicitud que usted realizó, así como a proveedores que prestan servicios tecnológicos y de envío de comunicaciones a Bimeda, que están obligados contractualmente a tratar la información sólo conforme a nuestras instrucciones. En su caso, dichas transferencias no requieren de su consentimiento conforme al artículo 37 de la Ley.",
    ],
  },
  {
    title: "Derechos ARCO y ejercicio de derechos",
    paragraphs: [
      "Usted tiene derecho a conocer qué datos personales tenemos de usted, para qué los utilizamos y las condiciones del uso que les damos (Acceso). Asimismo, es su derecho solicitar la corrección de su información personal cuando esté desactualizada, sea inexacta o incompleta (Rectificación); que la eliminemos de nuestros registros o bases de datos cuando no se le esté dando un uso conforme a los principios y deberes previstos en la normativa (Cancelación); así como oponerse al uso de sus datos personales para fines específicos (Oposición).",
      "Para ejercer cualquiera de estos derechos, envíe un correo a contacto@petfast.com.mx con el asunto «Derechos ARCO», acompañado de: su nombre completo, un medio para comunicarle la respuesta, copia de una identificación oficial, la descripción clara y precisa de los datos respecto de los que desea ejercer el derecho y, en su caso, cualquier documento que facilite la localización de los datos. Le responderemos en un plazo máximo de 20 días hábiles.",
    ],
  },
  {
    title: "Revocación del consentimiento",
    paragraphs: [
      "En cualquier momento puede revocar el consentimiento que nos otorgó para el tratamiento de sus datos personales. Para ello deberá enviar su solicitud a contacto@petfast.com.mx. Es importante que considere que no podremos continuar con la atención de su solicitud si la revocación impide el cumplimiento de una finalidad primaria.",
    ],
  },
  {
    title: "Cookies y tecnologías de rastreo",
    paragraphs: [
      "El Sitio puede utilizar cookies, píxeles y tecnologías similares para recordar sus preferencias, medir la navegación y mejorar la experiencia de uso. Estas tecnologías no recaban datos personales sensibles.",
      "Usted puede deshabilitar, eliminar o bloquear las cookies desde la configuración de su navegador. Al hacerlo, algunas funciones del Sitio podrían no operar correctamente.",
    ],
  },
  {
    title: "Seguridad de la información",
    paragraphs: [
      "Bimeda implementa medidas de seguridad administrativas, técnicas y físicas razonables para proteger sus datos personales contra daño, pérdida, alteración, destrucción, uso, acceso o tratamiento no autorizado. El acceso a su información está limitado al personal que lo requiere para atender su solicitud.",
    ],
  },
  {
    title: "Sitio informativo y datos de terceros",
    paragraphs: [
      "El Sitio es un canal de contacto y no solicita datos de pago, de salud personal del tutor ni de menores de edad. Si usted comparte información de otra persona, deberá contar con su autorización y con la capacidad legal para otorgarla.",
    ],
  },
  {
    title: "Cambios al aviso de privacidad",
    paragraphs: [
      "Este aviso puede ser modificado por cambios en las prácticas internas de Bimeda, en la legislación aplicable o en los servicios ofrecidos. Cualquier cambio será publicado en esta misma página, indicando la fecha de su última actualización, por lo que le recomendamos consultarla periódicamente.",
    ],
  },
  {
    title: "Consentimiento",
    paragraphs: [
      "Al ingresar sus datos en cualquiera de los formularios del Sitio y enviarlos, usted manifiesta su consentimiento expreso para que sus datos personales sean tratados conforme a los términos de este aviso de privacidad.",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalLayout>
      <LegalDocument
        eyebrow="Aviso de privacidad"
        title="Aviso de privacidad"
        updated="noviembre de 2026"
        intro="En Bimeda México respaldamos el cuidado de los animales y también el tratamiento responsable de la información que compartes con nosotros. Este aviso explica qué datos personales recabamos a través de la plataforma PETFAST, con qué finalidad los utilizamos y cómo puedes ejercer tus derechos."
        sections={SECTIONS}
      />
    </LegalLayout>
  );
}