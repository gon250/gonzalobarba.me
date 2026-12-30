// Texts for the Nonomar support and privacy pages, in English and Spanish.
// The app opens them with ?lang=xx for every language it runs in; anything that isn't Spanish gets English.

export type Lang = "en" | "es";

export const UPDATED = { en: "Last updated: 30 December 2026", es: "Última actualización: 30 de diciembre de 2026" };

type Section = { title: string; paragraphs?: string[]; items?: string[]; after?: string[] };

export const content = {
  en: {
    backToHome: "← Back to home",
    tagline: "Nonograms of the sea: dig in the sand, follow the numbers and find out which animal is hiding underneath. No ads, no subscription.",
    // Until the app has a page on the App Store. Then: a download link, like the other apps.
    comingSoon: "Coming soon to iPhone and iPad",
    cardsAlt: "Five cards from the album: a crab, an octopus, a golden frog, a blue whale and an anglerfish",
    privacyLink: "Privacy policy",
    supportLink: "Help & support",
    support: {
      title: "Nonomar – Help & Support",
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
        ["What is free and what does the purchase unlock?", "13 animals are free: the whole first zone, The Shore, and the first animal of every other zone. One single payment opens everything else. There is no subscription, and the App Store shows you the price before you buy."],
        ["How do I restore my purchase?", "Open Settings in Nonomar and tap Restore purchase, using the same Apple Account you bought it with. The purchase screen also has the button."],
        ["How do I get a golden card?", "Finish a board from start to end with No help: no hints and no warnings. You can choose it on each board, or for all new boards in Settings → Help. If you have already solved an animal, play its board again to go for gold."],
        ["Are my cards safe if I delete the app?", "Yes. They are kept in your own iCloud, so they come back when you install Nonomar again with the same Apple Account and iCloud turned on."],
        ["How do I change the language?", "Open Settings in Nonomar and tap Language. It takes you to iOS Settings, where you can choose the language of the app."],
      ] as [string, string][],
    },
    privacy: {
      title: "Nonomar – Privacy Policy",
      heading: "Privacy Policy",
      contact: "Contact us →",
      summaryTitle: "In short",
      summary: [
        "There is no account and no sign-up.",
        "Your cards, boards and play times are stored on your device and in your own iCloud. We have no server with players' progress.",
        "We collect usage statistics that aren't linked to who you are, to improve the game.",
        "No ads, no tracking across apps or websites, and we never sell data.",
        "Purchases are handled by Apple.",
      ],
      sections: [
        { title: "1. Who we are", paragraphs: ["Nonomar is developed by Gonzalo Barba, based in Spain. For any privacy question, use the contact form on the support page."] },
        {
          title: "2. Your progress",
          paragraphs: [
            "Your progress is saved on your device: your cards, the boards you have left halfway and your play times. We have no server that stores it.",
            "If iCloud is on for Nonomar, your progress is also kept in the private iCloud database of your Apple Account (CloudKit), so you can get it back after reinstalling the app or on another device. Apple stores it under its own privacy terms; we can't see or access it. You can turn this off in iOS Settings → your name → iCloud.",
            "Deleting the app removes only the copy on that device. To delete the copy in iCloud, go to iOS Settings → your name → iCloud, manage your storage and choose Nonomar.",
          ],
        },
        {
          title: "3. Usage statistics",
          paragraphs: ["To understand how Nonomar is played and make it better, the app sends events to our analytics provider, PostHog, on servers in the European Union. For example: a board was started, completed (with the seconds it took, the hints used and whether the card is golden) or left halfway; the album was opened; a card was shared; the purchase screen was seen or a purchase was completed."],
          items: [
            "Events use a random identifier created on your device. It is not linked to your name, email, Apple Account or advertising identifier.",
            "They can include the animal and zone of the board, the help level, how many cards you have and whether you own the complete version.",
            "Technical details are included, such as the app version, iOS version, device model and language, and a description of the error if something fails.",
            "As with any internet connection, your IP address is part of each request. We don't use it to locate or identify you.",
          ],
          after: ["We process these statistics on the basis of our legitimate interest in improving the app and keep them only as long as they are useful for that. You can object at any time through the contact form."],
        },
        { title: "4. Purchases", paragraphs: ["The complete version is a one-time purchase processed by Apple through the App Store. We never see your payment details. The app only checks with Apple whether the purchase is active."] },
        { title: "5. Notifications", paragraphs: ["Notifications about new animals and news of the game are optional: you only get them if you turn them on. Apple delivers them through iCloud and its push notification service, and we don't get a list of who receives them. You can turn them off at any time in the app's settings or in iOS Settings → Notifications → Nonomar."] },
        { title: "6. Game Center", paragraphs: ["Achievements are optional and work through Game Center. Apple handles them under its own privacy policy."] },
        { title: "7. Sharing cards and Photos", paragraphs: ["A card is shared or saved to Photos only when you ask for it. The image is created on your device and only goes where you send it. Nonomar can only add the image to Photos: it never reads your library."] },
        { title: "8. Contact form", paragraphs: ["If you write to us, we receive your name, email, topic and message through the messaging service Telegram, and use them only to reply to you. We delete them once your request is resolved."] },
        { title: "9. Children", paragraphs: ["Nonomar is suitable for all ages. The game never asks for a name, an age or an email address, and we don't knowingly collect personal data from children. If you are a child and need help, ask an adult to write to us. If you are a parent and have a question, contact us."] },
        {
          title: "10. Your rights",
          paragraphs: ["Under the GDPR you can ask us about the data we process, object to it or ask for it to be deleted, using the contact form. Because the statistics aren't linked to who you are, we may not be able to tell which ones are yours. You can also complain to your data protection authority (in Spain, the AEPD)."],
        },
        { title: "11. Changes", paragraphs: ["If this policy changes, we will update this page and the date below."] },
      ] as Section[],
    },
  },
  es: {
    backToHome: "← Volver al inicio",
    tagline: "Nonogramas del mar: cava en la arena, sigue los números y descubre qué animal se esconde debajo. Sin anuncios y sin suscripción.",
    comingSoon: "Próximamente en iPhone y iPad",
    cardsAlt: "Cinco cromos del álbum: un cangrejo, un pulpo, una rana dorada, una ballena azul y un rape abisal",
    privacyLink: "Política de privacidad",
    supportLink: "Ayuda y soporte",
    support: {
      title: "Nonomar – Ayuda y soporte",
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
        ["¿Qué es gratis y qué desbloquea la compra?", "Hay 13 animales gratis: toda la primera zona, La orilla, y el primer animal de cada una de las demás. Un único pago abre todo lo demás. No hay suscripción, y el App Store te muestra el precio antes de comprar."],
        ["¿Cómo restauro mi compra?", "Abre Ajustes en Nonomar y toca Restaurar compra, con la misma cuenta de Apple con la que compraste. La pantalla de compra también tiene el botón."],
        ["¿Cómo consigo un cromo dorado?", "Termina un tablero de principio a fin en Sin ayuda: sin pistas ni avisos. Puedes elegirlo en cada tablero, o para todos los nuevos en Ajustes → Ayuda. Si ya has resuelto un animal, repite su tablero para ir a por el dorado."],
        ["¿Pierdo mis cromos si borro la app?", "No. Se guardan en tu propio iCloud, así que vuelven cuando instalas Nonomar otra vez con la misma cuenta de Apple y iCloud activado."],
        ["¿Cómo cambio el idioma?", "Abre Ajustes en Nonomar y toca Idioma. Te lleva a los Ajustes de iOS, donde puedes elegir el idioma de la app."],
      ] as [string, string][],
    },
    privacy: {
      title: "Nonomar – Política de privacidad",
      heading: "Política de privacidad",
      contact: "Contactar →",
      summaryTitle: "En resumen",
      summary: [
        "No hay cuentas ni registro.",
        "Tus cromos, tableros y tiempos de juego se guardan en tu dispositivo y en tu propio iCloud. No tenemos ningún servidor con el progreso de los jugadores.",
        "Recogemos estadísticas de uso que no están vinculadas a tu identidad, para mejorar el juego.",
        "Sin anuncios, sin rastreo entre apps o webs, y nunca vendemos datos.",
        "Las compras las gestiona Apple.",
      ],
      sections: [
        { title: "1. Quiénes somos", paragraphs: ["Nonomar lo desarrolla Gonzalo Barba, con sede en España. Para cualquier duda sobre privacidad, usa el formulario de la página de soporte."] },
        {
          title: "2. Tu progreso",
          paragraphs: [
            "Tu progreso se guarda en tu dispositivo: tus cromos, los tableros que has dejado a medias y tus tiempos de juego. No tenemos ningún servidor que lo almacene.",
            "Si iCloud está activado para Nonomar, tu progreso también se guarda en la base de datos privada de iCloud de tu cuenta de Apple (CloudKit), para que puedas recuperarlo al reinstalar la app o en otro dispositivo. Apple lo guarda según sus propias condiciones de privacidad; nosotros no podemos verlo ni acceder a él. Puedes desactivarlo en Ajustes de iOS → tu nombre → iCloud.",
            "Eliminar la app solo borra la copia de ese dispositivo. Para borrar la copia de iCloud, ve a Ajustes de iOS → tu nombre → iCloud, gestiona el almacenamiento y elige Nonomar.",
          ],
        },
        {
          title: "3. Estadísticas de uso",
          paragraphs: ["Para entender cómo se juega a Nonomar y mejorarlo, la app envía eventos a nuestro proveedor de analítica, PostHog, en servidores de la Unión Europea. Por ejemplo: se ha empezado un tablero, se ha completado (con los segundos que ha llevado, las pistas usadas y si el cromo es dorado) o se ha dejado a medias; se ha abierto el álbum; se ha compartido un cromo; se ha visto la pantalla de compra o se ha completado una compra."],
          items: [
            "Los eventos usan un identificador aleatorio creado en tu dispositivo. No está vinculado a tu nombre, tu email, tu cuenta de Apple ni al identificador de publicidad.",
            "Pueden incluir el animal y la zona del tablero, el nivel de ayuda, cuántos cromos tienes y si tienes la versión completa.",
            "Se incluyen datos técnicos, como la versión de la app, la versión de iOS, el modelo de dispositivo y el idioma, y una descripción del error si algo falla.",
            "Como en cualquier conexión a internet, tu dirección IP forma parte de cada petición. No la usamos para localizarte ni identificarte.",
          ],
          after: ["Tratamos estas estadísticas por nuestro interés legítimo en mejorar la app y solo las conservamos mientras sean útiles para ello. Puedes oponerte cuando quieras a través del formulario de contacto."],
        },
        { title: "4. Compras", paragraphs: ["La versión completa es una compra única que procesa Apple a través del App Store. Nunca vemos tus datos de pago. La app solo consulta a Apple si la compra está activa."] },
        { title: "5. Notificaciones", paragraphs: ["Los avisos de animales nuevos y novedades del juego son opcionales: solo los recibes si los activas. Los entrega Apple a través de iCloud y de su servicio de notificaciones push, y nosotros no tenemos ninguna lista de quién los recibe. Puedes desactivarlos cuando quieras en los ajustes de la app o en Ajustes de iOS → Notificaciones → Nonomar."] },
        { title: "6. Game Center", paragraphs: ["Los logros son opcionales y funcionan con Game Center. Los gestiona Apple según su propia política de privacidad."] },
        { title: "7. Compartir cromos y Fotos", paragraphs: ["Un cromo solo se comparte o se guarda en Fotos cuando tú lo pides. La imagen se crea en tu dispositivo y solo va adonde tú la envíes. Nonomar solo puede añadir la imagen a Fotos: nunca lee tu fototeca."] },
        { title: "8. Formulario de contacto", paragraphs: ["Si nos escribes, recibimos tu nombre, tu email, el tema y tu mensaje a través del servicio de mensajería Telegram, y solo los usamos para responderte. Los borramos cuando tu consulta queda resuelta."] },
        { title: "9. Menores", paragraphs: ["Nonomar es apto para todas las edades. El juego nunca pide un nombre, una edad ni un email, y no recogemos conscientemente datos personales de menores. Si eres menor y necesitas ayuda, pide a una persona adulta que nos escriba. Si eres padre, madre o tutor y tienes una duda, contáctanos."] },
        {
          title: "10. Tus derechos",
          paragraphs: ["Según el RGPD puedes preguntarnos por los datos que tratamos, oponerte a ello o pedir que se borren, a través del formulario de contacto. Como las estadísticas no están vinculadas a tu identidad, puede que no podamos saber cuáles son tuyas. También puedes reclamar ante la Agencia Española de Protección de Datos (AEPD)."],
        },
        { title: "11. Cambios", paragraphs: ["Si esta política cambia, actualizaremos esta página y la fecha de abajo."] },
      ] as Section[],
    },
  },
};
