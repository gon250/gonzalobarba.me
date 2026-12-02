import { Guide } from "../types";

// Health claims follow the milestones the app shows (Exvaper's MilestoneCalculator, sources WHO and NHS).
// Most of the timeline comes from research on quitting smoking: say so, and never promise results.

const UPDATED = "2026-12-02";

const SOURCES_ES = [
  { label: "OMS: beneficios para la salud de dejar el tabaco (en inglés)", url: "https://www.who.int/news-room/questions-and-answers/item/tobacco-health-benefits-of-smoking-cessation" },
  { label: "OMS: cigarrillos electrónicos, preguntas y respuestas (en inglés)", url: "https://www.who.int/news-room/questions-and-answers/item/tobacco-e-cigarettes" },
  { label: "NHS: dejar de fumar (en inglés)", url: "https://www.nhs.uk/live-well/quit-smoking/" },
];

const SOURCES_EN = [
  { label: "WHO: Health benefits of smoking cessation", url: "https://www.who.int/news-room/questions-and-answers/item/tobacco-health-benefits-of-smoking-cessation" },
  { label: "WHO: Tobacco: E-cigarettes", url: "https://www.who.int/news-room/questions-and-answers/item/tobacco-e-cigarettes" },
  { label: "NHS: Quit smoking", url: "https://www.nhs.uk/live-well/quit-smoking/" },
  { label: "NHS Better Health: Vaping to quit smoking", url: "https://www.nhs.uk/better-health/quit-smoking/vaping-to-quit-smoking/" },
];

