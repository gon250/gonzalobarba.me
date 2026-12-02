// Texts for the Gigabye support and privacy pages, in English and Spanish.
// The App Store links here with ?lang=es for the Spanish listing.

export type Lang = "en" | "es";

export const APP_ID = "6840165363";
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_ID}`;
export const UPDATED = { en: "Last updated: 27 November 2026", es: "Última actualización: 27 de noviembre de 2026" };

type Section = { title: string; paragraphs?: string[]; items?: string[]; after?: string[] };

export const content = {
  en: {
    backToHome: "← Back to home",
    tagline: "Bye, gigabytes. Gigabye finds similar shots, old screenshots, blurry photos and forgotten recordings, selects them for you and frees up space in one tap. You only rescue what you want to keep.",
    galleryAlt: ["How much space you can free, by category", "Similar shots: the best one of each group is kept", "Tap or swipe across a row to keep photos", "Everything is analyzed on your iPhone"],
    download: "Download on the App Store",
    privacyLink: "Privacy policy",
    supportLink: "Help & support",
    guidesLink: "Guides",
    support: {
      title: "Gigabye – Help & Support",
      heading: "Help & support",
      intro: "Questions, feedback or a problem? Send us a message and we'll reply as soon as we can, usually within 2 working days.",
      faqTitle: "Frequently asked questions",
      formTitle: "Contact us",
      form: {
        name: "Name",
        email: "Email",
        topic: "Topic",
        topics: { purchase: "Purchase or restore", bug: "Something isn't working", idea: "Idea or feedback", privacy: "Privacy", other: "Other" },
        message: "Message",
        send: "Send",
        sending: "Sending…",
        success: "Thanks! We'll get back to you soon.",
        error: "The message couldn't be sent. Please try again later.",
        privacyNote: "We only use your name and email to answer you.",
      },
      faq: [
        ["How does Gigabye choose what to delete?", "It groups your library into categories: similar shots (it keeps the best one of each group), screenshots older than 30 days, blurry or failed photos, old screen recordings and large videos. Everything it suggests arrives selected, and you tap or swipe across a row to keep anything. Favorites and large videos are never selected for you."],
        ["Can I get deleted photos back?", "Yes. Gigabye deletes through iOS, so everything goes to Recently Deleted in the Photos app, where it stays for 30 days. Open Photos → Albums → Recently Deleted to recover it."],
        ["Why didn't my storage go down right away?", "iOS keeps deleted items in Recently Deleted for 30 days. Empty that album in Photos to get the space back now."],
        ["Is it free?", "Your first 100 deletions are free. After that, a single payment unlocks Gigabye forever. There is no subscription."],
        ["How do I restore my purchase?", "Open Settings in Gigabye and tap Restore purchases, using the same Apple Account you bought it with. The unlock screen also has a Restore button."],
        ["Why are some similar photos or blurry photos missing?", "Similar and blurry photos are found by analyzing each photo on your iPhone, right after the first results appear. With a big library this can take a few minutes the first time; later scans only look at new photos. Photos that are only in iCloud and not downloaded to your iPhone may be skipped."],
        ["I gave access to only some photos", "Gigabye can only see the photos you shared with it. To clean your whole library, go to iPhone Settings → Apps → Gigabye → Photos and choose Full Access."],
        ["Does Gigabye upload my photos?", "No. Every photo is analyzed on your iPhone and nothing is sent to us or anyone else. There is no account."],
      ] as [string, string][],
    },
    privacy: {
      title: "Gigabye – Privacy Policy",
      heading: "Privacy Policy",
      summaryTitle: "In short",
      summary: [
        "Your photos and videos never leave your iPhone.",
        "There is no account and no sign-up.",
        "We don't collect any data: no analytics, no ads, no tracking.",
        "Purchases are handled by Apple.",
      ],
      sections: [
        { title: "1. Who we are", paragraphs: ["Gigabye is developed by Gonzalo Barba, based in Spain. For any privacy question, use the contact form on the support page."] },
        {
          title: "2. Your photo library",
          paragraphs: [
            "Gigabye asks for access to your photo library to find photos and videos you may want to delete. You can give full or limited access, and change it at any time in iPhone Settings → Apps → Gigabye → Photos.",
            "Each photo is analyzed on your iPhone with Apple's on-device frameworks, to find similar shots and blurry photos. Photos, videos and the results of this analysis are never sent to us or to anyone else.",
            "To avoid repeating work, Gigabye keeps a small cache of the analysis results (a quality score and a visual fingerprint for each photo) in the app's storage on your iPhone. Deleting the app deletes it.",
            "Deleting is done through iOS and always asks for your confirmation. Deleted items go to Recently Deleted in the Photos app, where they stay for 30 days.",
            "If your photos are stored in iCloud Photos, iOS may download a full-size version from your own iCloud when you open a preview. That happens between your iPhone and Apple.",
          ],
        },
        {
          title: "3. Data we collect",
          paragraphs: ["None. Gigabye has no analytics, no advertising and no tracking, and it doesn't connect to our servers."],
        },
        {
          title: "4. iCloud",
          paragraphs: ["Gigabye stores one number in your own iCloud: how many of the free deletions you have used, so it carries over to a new iPhone. It contains nothing about your photos. Apple stores it under its own privacy terms; we can't see or access it."],
        },
        { title: "5. Purchases", paragraphs: ["The unlock is a one-time purchase processed by Apple through the App Store. We never see your payment details. The app only checks with Apple whether the purchase is active."] },
        { title: "6. Contact form", paragraphs: ["If you write to us, we receive your name, email and message, and use them only to reply to you. We delete them once your request is resolved."] },
        { title: "7. Children", paragraphs: ["Gigabye doesn't collect personal data from anyone, including children."] },
        {
          title: "8. Your rights",
          paragraphs: ["Under the GDPR you can ask us about any data we hold about you (in practice, only what you sent through the contact form), or ask for it to be deleted. You can also complain to your data protection authority (in Spain, the AEPD)."],
        },
        { title: "9. Changes", paragraphs: ["If this policy changes, we will update this page and the date below."] },
      ] as Section[],
    },
  },
  es: {
    backToHome: "← Volver al inicio",
    tagline: "Adiós, gigas. Gigabye encuentra fotos parecidas, capturas viejas, fotos borrosas y grabaciones olvidadas, las selecciona por ti y libera espacio de un toque. Tú solo rescatas lo que quieras conservar.",
    galleryAlt: ["Cuánto espacio puedes liberar, por categoría", "Fotos parecidas: se queda la mejor de cada grupo", "Toca o desliza por una fila para conservar fotos", "Todo se analiza en tu iPhone"],
    download: "Descargar en el App Store",
    privacyLink: "Política de privacidad",
    supportLink: "Ayuda y soporte",
    guidesLink: "Guías",
    support: {
      title: "Gigabye – Ayuda y soporte",
      heading: "Ayuda y soporte",
      intro: "¿Dudas, sugerencias o un problema? Escríbenos y te responderemos lo antes posible, normalmente en 2 días laborables.",
      faqTitle: "Preguntas frecuentes",
      formTitle: "Contacto",
      form: {
        name: "Nombre",
        email: "Correo electrónico",
        topic: "Tema",
        topics: { purchase: "Compra o restaurar", bug: "Algo no funciona", idea: "Idea o sugerencia", privacy: "Privacidad", other: "Otro" },
        message: "Mensaje",
        send: "Enviar",
        sending: "Enviando…",
        success: "¡Gracias! Te responderemos pronto.",
        error: "No se ha podido enviar el mensaje. Inténtalo más tarde.",
        privacyNote: "Solo usamos tu nombre y tu email para responderte.",
      },
      faq: [
        ["¿Cómo elige Gigabye qué borrar?", "Agrupa tu fototeca en categorías: fotos parecidas (se queda con la mejor de cada grupo), capturas de más de 30 días, fotos borrosas o fallidas, grabaciones de pantalla antiguas y vídeos grandes. Todo lo que propone llega seleccionado, y tú tocas o deslizas por una fila para conservar lo que quieras. Las favoritas y los vídeos grandes nunca se seleccionan solos."],
        ["¿Puedo recuperar las fotos borradas?", "Sí. Gigabye borra a través de iOS, así que todo va a «Eliminado» en la app Fotos, donde se guarda 30 días. Abre Fotos → Álbumes → Eliminado para recuperarlo."],
        ["¿Por qué no ha bajado el almacenamiento enseguida?", "iOS guarda lo borrado 30 días en «Eliminado». Vacía ese álbum en Fotos para recuperar el espacio ya."],
        ["¿Es gratis?", "Tus primeros 100 borrados son gratis. Después, un solo pago desbloquea Gigabye para siempre. No hay suscripción."],
        ["¿Cómo restauro mi compra?", "Abre Ajustes en Gigabye y toca Restaurar compras, con la misma cuenta de Apple con la que compraste. La pantalla de desbloqueo también tiene un botón Restaurar."],
        ["¿Por qué faltan fotos parecidas o borrosas?", "Las fotos parecidas y borrosas se encuentran analizando cada foto en tu iPhone, justo después de que aparezcan los primeros resultados. Con una fototeca grande la primera vez puede tardar unos minutos; después solo se miran las fotos nuevas. Las fotos que solo están en iCloud y no se han descargado en tu iPhone pueden quedarse fuera."],
        ["Di acceso solo a algunas fotos", "Gigabye solo ve las fotos que le has compartido. Para limpiar toda tu fototeca, ve a Ajustes del iPhone → Apps → Gigabye → Fotos y elige Acceso completo."],
        ["¿Gigabye sube mis fotos?", "No. Cada foto se analiza en tu iPhone y no se envía nada a nosotros ni a nadie. No hay cuentas."],
      ] as [string, string][],
    },
    privacy: {
      title: "Gigabye – Política de privacidad",
      heading: "Política de privacidad",
      summaryTitle: "En resumen",
      summary: [
        "Tus fotos y vídeos nunca salen de tu iPhone.",
        "No hay cuentas ni registro.",
        "No recogemos ningún dato: sin analítica, sin anuncios, sin rastreo.",
        "Las compras las gestiona Apple.",
      ],
      sections: [
        { title: "1. Quiénes somos", paragraphs: ["Gigabye lo desarrolla Gonzalo Barba, con sede en España. Para cualquier duda sobre privacidad, usa el formulario de la página de soporte."] },
        {
          title: "2. Tu fototeca",
          paragraphs: [
            "Gigabye pide acceso a tu fototeca para encontrar fotos y vídeos que quizá quieras borrar. Puedes dar acceso completo o limitado, y cambiarlo cuando quieras en Ajustes del iPhone → Apps → Gigabye → Fotos.",
            "Cada foto se analiza en tu iPhone con los frameworks de Apple que funcionan en el dispositivo, para encontrar fotos parecidas y borrosas. Las fotos, los vídeos y el resultado de ese análisis nunca se nos envían ni a nosotros ni a nadie.",
            "Para no repetir trabajo, Gigabye guarda una pequeña caché con los resultados del análisis (una puntuación de calidad y una huella visual de cada foto) en el almacenamiento de la app en tu iPhone. Al eliminar la app se borra.",
            "El borrado se hace a través de iOS y siempre pide tu confirmación. Lo borrado va a «Eliminado» en la app Fotos, donde se guarda 30 días.",
            "Si tus fotos están en Fotos en iCloud, iOS puede descargar la versión completa desde tu propio iCloud cuando abres una vista previa. Eso ocurre entre tu iPhone y Apple.",
          ],
        },
        {
          title: "3. Datos que recogemos",
          paragraphs: ["Ninguno. Gigabye no tiene analítica, ni publicidad, ni rastreo, y no se conecta a nuestros servidores."],
        },
        {
          title: "4. iCloud",
          paragraphs: ["Gigabye guarda un único número en tu propio iCloud: cuántos de los borrados gratis has usado, para que se mantenga en un iPhone nuevo. No contiene nada sobre tus fotos. Apple lo guarda según sus propias condiciones de privacidad; nosotros no podemos verlo ni acceder a él."],
        },
        { title: "5. Compras", paragraphs: ["El desbloqueo es una compra única que procesa Apple a través del App Store. Nunca vemos tus datos de pago. La app solo consulta a Apple si la compra está activa."] },
        { title: "6. Formulario de contacto", paragraphs: ["Si nos escribes, recibimos tu nombre, tu email y tu mensaje, y solo los usamos para responderte. Los borramos cuando tu consulta queda resuelta."] },
        { title: "7. Menores", paragraphs: ["Gigabye no recoge datos personales de nadie, tampoco de menores."] },
        {
          title: "8. Tus derechos",
          paragraphs: ["Según el RGPD puedes preguntarnos por cualquier dato tuyo que tengamos (en la práctica, solo lo que nos envíes por el formulario de contacto) o pedir que se borre. También puedes reclamar ante la Agencia Española de Protección de Datos (AEPD)."],
        },
        { title: "9. Cambios", paragraphs: ["Si esta política cambia, actualizaremos esta página y la fecha de abajo."] },
      ] as Section[],
    },
  },
};
