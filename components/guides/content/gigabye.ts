import { Guide } from "../types";

// iOS menu names checked against Apple's support pages (Spanish and English) on 2026-12-02.
// Gigabye facts follow its AGENTS.md: 100 free deletions, €4.99 / $4.99 once, everything on device,
// favourites never pre-selected, the best shot of each similar group kept, large videos never pre-selected.

const UPDATED = "2026-12-02";

const SOURCES_ES = [
  { label: "Apple: comprobar el almacenamiento del iPhone", url: "https://support.apple.com/es-es/108429" },
  { label: "Apple: fusionar fotos y vídeos duplicados en el iPhone", url: "https://support.apple.com/es-es/guide/iphone/iph1978d9c23/ios" },
  { label: "Apple: gestionar el almacenamiento de iCloud", url: "https://support.apple.com/es-es/108922" },
];

const SOURCES_EN = [
  { label: "Apple: How to check the storage on your iPhone and iPad", url: "https://support.apple.com/en-us/108429" },
  { label: "Apple: Merge duplicate photos and videos on iPhone", url: "https://support.apple.com/guide/iphone/find-and-merge-duplicates-iph1978d9c23/ios" },
  { label: "Apple: Manage your iCloud storage", url: "https://support.apple.com/en-us/108922" },
];