export const EXVAPER_GUIDES: Guide[] = [
  // ─── How to quit vaping ────────────────────────────────────────────────────────────────────────
  {
    id: "how-to-quit",
    lang: "es",
    slug: "como-dejar-de-vapear",
    title: "Cómo dejar de vapear: plan en 7 pasos que funciona",
    description: "Un plan sencillo para dejar el vaper: elige el día, prepárate para los antojos, cambia tus rutinas y aguanta los primeros 3 días, que son los más duros.",
    h1: "Cómo dejar de vapear: un plan en 7 pasos",
    intro: [
      "Dejar el vaper cuesta porque juntas dos cosas: la dependencia de la nicotina y un gesto que haces decenas de veces al día sin pensar. La buena noticia es que las dos se pueden trabajar, y que lo peor dura poco: los primeros días.",
      "Este es el plan que seguiría yo, ordenado de lo que haces antes de dejarlo a lo que haces cuando ya estás en ello.",
    ],
    sections: [
      {
        heading: "1. Elige un día concreto (y pronto)",
        blocks: [
          { type: "p", text: "Pon fecha en los próximos 7 a 14 días: suficiente para prepararte y no tanto como para perder las ganas. Evita semanas con exámenes, viajes o mucho estrés. Muchas personas eligen un lunes o el primer día de vacaciones." },
          { type: "p", text: "Si vapeas mucho y la idea de cortar de golpe te frena, también puedes reducir antes de ese día. Lo explicamos en la guía sobre dejarlo poco a poco o de golpe." },
        ],
      },
      {
        heading: "2. Apunta por qué lo dejas",
        blocks: [
          { type: "p", text: "Escribe tus tres razones en una frase cada una: dinero, salud, no depender de nada, dar ejemplo… En el momento del antojo no vas a recordar por qué empezaste esto, así que tenlas a mano en el móvil." },
        ],
      },
      {
        heading: "3. Descubre cuándo vapeas",
        blocks: [
          { type: "p", text: "Durante un par de días, fíjate en qué momentos coges el vaper. Suelen repetirse: al despertar, con el café, al salir de clase o del trabajo, con alcohol, cuando te aburres o te agobias." },
          { type: "p", text: "Para cada momento, decide qué harás en su lugar: dar un paseo de 5 minutos, beber agua fría, mascar chicle sin azúcar, cambiar de sitio o escribir a alguien." },
        ],
      },
      {
        heading: "4. Quita el vaper de tu vida el día D",
        blocks: [
          { type: "list", items: [
            "Tira el vaper, los cartuchos y los líquidos. Guardar uno «por si acaso» es la forma más rápida de recaer.",
            "Avisa a la gente con la que sueles vapear y pídeles que no te ofrezcan.",
            "Si compras siempre en el mismo sitio, cambia de ruta la primera semana.",
          ] },
        ],
      },
      {
        heading: "5. Ten un plan para cada antojo",
        blocks: [
          { type: "p", text: "Un antojo fuerte suele durar unos minutos y luego baja, aunque no hagas nada. El truco es no decidir en caliente: date 2 minutos antes de hacer nada." },
          { type: "steps", items: [
            "Respira despacio: inspira 4 segundos, aguanta un poco y suelta en 6. Repite durante 2 minutos.",
            "Cambia de actividad o de sitio, aunque sea levantarte de la silla.",
            "Bebe agua o come algo crujiente.",
            "Lee tus razones.",
          ] },
          { type: "tip", text: "Exvaper tiene un botón SOS que hace justo esto: 2 minutos de respiración guiada y, si hace falta, tus motivos en pantalla, para pasar el antojo sin vapear." },
        ],
      },
      {
        heading: "6. Aguanta los primeros 3 días",
        blocks: [
          { type: "p", text: "La nicotina sale casi del todo del cuerpo en unos 3 días, y es cuando los antojos y el mal humor suelen tocar techo. Si llegas al cuarto día, lo más difícil ya ha pasado. Planifica esos días con calma: duerme bien, haz ejercicio suave y evita el alcohol." },
        ],
      },
      {
        heading: "7. Si recaes, no empieces de cero",
        blocks: [
          { type: "p", text: "Unas caladas no borran lo que llevas. Lo importante es no convertir un desliz en volver a vapear. Piensa qué lo provocó, ajusta el plan para ese momento y sigue. La mayoría de la gente que lo deja lo consigue tras varios intentos." },
        ],
      },
      {
        heading: "Pide ayuda si la necesitas",
        blocks: [
          { type: "p", text: "Si vapeas mucha nicotina o ya lo has intentado varias veces, habla con tu médico o farmacéutico. Hay tratamientos para dejar la nicotina, como parches o chicles, y en tu centro de salud pueden ayudarte a elegir." },
        ],
      },
    ],
    faq: [
      ["¿Cuánto se tarda en dejar de vapear?", "Los síntomas más fuertes suelen durar entre 3 días y 2 semanas, y la mayoría desaparecen en un mes. Los antojos pueden volver de vez en cuando durante meses, pero cada vez son más cortos y más fáciles de llevar."],
      ["¿Es mejor dejarlo de golpe o poco a poco?", "Las dos cosas pueden funcionar. Dejarlo de golpe con una fecha clara suele dar mejores resultados, pero si te bloquea, reducir durante una o dos semanas antes del día D es mejor que no empezar."],
      ["¿Engorda dejar de vapear?", "La nicotina quita algo de apetito, así que es normal comer un poco más al principio. Ten a mano fruta, frutos secos o chicle sin azúcar y muévete un poco más."],
    ],
    sources: SOURCES_ES,
    updated: UPDATED,
  },
  {
    id: "how-to-quit",
    lang: "en",
    slug: "how-to-quit-vaping",
    title: "How to Quit Vaping: a 7-Step Plan That Works",
    description: "A simple plan to quit your vape: pick a day, prepare for cravings, change your routines and get through the first 3 days, which are the hardest.",
    h1: "How to quit vaping: a 7-step plan",
    intro: [
      "Quitting a vape is hard because it's two things at once: a nicotine dependence and a habit you repeat dozens of times a day without thinking. The good news is that you can work on both, and the worst part is short: the first few days.",
      "This is the plan I would follow, from what you do before quitting to what you do once you're in it.",
    ],
    sections: [
      {
        heading: "1. Pick a quit day (and make it soon)",
        blocks: [
          { type: "p", text: "Choose a date in the next 7 to 14 days: enough time to prepare, not so much that you lose your motivation. Avoid weeks with exams, travel or a lot of stress. Many people pick a Monday or the first day of a holiday." },
          { type: "p", text: "If you vape a lot and quitting all at once holds you back, you can also cut down before that day. The guide on quitting cold turkey or gradually explains how." },
        ],
      },
      {
        heading: "2. Write down why you're quitting",
        blocks: [
          { type: "p", text: "Write your three reasons, one sentence each: money, health, not depending on anything, setting an example… In the middle of a craving you won't remember why you started, so keep them on your phone." },
        ],
      },
      {
        heading: "3. Notice when you vape",
        blocks: [
          { type: "p", text: "For a couple of days, notice when you reach for your vape. The moments repeat: waking up, with coffee, after class or work, with a drink, when you're bored or stressed." },
          { type: "p", text: "For each moment, decide what you'll do instead: a 5-minute walk, a glass of cold water, sugar-free gum, moving somewhere else or texting someone." },
        ],
      },
      {
        heading: "4. Remove the vape on quit day",
        blocks: [
          { type: "list", items: [
            "Throw away the vape, pods and e-liquids. Keeping one \"just in case\" is the fastest way to relapse.",
            "Tell the people you usually vape with and ask them not to offer you one.",
            "If you always buy from the same shop, change your route for the first week.",
          ] },
        ],
      },
      {
        heading: "5. Have a plan for every craving",
        blocks: [
          { type: "p", text: "A strong craving usually lasts a few minutes and then fades, even if you do nothing. The trick is not to decide in the heat of it: give yourself 2 minutes before you do anything." },
          { type: "steps", items: [
            "Breathe slowly: in for 4 seconds, hold briefly, out for 6. Repeat for 2 minutes.",
            "Change what you're doing or where you are, even just standing up.",
            "Drink water or eat something crunchy.",
            "Read your reasons.",
          ] },
          { type: "tip", text: "Exvaper has an SOS button that does exactly this: 2 minutes of guided breathing and, if you need them, your reasons on screen, so the craving passes without a puff." },
        ],
      },
      {
        heading: "6. Get through the first 3 days",
        blocks: [
          { type: "p", text: "Nicotine leaves your body almost completely in about 3 days, which is when cravings and irritability usually peak. If you reach day four, the hardest part is behind you. Plan those days calmly: sleep well, do some light exercise and avoid alcohol." },
        ],
      },
      {
        heading: "7. If you slip, don't start from zero",
        blocks: [
          { type: "p", text: "A few puffs don't erase your progress. What matters is not turning a slip into vaping again. Work out what triggered it, adjust your plan for that moment and keep going. Most people who quit succeed after several attempts." },
        ],
      },
      {
        heading: "Get help if you need it",
        blocks: [
          { type: "p", text: "If you vape high-strength nicotine or have tried several times, talk to your doctor or pharmacist. There are treatments for quitting nicotine, such as patches or gum, and they can help you choose. In the UK, your local stop smoking service also supports people who want to stop vaping." },
        ],
      },
    ],
    faq: [
      ["How long does it take to quit vaping?", "The strongest symptoms usually last from 3 days to 2 weeks, and most are gone within a month. Cravings can come back now and then for months, but they get shorter and easier each time."],
      ["Is it better to quit cold turkey or gradually?", "Both can work. Quitting all at once on a set date tends to work better, but if that stops you, cutting down for a week or two before quit day beats not starting."],
      ["Will I gain weight if I quit vaping?", "Nicotine curbs appetite a little, so eating a bit more at first is normal. Keep fruit, nuts or sugar-free gum nearby and move a bit more."],
    ],
    sources: SOURCES_EN,
    updated: UPDATED,
  },

  // ─── What happens when you quit ────────────────────────────────────────────────────────────────
  {
    id: "timeline",
    lang: "es",
    slug: "que-pasa-al-dejar-de-vapear",
    title: "Qué pasa en tu cuerpo al dejar de vapear, día a día",
    description: "De los 20 minutos al primer año: qué cambia en tu cuerpo cuando dejas el vaper, cuándo bajan los antojos y qué dicen la OMS y el NHS.",
    h1: "Qué pasa en tu cuerpo al dejar de vapear, día a día",
    intro: [
      "En cuanto dejas de vapear, tu cuerpo empieza a recuperarse. Aquí tienes lo que suele pasar en cada etapa, de los primeros minutos al primer año.",
      "Una aclaración honesta: casi todo lo que se sabe viene de estudios sobre dejar el tabaco. La nicotina se comporta igual venga de un cigarro o de un vaper, pero los efectos del vapeo en los pulmones a largo plazo todavía se conocen peor. Cada cuerpo va a su ritmo.",
    ],
    sections: [
      {
        heading: "A los 20 minutos",
        blocks: [{ type: "p", text: "El ritmo cardíaco y la tensión, que la nicotina sube, pueden empezar a estabilizarse." }],
      },
      {
        heading: "A las 24 horas",
        blocks: [{ type: "p", text: "Los niveles de nicotina en la sangre ya bajan rápido. Es normal notar los primeros antojos, nervios o dificultad para concentrarte: es la señal de que tu cuerpo se está ajustando." }],
      },
      {
        heading: "A los 3 días",
        blocks: [{ type: "p", text: "Casi toda la nicotina ha salido del cuerpo. Por eso los antojos, la irritabilidad y el mal dormir suelen tocar techo alrededor de ahora. A partir de aquí, empiezan a bajar." }],
      },
      {
        heading: "A las 2 semanas",
        blocks: [{ type: "p", text: "Los antojos suelen aparecer menos y pasar más rápido. Muchas personas notan que tienen más energía y menos altibajos durante el día." }],
      },
      {
        heading: "Al mes",
        blocks: [{ type: "p", text: "La mayoría de los síntomas de abstinencia han desaparecido. Mucha gente nota que duerme mejor, tiene mejor humor y se concentra más que cuando vapeaba." }],
      },
      {
        heading: "A los 3 meses",
        blocks: [{ type: "p", text: "La tos y los pitidos pueden disminuir, y puede que respires con más facilidad al hacer ejercicio." }],
      },
      {
        heading: "Al año",
        blocks: [{ type: "p", text: "Un año entero sin nicotina. Los antojos son raros y el hábito ya no manda. Si fumabas antes de vapear, el riesgo de enfermedad del corazón sigue bajando con cada año sin tabaco." }],
      },
      {
        heading: "Y además, el dinero",
        blocks: [
          { type: "p", text: "Si gastabas 15 € a la semana en vaper, al mes son unos 65 € y al año unos 780 €. Ver esa cifra crecer cada día motiva más de lo que parece." },
          { type: "tip", text: "Exvaper te enseña estos logros de salud según los alcanzas, junto con tu racha y el dinero que llevas ahorrado." },
        ],
      },
    ],
    faq: [
      ["¿Cuánto tarda la nicotina en salir del cuerpo?", "La mayor parte sale en unos 3 días. Por eso el tercer día suele ser el más duro y, a partir de ahí, los antojos van a menos."],
      ["¿Se recuperan los pulmones al dejar de vapear?", "Muchas personas notan menos tos y que respiran mejor a las pocas semanas o meses. Como el vapeo es relativamente nuevo, todavía no hay datos de largo plazo tan sólidos como con el tabaco."],
      ["¿Es normal sentirse peor los primeros días?", "Sí. Nervios, mal humor, hambre o dormir mal son síntomas de abstinencia y son temporales. Suelen ser más fuertes entre el segundo y el tercer día."],
    ],
    sources: SOURCES_ES,
    updated: UPDATED,
  },
  {
    id: "timeline",
    lang: "en",
    slug: "what-happens-when-you-quit-vaping",
    title: "What Happens When You Quit Vaping: a Day-by-Day Timeline",
    description: "From 20 minutes to one year: what changes in your body when you quit vaping, when cravings ease, and what the WHO and the NHS say.",
    h1: "What happens when you quit vaping: a day-by-day timeline",
    intro: [
      "As soon as you stop vaping, your body starts to recover. Here's what usually happens at each stage, from the first minutes to the first year.",
      "An honest note: most of what we know comes from research on quitting smoking. Nicotine works the same whether it comes from a cigarette or a vape, but the long-term effects of vaping on the lungs are less well understood. Everyone goes at their own pace.",
    ],
    sections: [
      { heading: "After 20 minutes", blocks: [{ type: "p", text: "Your heart rate and blood pressure, which nicotine raises, may begin to settle." }] },
      { heading: "After 24 hours", blocks: [{ type: "p", text: "Nicotine levels in your blood are already falling fast. The first cravings, restlessness or trouble focusing are normal: they are a sign your body is adjusting." }] },
      { heading: "After 3 days", blocks: [{ type: "p", text: "Most nicotine has left your body. That's why cravings, irritability and poor sleep often peak around now. From here, they start to ease." }] },
      { heading: "After 2 weeks", blocks: [{ type: "p", text: "Cravings usually come less often and pass more quickly. Many people notice more energy and fewer ups and downs during the day." }] },
      { heading: "After 1 month", blocks: [{ type: "p", text: "Most withdrawal symptoms are gone. Many people notice better sleep, mood and focus than when they were vaping." }] },
      { heading: "After 3 months", blocks: [{ type: "p", text: "Coughing and wheezing may ease, and breathing during exercise may feel easier." }] },
      { heading: "After 1 year", blocks: [{ type: "p", text: "A full year without nicotine. Cravings are rare and the habit has lost its grip. If you smoked before you vaped, your risk of heart disease keeps falling with every year without tobacco." }] },
      {
        heading: "And then there's the money",
        blocks: [
          { type: "p", text: "If you spent $15 a week on vaping, that's about $65 a month and $780 a year. Watching that number grow every day is more motivating than it sounds." },
          { type: "tip", text: "Exvaper shows you these health milestones as you reach them, alongside your streak and the money you've saved." },
        ],
      },
    ],
    faq: [
      ["How long does nicotine take to leave your body?", "Most of it is gone in about 3 days. That's why day three is often the hardest, and cravings ease after that."],
      ["Do your lungs heal after you quit vaping?", "Many people cough less and breathe more easily within weeks or months. Because vaping is relatively new, there isn't long-term evidence as solid as there is for smoking yet."],
      ["Is it normal to feel worse in the first days?", "Yes. Restlessness, irritability, hunger or poor sleep are withdrawal symptoms, and they're temporary. They're usually strongest on days two and three."],
    ],
    sources: SOURCES_EN,
    updated: UPDATED,
  },

  // ─── Withdrawal ────────────────────────────────────────────────────────────────────────────────
  {
    id: "withdrawal",
    lang: "es",
    slug: "sintomas-abstinencia-vapeo",
    title: "Síntomas de abstinencia del vapeo: cuáles son y cuánto duran",
    description: "Ansiedad, mal humor, hambre o insomnio al dejar el vaper: por qué pasan, cuánto duran los síntomas de abstinencia de la nicotina y cómo llevarlos.",
    h1: "Síntomas de abstinencia del vapeo: cuáles son y cuánto duran",
    intro: [
      "Cuando dejas de vapear, tu cerebro echa de menos la nicotina y lo nota todo el cuerpo. Los síntomas de abstinencia son molestos, pero son temporales y son una buena señal: estás dejando de depender.",
    ],
    sections: [
      {
        heading: "Los síntomas más habituales",
        blocks: [
          { type: "list", items: [
            "Antojos fuertes de vapear.",
            "Irritabilidad, mal humor o sentirte más sensible.",
            "Ansiedad o inquietud.",
            "Dificultad para concentrarte.",
            "Más hambre de lo normal.",
            "Dormir peor o despertarte por la noche.",
            "Algo de tos o la garganta irritada los primeros días.",
          ] },
          { type: "p", text: "No tienes por qué notarlos todos. Cuanta más nicotina vapeabas, más probable es que los notes." },
        ],
      },
      {
        heading: "Cuánto dura la abstinencia",
        blocks: [
          { type: "list", items: [
            "Días 1 a 3: los síntomas aparecen y suelen tocar techo hacia el tercer día, cuando la nicotina sale casi del todo del cuerpo.",
            "Semanas 1 y 2: bajan poco a poco. Los antojos son menos frecuentes y más cortos.",
            "Semanas 3 y 4: la mayoría de los síntomas ya han desaparecido.",
            "Meses después: pueden volver antojos sueltos en situaciones concretas (una fiesta, un mal día). Son breves y cada vez más fáciles.",
          ] },
        ],
      },
      {
        heading: "Cómo llevar cada síntoma",
        blocks: [
          { type: "list", items: [
            "Antojos: espera 2 minutos y respira despacio; casi siempre bajan solos en unos minutos.",
            "Mal humor y ansiedad: muévete. Un paseo corto o subir escaleras ayuda más de lo que parece.",
            "Concentración: divide el trabajo en bloques cortos y haz pausas sin pantalla.",
            "Hambre: ten a mano fruta, frutos secos o chicle sin azúcar, y bebe mucha agua.",
            "Sueño: reduce el café por la tarde, ya que sin nicotina el cuerpo lo nota más.",
          ] },
          { type: "tip", text: "Cuando apriete un antojo, el SOS de Exvaper te guía 2 minutos de respiración. Si el antojo sigue fuerte, te propone otra ronda o te recuerda por qué lo haces." },
        ],
      },
      {
        heading: "Cuándo pedir ayuda",
        blocks: [
          { type: "p", text: "Si los síntomas no te dejan hacer vida normal, si te sientes muy decaído o si ya lo has intentado varias veces, habla con tu médico o farmacéutico. Los tratamientos para dejar la nicotina reducen mucho la abstinencia." },
        ],
      },
    ],
    faq: [
      ["¿Cuál es el peor día al dejar de vapear?", "Para la mayoría, el segundo o el tercero. Es cuando la nicotina casi ha salido del cuerpo y los síntomas son más fuertes."],
      ["¿Cuánto dura un antojo de vapear?", "Un antojo fuerte suele durar unos minutos. Si no le haces caso, baja solo."],
      ["¿Es normal tener tos al dejar de vapear?", "Algo de tos o garganta irritada los primeros días es habitual y suele pasar sola. Si dura semanas o te cuesta respirar, consulta con tu médico."],
    ],
    sources: SOURCES_ES,
    updated: UPDATED,
  },
  {
    id: "withdrawal",
    lang: "en",
    slug: "vaping-withdrawal-symptoms",
    title: "Vaping Withdrawal Symptoms: What They Are and How Long They Last",
    description: "Anxiety, irritability, hunger or poor sleep after quitting your vape: why it happens, how long nicotine withdrawal lasts and how to cope.",
    h1: "Vaping withdrawal symptoms: what they are and how long they last",
    intro: [
      "When you stop vaping, your brain misses nicotine and your whole body feels it. Withdrawal symptoms are unpleasant, but they're temporary and they're a good sign: you're breaking the dependence.",
    ],
    sections: [
      {
        heading: "The most common symptoms",
        blocks: [
          { type: "list", items: [
            "Strong cravings to vape.",
            "Irritability, low mood or feeling more sensitive.",
            "Anxiety or restlessness.",
            "Trouble concentrating.",
            "Feeling hungrier than usual.",
            "Poor sleep or waking up at night.",
            "A cough or sore throat in the first days.",
          ] },
          { type: "p", text: "You won't necessarily get all of them. The more nicotine you vaped, the more likely you are to notice them." },
        ],
      },
      {
        heading: "How long withdrawal lasts",
        blocks: [
          { type: "list", items: [
            "Days 1 to 3: symptoms start and usually peak around day three, when nicotine has almost left your body.",
            "Weeks 1 and 2: they ease gradually. Cravings come less often and pass faster.",
            "Weeks 3 and 4: most symptoms are gone.",
            "Months later: the odd craving can come back in specific situations (a party, a bad day). They're short and get easier each time.",
          ] },
        ],
      },
      {
        heading: "How to cope with each symptom",
        blocks: [
          { type: "list", items: [
            "Cravings: wait 2 minutes and breathe slowly; they almost always fade on their own within minutes.",
            "Irritability and anxiety: move. A short walk or a few flights of stairs helps more than you'd think.",
            "Focus: work in short blocks and take screen-free breaks.",
            "Hunger: keep fruit, nuts or sugar-free gum nearby, and drink plenty of water.",
            "Sleep: cut down on coffee in the afternoon; without nicotine, your body feels caffeine more.",
          ] },
          { type: "tip", text: "When a craving hits, Exvaper's SOS guides you through 2 minutes of breathing. If the craving is still strong, it offers another round or reminds you why you're doing this." },
        ],
      },
      {
        heading: "When to get help",
        blocks: [
          { type: "p", text: "If symptoms get in the way of daily life, if you feel very low, or if you've tried several times, talk to your doctor or pharmacist. Stop-smoking treatments greatly reduce withdrawal." },
        ],
      },
    ],
    faq: [
      ["What is the worst day after quitting vaping?", "For most people, day two or three. That's when nicotine has almost left your body and symptoms are strongest."],
      ["How long does a vape craving last?", "A strong craving usually lasts a few minutes. If you don't give in, it fades on its own."],
      ["Is it normal to cough after quitting vaping?", "A cough or sore throat in the first days is common and usually goes away on its own. If it lasts for weeks or you're short of breath, see your doctor."],
    ],
    sources: SOURCES_EN,
    updated: UPDATED,
  },

  // ─── Cold turkey or gradually ──────────────────────────────────────────────────────────────────
  {
    id: "cold-turkey-or-gradually",
    lang: "es",
    slug: "dejar-de-vapear-poco-a-poco",
    title: "Dejar de vapear poco a poco o de golpe: cuál elegir",
    description: "Ventajas de dejar el vaper de golpe y de reducir poco a poco, cómo bajar la nicotina sin estancarte y cómo saber qué método te va mejor.",
    h1: "Dejar de vapear poco a poco o de golpe: cuál elegir",
    intro: [
      "No hay un único camino. Lo que funciona es el método que de verdad vas a seguir. Aquí tienes cómo es cada uno, para quién encaja y cómo hacerlo bien.",
    ],
    sections: [
      {
        heading: "Dejarlo de golpe",
        blocks: [
          { type: "p", text: "Eliges un día y a partir de ahí, cero. Es lo más directo: la abstinencia pasa antes y no hay que negociar cada día cuántas caladas tocan." },
          { type: "list", items: [
            "Encaja si estás muy motivado, si vapeas poca nicotina o si te conoces y sabes que «solo un poco» acaba siendo mucho.",
            "La clave es prepararte: fecha, razones apuntadas, un plan para los antojos y nada de vaper en casa.",
          ] },
        ],
      },
      {
        heading: "Reducir poco a poco",
        blocks: [
          { type: "p", text: "Bajas durante unas semanas hasta llegar a cero. Es más llevadero al principio, pero tiene un riesgo: quedarte a medias para siempre." },
          { type: "steps", items: [
            "Cuenta durante 2 o 3 días cuántas veces vapeas al día de media.",
            "Ponte un límite diario un poco por debajo (por ejemplo, un 20 % menos) y bájalo cada semana.",
            "Si tu vaper lo permite, baja también la concentración de nicotina por pasos.",
            "Pon fecha final desde el principio: reducir sin fecha suele acabar en estancarse.",
          ] },
          { type: "tip", text: "Exvaper tiene un modo para reducir: te marca un límite diario que baja un poco cada semana hasta tu fecha y, antes de una calada, te propone esperar un momento." },
        ],
      },
      {
        heading: "Cómo elegir",
        blocks: [
          { type: "list", items: [
            "Si al pensar en dejarlo de golpe te entran ganas de no empezar, reduce primero.",
            "Si ya lo intentaste reduciendo y te estancaste, prueba de golpe con fecha.",
            "Si vapeas mucha nicotina, reducir unas semanas o pedir un tratamiento a tu médico puede hacer la abstinencia más llevadera.",
          ] },
          { type: "p", text: "Y si un método no funciona, no has fracasado: cambia de método. Lo que cuenta es seguir intentándolo." },
        ],
      },
    ],
    faq: [
      ["¿Funciona bajar la nicotina del vaper poco a poco?", "Puede ayudar a que la abstinencia sea más suave, siempre que tengas una fecha final. Ojo con compensar vapeando más veces cuando bajas la concentración."],
      ["¿Cuánto tiempo debería durar la reducción?", "Entre 2 y 4 semanas suele ser suficiente. Más tiempo aumenta el riesgo de quedarte a medias."],
    ],
    sources: SOURCES_ES,
    updated: UPDATED,
  },
  {
    id: "cold-turkey-or-gradually",
    lang: "en",
    slug: "quit-vaping-cold-turkey-or-gradually",
    title: "Quit Vaping Cold Turkey or Gradually? How to Choose",
    description: "The pros of quitting your vape all at once and of cutting down, how to lower nicotine without getting stuck, and how to tell which method suits you.",
    h1: "Quit vaping cold turkey or gradually? How to choose",
    intro: [
      "There's no single right way. What works is the method you'll actually stick to. Here's what each one looks like, who it suits and how to do it well.",
    ],
    sections: [
      {
        heading: "Cold turkey",
        blocks: [
          { type: "p", text: "You pick a day and from then on, zero. It's the most direct way: withdrawal is over sooner and there's no daily negotiation about how many puffs you're allowed." },
          { type: "list", items: [
            "It suits you if you're very motivated, vape low-strength nicotine, or know that \"just a little\" turns into a lot.",
            "The key is preparation: a date, your reasons written down, a plan for cravings and no vape at home.",
          ] },
        ],
      },
      {
        heading: "Cutting down gradually",
        blocks: [
          { type: "p", text: "You reduce over a few weeks until you reach zero. It's easier at first, but there's a risk: getting stuck halfway forever." },
          { type: "steps", items: [
            "For 2 or 3 days, count how many times a day you vape on average.",
            "Set a daily limit a little below that (say 20% less) and lower it every week.",
            "If your vape allows it, step down the nicotine strength as well.",
            "Set an end date from the start: cutting down without a date usually ends in a plateau.",
          ] },
          { type: "tip", text: "Exvaper has a cut-down mode: it sets a daily limit that drops a little each week until your quit date and, before a puff, invites you to wait a moment." },
        ],
      },
      {
        heading: "How to choose",
        blocks: [
          { type: "list", items: [
            "If the thought of quitting all at once makes you not want to start, cut down first.",
            "If you tried cutting down before and got stuck, try cold turkey with a date.",
            "If you vape high-strength nicotine, cutting down for a few weeks or asking your doctor about treatment can make withdrawal easier.",
          ] },
          { type: "p", text: "And if one method doesn't work, you haven't failed: switch methods. What counts is to keep trying." },
        ],
      },
    ],
    faq: [
      ["Does lowering vape nicotine strength gradually work?", "It can make withdrawal gentler, as long as you have an end date. Watch out for making up for it by vaping more often when you lower the strength."],
      ["How long should cutting down take?", "Two to four weeks is usually enough. Longer raises the risk of getting stuck halfway."],
    ],
    sources: SOURCES_EN,
    updated: UPDATED,
  },
];