export const GIGABYE_GUIDES: Guide[] = [
  // ─── iPhone storage full ───────────────────────────────────────────────────────────────────────
  {
    id: "storage-full",
    lang: "es",
    slug: "iphone-almacenamiento-lleno",
    title: "iPhone con el almacenamiento lleno: cómo liberar espacio",
    description: "Qué ocupa más en tu iPhone y cómo liberar espacio rápido: fotos repetidas, capturas, vídeos grandes, WhatsApp y apps que no usas, sin perder lo importante.",
    h1: "iPhone con el almacenamiento lleno: cómo liberar espacio",
    intro: [
      "«Almacenamiento casi lleno» suele aparecer justo cuando vas a hacer una foto o a actualizar iOS. En casi todos los iPhone, lo que más ocupa son las fotos y los vídeos, y buena parte son cosas que no echarías de menos.",
      "Estos son los pasos, de lo que más espacio libera a lo que menos.",
    ],
    sections: [
      {
        heading: "1. Mira qué ocupa más",
        blocks: [
          { type: "p", text: "Abre Ajustes › General › Almacenamiento del iPhone. Verás una barra por tipos (Fotos, Apps, Mensajes…) y la lista de apps ordenadas por lo que ocupan. Empieza por lo que está arriba del todo." },
        ],
      },
      {
        heading: "2. Limpia la fototeca",
        blocks: [
          { type: "p", text: "Es donde más espacio se recupera. Lo que suele sobrar:" },
          { type: "list", items: [
            "Fotos repetidas o casi iguales: ráfagas y las cinco fotos que haces para quedarte con una.",
            "Capturas de pantalla antiguas: entradas, códigos, conversaciones que ya no necesitas.",
            "Grabaciones de pantalla, que ocupan mucho y casi nunca se vuelven a ver.",
            "Fotos borrosas o movidas.",
            "Vídeos largos que ya tienes guardados en otro sitio.",
          ] },
          { type: "p", text: "Fotos tiene una colección Duplicados que junta las copias exactas (Colecciones › Más ítems › Duplicados). Para lo demás, revisar miles de fotos una a una es lo que hace que casi nadie lo termine." },
          { type: "tip", text: "Gigabye encuentra todo eso en segundos, lo deja seleccionado (se queda con la mejor foto de cada grupo y nunca toca tus favoritas) y lo borra de un toque. Tú solo rescatas lo que quieras conservar." },
        ],
      },
      {
        heading: "3. Vacía los eliminados recientemente",
        blocks: [
          { type: "p", text: "Lo que borras en Fotos se queda 30 días en el álbum de eliminados recientemente, y sigue ocupando espacio hasta entonces. Si necesitas el espacio ya, vacíalo desde Fotos › Colecciones. Después no se puede recuperar." },
        ],
      },
      {
        heading: "4. Revisa WhatsApp y Mensajes",
        blocks: [
          { type: "list", items: [
            "WhatsApp: en Ajustes › Almacenamiento y datos › Administrar almacenamiento verás los chats y archivos que más ocupan. Si guarda todo en tu carrete, desactívalo en Ajustes › Chats › Guardar en Fotos.",
            "Mensajes: en Almacenamiento del iPhone › Mensajes puedes revisar los adjuntos grandes y hacer que los mensajes antiguos se borren solos.",
          ] },
        ],
      },
      {
        heading: "5. Descarga las apps que no usas",
        blocks: [
          { type: "p", text: "En Almacenamiento del iPhone, toca una app y elige «Desinstalar app»: se borra la app pero se guardan sus datos, y si la vuelves a instalar sigue como estaba. También puedes activar que iOS lo haga solo con las apps que no usas." },
        ],
      },
      {
        heading: "6. Optimiza las fotos si usas iCloud",
        blocks: [
          { type: "p", text: "Con Fotos en iCloud activado puedes elegir «Optimizar almacenamiento»: el iPhone guarda versiones más ligeras y descarga el original cuando lo abres. Ojo: necesitas espacio suficiente en iCloud, y si iCloud está lleno, eso es otro problema (lo explicamos en la guía de iCloud lleno)." },
        ],
      },
    ],
    faq: [
      ["¿Por qué mi iPhone dice que está lleno si he borrado fotos?", "Porque las fotos borradas siguen 30 días en eliminados recientemente. Vacía ese álbum y el espacio aparecerá en unos minutos."],
      ["¿Qué es «Datos del sistema» y por qué ocupa tanto?", "Son cachés, registros y archivos temporales de iOS y de las apps. Baja solo con el tiempo; reiniciar el iPhone y borrar cachés de apps grandes (navegador, redes sociales) suele ayudar."],
      ["Si borro fotos del iPhone, ¿se borran de iCloud?", "Si tienes Fotos en iCloud activado, sí: se borran en todos tus dispositivos. Si quieres conservarlas, guárdalas antes en otro sitio."],
    ],
    sources: SOURCES_ES,
    updated: UPDATED,
  },
  {
    id: "storage-full",
    lang: "en",
    slug: "iphone-storage-full",
    title: "iPhone Storage Full? How to Free Up Space Fast",
    description: "What takes the most room on your iPhone and how to free up space fast: near-duplicate photos, screenshots, large videos, WhatsApp and apps you don't use.",
    h1: "iPhone storage full? How to free up space",
    intro: [
      "\"Storage almost full\" tends to show up right when you want to take a photo or update iOS. On almost every iPhone, photos and videos take the most room, and a good share of them are things you wouldn't miss.",
      "Here are the steps, from the ones that free the most space to the least.",
    ],
    sections: [
      {
        heading: "1. See what takes the most room",
        blocks: [
          { type: "p", text: "Open Settings › General › iPhone Storage. You'll see a bar by type (Photos, Apps, Messages…) and your apps sorted by size. Start at the top." },
        ],
      },
      {
        heading: "2. Clean up your photo library",
        blocks: [
          { type: "p", text: "This is where you get the most space back. What's usually safe to go:" },
          { type: "list", items: [
            "Near-duplicates: bursts and the five shots you take to keep one.",
            "Old screenshots: tickets, codes, chats you no longer need.",
            "Screen recordings, which are big and rarely watched again.",
            "Blurry or shaky photos.",
            "Long videos you've already saved somewhere else.",
          ] },
          { type: "p", text: "Photos has a Duplicates collection for exact copies (Collections › More Items › Duplicates). For everything else, going through thousands of photos one by one is why almost nobody finishes." },
          { type: "tip", text: "Gigabye finds all of that in seconds, selects it for you (it keeps the best shot of each group and never touches your favourites) and deletes it in one tap. You only rescue what you want to keep." },
        ],
      },
      {
        heading: "3. Empty Recently Deleted",
        blocks: [
          { type: "p", text: "What you delete in Photos stays in Recently Deleted for 30 days and keeps using space until then. If you need the space now, empty it from Photos › Collections. After that it can't be recovered." },
        ],
      },
      {
        heading: "4. Check WhatsApp and Messages",
        blocks: [
          { type: "list", items: [
            "WhatsApp: Settings › Storage and Data › Manage Storage shows the chats and files that take the most room. If it saves everything to your camera roll, turn off Settings › Chats › Save to Photos.",
            "Messages: in iPhone Storage › Messages you can review large attachments and have old messages deleted automatically.",
          ] },
        ],
      },
      {
        heading: "5. Offload apps you don't use",
        blocks: [
          { type: "p", text: "In iPhone Storage, tap an app and choose Offload App: the app is removed but its data is kept, so it's just as you left it if you reinstall. You can also let iOS do this automatically for unused apps." },
        ],
      },
      {
        heading: "6. Optimise photos if you use iCloud",
        blocks: [
          { type: "p", text: "With iCloud Photos on, you can choose Optimise iPhone Storage: your iPhone keeps lighter versions and downloads the original when you open it. You need enough iCloud space for this, and if iCloud is full, that's a different problem (see the guide on iCloud storage full)." },
        ],
      },
    ],
    faq: [
      ["Why does my iPhone say it's full after I deleted photos?", "Deleted photos stay in Recently Deleted for 30 days. Empty that album and the space shows up within a few minutes."],
      ["What is System Data and why is it so big?", "Caches, logs and temporary files from iOS and your apps. It shrinks over time; restarting your iPhone and clearing the cache of big apps (browser, social media) usually helps."],
      ["If I delete photos from my iPhone, are they deleted from iCloud?", "If iCloud Photos is on, yes: they're deleted on all your devices. If you want to keep them, save them somewhere else first."],
    ],
    sources: SOURCES_EN,
    updated: UPDATED,
  },

  // ─── Duplicate photos ──────────────────────────────────────────────────────────────────────────
  {
    id: "duplicates",
    lang: "es",
    slug: "borrar-fotos-duplicadas-iphone",
    title: "Cómo borrar fotos repetidas y duplicadas en el iPhone",
    description: "Cómo encontrar y borrar fotos duplicadas en el iPhone con la app Fotos, y cómo quitar también las parecidas y las ráfagas que Fotos no detecta.",
    h1: "Cómo borrar fotos repetidas y duplicadas en el iPhone",
    intro: [
      "Hay dos tipos de fotos repetidas: las copias exactas (la misma foto guardada dos veces) y las casi iguales (cinco fotos del mismo momento con un gesto distinto). La app Fotos se encarga bien de las primeras; las segundas son las que más espacio ocupan.",
    ],
    sections: [
      {
        heading: "Copias exactas: la colección Duplicados de Fotos",
        blocks: [
          { type: "steps", items: [
            "Abre la app Fotos.",
            "Toca Colecciones.",
            "Toca «Más ítems» y después Duplicados.",
            "Toca Fusionar en cada grupo y confirma con «Fusionar [número] ítems».",
          ] },
          { type: "p", text: "Fusionar se queda con la versión de mejor calidad y junta la información de todas. Las copias van a eliminados recientemente. Si no tienes duplicados, la colección no aparece." },
        ],
      },
      {
        heading: "Fotos parecidas: lo que Fotos no detecta",
        blocks: [
          { type: "p", text: "Las ráfagas, las fotos de grupo repetidas hasta que todos salen con los ojos abiertos o los diez intentos del mismo paisaje no son duplicados exactos, así que Fotos no las junta. Puedes hacerlo a mano:" },
          { type: "list", items: [
            "Ráfagas: abre la ráfaga, toca Seleccionar, marca la mejor y elige quedarte solo con la favorita.",
            "Fotos del mismo momento: abre la vista por días, selecciona con un dedo arrastrando y deja solo la mejor.",
          ] },
          { type: "p", text: "Funciona, pero con miles de fotos se hace eterno, y es justo donde está la mayor parte del espacio." },
          { type: "tip", text: "Gigabye agrupa las fotos parecidas, elige la mejor de cada grupo con el análisis de imagen del propio iPhone y deja el resto seleccionado. Si quieres quedarte otra, la tocas. Nada sale de tu iPhone." },
        ],
      },
      {
        heading: "Antes de borrar",
        blocks: [
          { type: "list", items: [
            "Si usas Fotos en iCloud, lo que borres se borra en todos tus dispositivos.",
            "Todo pasa 30 días por eliminados recientemente. Vacíalo si necesitas el espacio ya.",
            "Marca como favoritas las fotos que nunca quieras perder antes de limpiar.",
          ] },
        ],
      },
    ],
    faq: [
      ["¿Dónde están las fotos duplicadas en el iPhone?", "En la app Fotos, en Colecciones › Más ítems › Duplicados. Solo aparece si hay copias."],
      ["¿Fusionar duplicados pierde calidad?", "No. Fotos se queda con la versión de mejor calidad y combina los datos (fecha, ubicación, álbumes) de todas las copias."],
      ["¿Por qué Fotos no detecta mis fotos repetidas?", "Porque solo junta copias exactas o casi exactas. Las fotos parecidas de un mismo momento no cuentan como duplicados."],
    ],
    sources: SOURCES_ES,
    updated: UPDATED,
  },
  {
    id: "duplicates",
    lang: "en",
    slug: "delete-duplicate-photos-iphone",
    title: "How to Delete Duplicate Photos on iPhone",
    description: "How to find and delete duplicate photos on iPhone with the Photos app, and how to also remove the similar shots and bursts Photos doesn't catch.",
    h1: "How to delete duplicate photos on iPhone",
    intro: [
      "There are two kinds of repeated photos: exact copies (the same photo saved twice) and near-duplicates (five shots of the same moment with a slightly different face). The Photos app handles the first kind well; the second kind takes up far more space.",
    ],
    sections: [
      {
        heading: "Exact copies: the Duplicates collection in Photos",
        blocks: [
          { type: "steps", items: [
            "Open the Photos app.",
            "Tap Collections.",
            "Tap More Items, then Duplicates.",
            "Tap Merge on each set and confirm with Merge [number] Items.",
          ] },
          { type: "p", text: "Merging keeps the highest-quality version and combines the details of all of them. The copies go to Recently Deleted. If you have no duplicates, the collection doesn't appear." },
        ],
      },
      {
        heading: "Similar shots: what Photos doesn't catch",
        blocks: [
          { type: "p", text: "Bursts, group photos repeated until everyone has their eyes open, or ten attempts at the same view aren't exact duplicates, so Photos doesn't group them. You can do it by hand:" },
          { type: "list", items: [
            "Bursts: open the burst, tap Select, mark the best one and keep only your favourite.",
            "Shots of the same moment: open the Days view, drag a finger to select and keep only the best one.",
          ] },
          { type: "p", text: "It works, but with thousands of photos it takes forever, and that's exactly where most of the space is." },
          { type: "tip", text: "Gigabye groups similar shots, picks the best of each group with the iPhone's own image analysis and selects the rest. If you'd rather keep another one, just tap it. Nothing leaves your iPhone." },
        ],
      },
      {
        heading: "Before you delete",
        blocks: [
          { type: "list", items: [
            "If you use iCloud Photos, what you delete is deleted on all your devices.",
            "Everything stays in Recently Deleted for 30 days. Empty it if you need the space now.",
            "Mark the photos you never want to lose as favourites before you clean up.",
          ] },
        ],
      },
    ],
    faq: [
      ["Where are duplicate photos on iPhone?", "In the Photos app, under Collections › More Items › Duplicates. It only appears if there are copies."],
      ["Does merging duplicates lose quality?", "No. Photos keeps the highest-quality version and combines the details (date, location, albums) of all the copies."],
      ["Why doesn't Photos find my repeated photos?", "It only groups exact or nearly exact copies. Similar shots of the same moment don't count as duplicates."],
    ],
    sources: SOURCES_EN,
    updated: UPDATED,
  },

  // ─── iCloud full ───────────────────────────────────────────────────────────────────────────────
  {
    id: "icloud-full",
    lang: "es",
    slug: "icloud-lleno",
    title: "iCloud lleno: qué hacer sin pagar más (o pagando menos)",
    description: "Qué pasa cuando iCloud está lleno, qué ocupa los 5 GB gratis y cómo liberar espacio en Fotos, copias de seguridad y WhatsApp antes de ampliar el plan.",
    h1: "iCloud lleno: qué hacer",
    intro: [
      "iCloud trae 5 GB gratis, y se llenan rápido. Cuando no queda espacio, el iPhone deja de hacer copias de seguridad, las fotos nuevas dejan de subirse y puede que no te lleguen los correos de iCloud. Antes de pagar un plan mayor, merece la pena ver qué lo está llenando.",
    ],
    sections: [
      {
        heading: "Mira qué ocupa iCloud",
        blocks: [
          { type: "p", text: "Ve a Ajustes › [tu nombre] › iCloud. Verás cuánto usan Fotos, las copias de seguridad, iCloud Drive, Mensajes y el correo. Casi siempre, Fotos y las copias de seguridad se llevan la mayor parte." },
        ],
      },
      {
        heading: "Fotos: la parte más grande",
        blocks: [
          { type: "p", text: "Con Fotos en iCloud, cada foto y vídeo de tu fototeca ocupa espacio en iCloud. Borrar lo que sobra (fotos repetidas, capturas, grabaciones de pantalla, vídeos largos) libera espacio en el iPhone y en iCloud a la vez." },
          { type: "tip", text: "Gigabye te dice cuánto espacio puedes liberar por categorías y lo borra en un solo paso. Como borra en Fotos, con Fotos en iCloud también libera iCloud cuando se vacían los eliminados recientemente." },
          { type: "p", text: "Lo borrado sigue contando 30 días en eliminados recientemente. Si necesitas el espacio ya, vacía ese álbum." },
        ],
      },
      {
        heading: "Copias de seguridad",
        blocks: [
          { type: "list", items: [
            "En Ajustes › [tu nombre] › iCloud › Copia de seguridad, borra las copias de dispositivos que ya no tienes.",
            "Dentro de la copia del iPhone puedes excluir apps que no necesitas respaldar.",
            "Si usas Fotos en iCloud, las fotos no se duplican en la copia de seguridad.",
          ] },
        ],
      },
      {
        heading: "WhatsApp, Mensajes y iCloud Drive",
        blocks: [
          { type: "list", items: [
            "La copia de WhatsApp en iCloud puede ocupar varios GB. En WhatsApp › Ajustes › Chats › Copia de seguridad puedes excluir los vídeos.",
            "Mensajes en iCloud guarda fotos y vídeos de tus conversaciones: borra los adjuntos grandes.",
            "En iCloud Drive, ordena por tamaño y borra lo que ya tengas en otro sitio.",
          ] },
        ],
      },
      {
        heading: "Si aun así no te basta",
        blocks: [
          { type: "p", text: "Tras limpiar, quizá baste con el plan más pequeño de iCloud+ en lugar de uno grande. Y si quieres guardar fotos fuera de iCloud, puedes copiarlas a un ordenador o a un disco antes de borrarlas del iPhone." },
        ],
      },
    ],
    faq: [
      ["¿Qué pasa si no pago iCloud y está lleno?", "No pierdes lo que ya está guardado, pero el iPhone deja de hacer copias de seguridad, las fotos nuevas no se suben y puede que no recibas correo de iCloud."],
      ["Si borro una foto de iCloud, ¿se borra del iPhone?", "Con Fotos en iCloud activado, sí: la fototeca es la misma en todos tus dispositivos."],
      ["¿Cuánto ocupa iCloud gratis?", "Apple da 5 GB gratis por cuenta, compartidos entre fotos, copias de seguridad, correo, iCloud Drive y el resto."],
    ],
    sources: SOURCES_ES,
    updated: UPDATED,
  },
  {
    id: "icloud-full",
    lang: "en",
    slug: "icloud-storage-full",
    title: "iCloud Storage Full: What to Do Before You Pay for More",
    description: "What happens when iCloud is full, what fills the free 5 GB and how to free up space in Photos, backups and WhatsApp before upgrading your plan.",
    h1: "iCloud storage full: what to do",
    intro: [
      "iCloud comes with 5 GB free, and it fills up fast. When there's no space left, your iPhone stops backing up, new photos stop uploading and you may stop receiving iCloud email. Before paying for a bigger plan, it's worth seeing what's filling it.",
    ],
    sections: [
      {
        heading: "See what's using iCloud",
        blocks: [
          { type: "p", text: "Go to Settings › [your name] › iCloud. You'll see how much Photos, backups, iCloud Drive, Messages and Mail use. Photos and backups almost always take the largest share." },
        ],
      },
      {
        heading: "Photos: the biggest part",
        blocks: [
          { type: "p", text: "With iCloud Photos, every photo and video in your library uses iCloud space. Deleting what you don't need (near-duplicates, screenshots, screen recordings, long videos) frees space on your iPhone and in iCloud at the same time." },
          { type: "tip", text: "Gigabye shows how much space you can free by category and deletes it in one step. Because it deletes in Photos, with iCloud Photos on it frees iCloud space too once Recently Deleted is emptied." },
          { type: "p", text: "Deleted items still count for 30 days in Recently Deleted. If you need the space now, empty that album." },
        ],
      },
      {
        heading: "Backups",
        blocks: [
          { type: "list", items: [
            "In Settings › [your name] › iCloud › iCloud Backup, delete backups of devices you no longer have.",
            "Within your iPhone's backup you can exclude apps you don't need backed up.",
            "If you use iCloud Photos, photos aren't stored twice in the backup.",
          ] },
        ],
      },
      {
        heading: "WhatsApp, Messages and iCloud Drive",
        blocks: [
          { type: "list", items: [
            "WhatsApp's iCloud backup can take several GB. In WhatsApp › Settings › Chats › Chat Backup you can leave videos out.",
            "Messages in iCloud keeps the photos and videos from your chats: delete large attachments.",
            "In iCloud Drive, sort by size and delete what you already have elsewhere.",
          ] },
        ],
      },
      {
        heading: "If that's still not enough",
        blocks: [
          { type: "p", text: "After a clean-up, the smallest iCloud+ plan may be enough instead of a big one. And if you want to keep photos outside iCloud, copy them to a computer or a drive before deleting them from your iPhone." },
        ],
      },
    ],
    faq: [
      ["What happens if iCloud is full and I don't pay?", "You don't lose what's already stored, but your iPhone stops backing up, new photos don't upload and you may not receive iCloud email."],
      ["If I delete a photo from iCloud, is it deleted from my iPhone?", "With iCloud Photos on, yes: it's the same library on all your devices."],
      ["How much free iCloud storage do you get?", "Apple gives 5 GB free per account, shared between photos, backups, mail, iCloud Drive and everything else."],
    ],
    sources: SOURCES_EN,
    updated: UPDATED,
  },

  // ─── No-subscription cleaner ───────────────────────────────────────────────────────────────────
  {
    id: "no-subscription",
    lang: "es",
    slug: "limpiador-de-fotos-sin-suscripcion",
    title: "Limpiador de fotos para iPhone sin suscripción: qué mirar",
    description: "Muchas apps para limpiar fotos cobran cada semana. Cómo ver el precio real antes de instalar, cancelar una suscripción y elegir una app de pago único.",
    h1: "Limpiador de fotos para iPhone sin suscripción: qué mirar antes de instalar",
    intro: [
      "Buscas una app para liberar espacio, la abres y lo primero es una pantalla de «prueba gratis» que, si no lees la letra pequeña, se convierte en un cobro semanal. Es habitual ver precios de 5 a 10 € a la semana: más de 250 € al año por borrar fotos.",
      "No hace falta pagar eso. Esto es lo que conviene mirar.",
    ],
    sections: [
      {
        heading: "1. Mira el precio antes de instalar",
        blocks: [
          { type: "p", text: "En la ficha de la App Store, baja hasta «Compras dentro de la app». Si ves precios como «Semanal», «Weekly» o cantidades pequeñas repetidas, la app vive de suscripciones. Si ves un único precio de compra, es pago único." },
        ],
      },
      {
        heading: "2. Cuidado con la prueba gratis",
        blocks: [
          { type: "p", text: "Muchas pruebas se renuevan solas a los 3 o 7 días. Antes de aceptar, mira cuánto se cobrará después y cada cuánto. Si ya estás suscrito, puedes cancelarlo en Ajustes › [tu nombre] › Suscripciones, y sigues teniendo acceso hasta el final del periodo pagado." },
        ],
      },
      {
        heading: "3. Comprueba qué hace con tus fotos",
        blocks: [
          { type: "p", text: "Una app de limpieza necesita acceso a toda tu fototeca. En la ficha de la App Store, la sección «Privacidad de la app» dice qué datos recoge. Lo ideal es que analice las fotos en el propio iPhone y que no recoja nada." },
        ],
      },
      {
        heading: "4. Que te deje rescatar antes de borrar",
        blocks: [
          { type: "list", items: [
            "Que te enseñe lo que va a borrar y puedas quitar fotos de la selección.",
            "Que nunca preseleccione tus favoritas.",
            "Que en los grupos de fotos parecidas se quede siempre con al menos una.",
            "Que borre a través de Fotos, para que todo pase por eliminados recientemente y puedas recuperarlo 30 días.",
          ] },
        ],
      },
      {
        heading: "Por qué hice Gigabye",
        blocks: [
          { type: "p", text: "Hice Gigabye porque quería exactamente esto: un limpiador que haga el trabajo por ti y se pague una vez. Encuentra fotos parecidas, capturas, grabaciones de pantalla, fotos borrosas y vídeos grandes; deja seleccionado lo que es seguro borrar y tú rescatas lo que quieras." },
          { type: "list", items: [
            "Gratis para escanear, revisar y borrar los primeros 100 elementos.",
            "Pago único de 4,99 € para borrar sin límite, para siempre. Sin suscripción.",
            "Todo se analiza en tu iPhone. Su etiqueta de privacidad es «Datos no recopilados».",
          ] },
        ],
      },
    ],
    faq: [
      ["¿Cómo cancelo la suscripción de una app de limpieza?", "En Ajustes › [tu nombre] › Suscripciones, toca la app y elige Cancelar suscripción. Borrar la app no cancela la suscripción."],
      ["¿Hay limpiadores de fotos gratis?", "La app Fotos fusiona duplicados exactos gratis (Colecciones › Más ítems › Duplicados). Para fotos parecidas, capturas y vídeos, Gigabye te deja borrar los primeros 100 elementos gratis."],
    ],
    sources: SOURCES_ES,
    updated: UPDATED,
  },
  {
    id: "no-subscription",
    lang: "en",
    slug: "photo-cleaner-without-subscription",
    title: "Photo Cleaner for iPhone With No Subscription: What to Check",
    description: "Many photo cleaner apps charge every week. How to see the real price before installing, cancel a subscription and pick a one-time-payment app.",
    h1: "Photo cleaner for iPhone with no subscription: what to check before installing",
    intro: [
      "You look for an app to free up space, open it, and the first thing you see is a \"free trial\" screen that, if you miss the small print, turns into a weekly charge. Prices of $5 to $10 a week are common: more than $250 a year to delete photos.",
      "You don't need to pay that. Here's what to check.",
    ],
    sections: [
      {
        heading: "1. Check the price before installing",
        blocks: [
          { type: "p", text: "On the App Store page, scroll to In-App Purchases. If you see \"Weekly\" or small amounts repeated, the app lives on subscriptions. If you see a single unlock price, it's a one-time payment." },
        ],
      },
      {
        heading: "2. Watch out for the free trial",
        blocks: [
          { type: "p", text: "Many trials renew automatically after 3 or 7 days. Before accepting, check how much you'll be charged afterwards and how often. If you're already subscribed, cancel in Settings › [your name] › Subscriptions; you keep access until the end of the paid period." },
        ],
      },
      {
        heading: "3. Check what it does with your photos",
        blocks: [
          { type: "p", text: "A cleaner needs access to your whole photo library. On the App Store page, the App Privacy section says what data it collects. Ideally it analyses photos on the iPhone itself and collects nothing." },
        ],
      },
      {
        heading: "4. Make sure you can rescue before deleting",
        blocks: [
          { type: "list", items: [
            "It shows you what it will delete and lets you take photos out of the selection.",
            "It never pre-selects your favourites.",
            "In groups of similar shots, it always keeps at least one.",
            "It deletes through Photos, so everything goes to Recently Deleted and can be recovered for 30 days.",
          ] },
        ],
      },
      {
        heading: "Why I made Gigabye",
        blocks: [
          { type: "p", text: "I made Gigabye because I wanted exactly this: a cleaner that does the work for you and is paid for once. It finds similar shots, screenshots, screen recordings, blurry photos and large videos; it selects what's safe to delete and you rescue anything you want." },
          { type: "list", items: [
            "Free to scan, review and delete your first 100 items.",
            "One payment of $4.99 for unlimited deletions, forever. No subscription.",
            "Everything is analysed on your iPhone. Its privacy label is \"Data Not Collected\".",
          ] },
        ],
      },
    ],
    faq: [
      ["How do I cancel a photo cleaner subscription?", "In Settings › [your name] › Subscriptions, tap the app and choose Cancel Subscription. Deleting the app doesn't cancel it."],
      ["Are there free photo cleaners?", "The Photos app merges exact duplicates for free (Collections › More Items › Duplicates). For similar shots, screenshots and videos, Gigabye lets you delete your first 100 items for free."],
    ],
    sources: SOURCES_EN,
    updated: UPDATED,
  },
];
