import type { ChallengeCategory, ParticipationModality } from './validation';

export type Language = 'es' | 'en' | 'de';

export const LANG_STORAGE_KEY = 'ia_labs_lang';

/**
 * Resolve initial UI language giving priority to ?lang=es|en|de URL parameter,
 * then persisted localStorage preference, defaulting to 'es'.
 */
export function resolveInitialLanguage(
  search: string,
  storedLang: string | null | undefined
): Language {
  try {
    const params = new URLSearchParams(search);
    const paramLang = params.get('lang')?.trim().toLowerCase();
    if (paramLang === 'es' || paramLang === 'en' || paramLang === 'de') {
      return paramLang;
    }
  } catch {
    // Ignore malformed query strings
  }

  if (storedLang === 'es' || storedLang === 'en' || storedLang === 'de') {
    return storedLang;
  }

  return 'es';
}

export function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return resolveInitialLanguage(window.location.search, saved);
  } catch {
    return 'es';
  }
}

export interface CategoryQuickExample {
  label: string;
  text: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TranslationDictionary {
  meta: {
    pageTitle: string;
  };
  splash: {
    badgeAlt: string;
    kicker: string;
    title: string;
    status: string;
  };
  nav: {
    homeAria: string;
    primaryNavAria: string;
    mobileNavAria: string;
    overview: string;
    guide: string;
    faq: string;
    registration: string;
    switchToLight: string;
    switchToDark: string;
    lightLabel: string;
    darkLabel: string;
    langGroupAria: string;
    cta: string;
  };
  hero: {
    edition: string;
    title: string;
    descPart1: string;
    descLabs: string;
    descPart2: string;
    descAcademy: string;
    descPart3: string;
    ctaPrimary: string;
    ctaSecondary: string;
    openCall: string;
    labTitle: string;
    highlights: Array<{
      title: string;
      description: string;
    }>;
    domainsPrefix: string;
    domainsAnd: string;
    domainsSuffix: string;
  };
  guide: {
    kicker: string;
    title: string;
    subtitlePart1: string;
    subtitleLabs: string;
    subtitlePart2: string;
    useTemplateBtn: string;
    templateText: string;
    cards: Array<{
      step: string;
      title: string;
      description: string;
      example: string;
    }>;
  };
  faq: {
    kicker: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  form: {
    kicker: string;
    title: string;
    subtitle: string;
    draftRestored: string;
    draftSavedNote: string;
    clearDraftBtn: string;
    offlineBanner: string;
    offlineError: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    fullNameHint: string;
    emailLabel: string;
    emailPlaceholder: string;
    emailHint: string;
    deptLabel: string;
    deptPlaceholder: string;
    deptDetailLabel: string;
    deptDetailOtherLabel: string;
    deptDetailPlaceholder: string;
    deptDetailOtherPlaceholder: string;
    titleLabel: string;
    titlePlaceholder: string;
    titleHint: string;
    categoryLabel: string;
    categories: Record<ChallengeCategory, string>;
    quickExamplesTitle: string;
    quickExamplesFor: (catLabel: string) => string;
    quickExamplesDefaultHint: string;
    insertExampleAction: string;
    categoryExamples: Record<ChallengeCategory, CategoryQuickExample[]>;
    problemLabel: string;
    problemPlaceholder: string;
    charsUnit: string;
    minReached: string;
    minRequired: (min: number) => string;
    modalityLabel: string;
    modalities: Record<ParticipationModality, string>;
    teammatesLabel: string;
    teammatesPlaceholder: string;
    teammatesHint: string;
    commitmentBold1: string;
    commitmentMid: string;
    commitmentBold2: string;
    commitmentEnd: string;
    privacyNote: string;
    submitBtn: string;
    submittingBtn: string;
    cooldownBtn: (seconds: number) => string;
    cooldownError: (seconds: number) => string;
    submitError: string;
  };
  receipt: {
    confirmedKicker: string;
    title: string;
    folioLabel: string;
    submittedOnLabel: string;
    applicantLabel: string;
    emailLabel: string;
    deptLabel: string;
    categoryModalityLabel: string;
    challengeTitleLabel: string;
    teamMembersLabel: string;
    copyBtn: string;
    copiedBtn: string;
    downloadBtn: string;
    downloadFilenamePrefix: string;
    cooldownActive: (seconds: number) => string;
    cooldownReady: string;
    registerAnotherBtn: string;
    dateLocale: string;
  };
  footer: {
    navAria: string;
    overview: string;
    guide: string;
    faq: string;
    registration: string;
    copyright: string;
  };
  errorBoundary: {
    title: string;
    description: string;
    retryBtn: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  es: {
    meta: {
      pageTitle: 'IA Labs · Edición Enero — Procurement Academy',
    },
    splash: {
      badgeAlt: 'Insignia de Procurement Academy IA Labs',
      kicker: 'Procurement Academy',
      title: 'IA Labs · Edición Enero',
      status: 'Preparando entorno de postulación...',
    },
    nav: {
      homeAria: 'Inicio de Procurement Academy IA Labs',
      primaryNavAria: 'Navegación principal',
      mobileNavAria: 'Navegación rápida móvil',
      overview: 'Convocatoria',
      guide: 'Guía',
      faq: 'FAQ',
      registration: 'Postulación',
      switchToLight: 'Cambiar a modo claro',
      switchToDark: 'Cambiar a modo oscuro',
      lightLabel: 'Claro',
      darkLabel: 'Oscuro',
      langGroupAria: 'Seleccionar idioma',
      cta: 'Postular reto',
    },
    hero: {
      edition: 'Edición Enero',
      title: 'Postula un problema real de compras y prototipa su solución con IA.',
      descPart1: 'En las sesiones prácticas de ',
      descLabs: 'IA Labs · Enero',
      descPart2: ' de ',
      descAcademy: 'Procurement Academy',
      descPart3:
        ', trabajaremos sobre retos reales de tu operación diaria para diseñar y validar prototipos funcionales con Inteligencia Artificial.',
      ctaPrimary: 'Postular mi reto',
      ctaSecondary: 'Cómo plantear el problema',
      openCall: 'Convocatoria Abierta',
      labTitle: 'IA Labs · Enero',
      highlights: [
        {
          title: 'Sesiones prácticas en enero',
          description:
            'Acompañamiento guiado para pasar del cuello de botella al prototipo.',
        },
        {
          title: 'Individual o en equipo',
          description:
            'Postula un caso propio o colabora con compañeros de tu gerencia.',
        },
        {
          title: 'Sin requisitos previos de código',
          description:
            'Lo esencial es la claridad del problema de negocio y su impacto.',
        },
      ],
      domainsPrefix: 'Registro habilitado para dominios ',
      domainsAnd: ' y ',
      domainsSuffix: '.',
    },
    guide: {
      kicker: 'Guía de postulación',
      title: '¿Cómo plantear tu problema de fondo?',
      subtitlePart1: 'Los mejores casos de ',
      subtitleLabs: 'IA Labs',
      subtitlePart2:
        ' parten de un dolor operativo bien definido, no de una tecnología específica. Estructura tu propuesta con estos tres elementos:',
      useTemplateBtn: 'Usar estructura en el formulario',
      templateText: `1. Proceso o cuello de botella actual:
Describe paso a paso qué tarea o flujo genera retrasos o trabajo manual hoy.

2. Impacto en tiempo, calidad u operación:
Indica cuántas horas toma, con qué frecuencia ocurre y qué errores o riesgos provoca.

3. Resultado esperado:
Explica qué te gustaría lograr o validar en las sesiones de IA Labs en enero.`,
      cards: [
        {
          step: '01.',
          title: 'Proceso o cuello de botella actual',
          description:
            'Describe qué actividad repetitiva, captura manual o espera de validación frena hoy tu flujo de trabajo.',
          example:
            'Ejemplo: “Cada semana consolidamos manualmente 12 hojas de cálculo con cotizaciones RFQ en distintos formatos antes de comparar ofertas.”',
        },
        {
          step: '02.',
          title: 'Impacto en tiempo, calidad u operación',
          description:
            'Cuantifica o explica qué costo operativo tiene el problema: horas invertidas, retrabajos o demoras en respuesta.',
          example:
            'Ejemplo: “Toma 6 horas semanales por comprador y genera omisiones en vigencias de precios o cláusulas de entrega.”',
        },
        {
          step: '03.',
          title: 'Resultado esperado con IA',
          description:
            'Indica qué entregable o mejora concreta esperas validar durante las sesiones de enero, sin preocuparte por la herramienta técnica.',
          example:
            'Ejemplo: “Un prototipo que lea las cotizaciones y genere automáticamente una tabla comparativa con alertas de desviación.”',
        },
      ],
    },
    faq: {
      kicker: 'Preguntas frecuentes',
      title: 'Dudas rápidas antes de postular',
      subtitle:
        'Todo lo que necesitas saber sobre privacidad, dedicación y formato de participación.',
      items: [
        {
          id: 'privacy',
          question: '¿Cómo se protege la confidencialidad de mi caso y mi correo?',
          answer:
            'Tu correo y la descripción del problema se cifran directamente en tu navegador (RSA-OAEP 2048 bits + AES-256-GCM) antes de enviarse. La base de datos bloquea lecturas públicas y la llave privada permanece offline únicamente con el equipo organizador.',
        },
        {
          id: 'commitment',
          question: '¿Qué dedicación de tiempo requieren las sesiones de enero?',
          answer:
            'Se contemplan sesiones prácticas guiadas durante enero para acotar el reto, diseñar el flujo con IA y validar un prototipo funcional aplicado a tu operación sin necesidad de saber programar.',
        },
        {
          id: 'multiple',
          question: '¿Puedo postular más de un reto o participar en equipo?',
          answer:
            'Sí. Puedes enviar casos distintos (respetando la pausa de seguridad entre envíos) y elegir la modalidad “En equipo” para registrar a compañeros de tu gerencia o célula que colaborarán contigo.',
        },
        {
          id: 'eligibility',
          question: '¿Qué correos están habilitados para registrarse?',
          answer:
            'El registro está limitado a direcciones institucionales o autorizadas terminadas en @vw.com.mx, @proveed-vw.com.mx u @outlook.com.',
        },
      ],
    },
    form: {
      kicker: 'Formulario de inscripción',
      title: 'Postula tu reto para IA Labs · Enero',
      subtitle:
        'Completa los campos con la descripción de tu problema operativo. Todas las postulaciones se cifran en el navegador y se guardan de forma privada.',
      draftRestored: 'Borrador restaurado',
      draftSavedNote: 'Tu progreso se guarda automáticamente en este navegador.',
      clearDraftBtn: 'Limpiar borrador',
      offlineBanner:
        'Sin conexión a internet. Puedes seguir redactando tu borrador y enviarlo en cuanto recuperes la red.',
      offlineError:
        'No detectamos conexión a internet en este momento. Conéctate e intenta enviar tu postulación nuevamente.',
      fullNameLabel: 'Nombre completo',
      fullNamePlaceholder: 'Ej. Laura Hernández Vázquez',
      fullNameHint: 'Mínimo 5 caracteres, solo letras y espacios.',
      emailLabel: 'Correo electrónico autorizado',
      emailPlaceholder: 'nombre.apellido@vw.com.mx',
      emailHint:
        'Acepta únicamente @vw.com.mx, @proveed-vw.com.mx o @outlook.com.',
      deptLabel: 'Gerencia / Área',
      deptPlaceholder: 'Selecciona tu área...',
      deptDetailLabel: 'Subárea o célula (opcional)',
      deptDetailOtherLabel: 'Especifica tu gerencia o área',
      deptDetailPlaceholder: 'Ej. Célula Eléctricos / CapEx Planta',
      deptDetailOtherPlaceholder: 'Nombre de tu gerencia o departamento',
      titleLabel: 'Título del reto',
      titlePlaceholder:
        'Ej. Comparativa automática de cotizaciones RFQ de proveedores',
      titleHint: 'Resumen claro entre 10 y 100 caracteres.',
      categoryLabel: 'Categoría del reto',
      categories: {
        'Automatización de tareas repetitivas':
          'Automatización de tareas repetitivas',
        'Análisis y cruce de datos': 'Análisis y cruce de datos',
        'Gestión documental / reportes': 'Gestión documental / reportes',
        'Asistente de consulta / conocimiento':
          'Asistente de consulta / conocimiento',
        Otro: 'Otro',
      },
      quickExamplesTitle: 'Ejemplos rápidos por categoría',
      quickExamplesFor: (catLabel) => `Ejemplos para: ${catLabel}`,
      quickExamplesDefaultHint:
        'Elige una categoría o haz clic en un ejemplo para insertarlo en tu descripción:',
      insertExampleAction: 'Insertar ejemplo',
      categoryExamples: {
        'Automatización de tareas repetitivas': [
          {
            label: 'Seguimiento semanal de órdenes abiertas',
            text: 'Cada lunes dedicamos 4 horas a revisar órdenes de compra abiertas en distintos archivos para redactar recordatorios manuales a proveedores con entregas próximas. Buscamos automatizar la detección de atrasos y preparar borradores de seguimiento claros.',
          },
          {
            label: 'Validación previa de solicitudes de compra',
            text: 'Recibimos solicitudes de compra con descripciones incompletas o centros de costo erróneos, lo que genera devoluciones continuas y demoras de hasta 3 días. Queremos validar automáticamente los campos clave antes de iniciar el proceso de cotización.',
          },
        ],
        'Análisis y cruce de datos': [
          {
            label: 'Comparativa homogénea de cotizaciones RFQ',
            text: 'Cada semana consolidamos manualmente más de 10 cotizaciones RFQ con formatos y monedas distintas antes de comparar ofertas. Esto toma 6 horas por comprador y provoca errores en vigencias; queremos generar una tabla comparativa con alertas de desviación.',
          },
          {
            label: 'Cruce de incrementos de precios y materia prima',
            text: 'Cuando un proveedor solicita ajuste de precios debemos cruzar su histórico, contratos vigentes e índices de referencia de forma manual. Toma demasiado tiempo verificar si el incremento procede; buscamos un análisis rápido que resalte diferencias clave.',
          },
        ],
        'Gestión documental / reportes': [
          {
            label: 'Extracción de cláusulas clave en contratos',
            text: 'Al revisar propuestas contractuales extensas invertimos horas buscando penalizaciones, términos de pago y fechas de renovación en PDFs largos. Necesitamos resumir automáticamente los puntos críticos y señalar cláusulas fuera de estándar.',
          },
          {
            label: 'Resumen ejecutivo de juntas con proveedores',
            text: 'Después de cada comité o revisión mensual con proveedores tardamos hasta 2 días en consolidar minutas, acuerdos y pendientes en el reporte gerencial. Queremos transformar notas breves en una minuta estructurada con responsables y fechas.',
          },
        ],
        'Asistente de consulta / conocimiento': [
          {
            label: 'Consultas sobre políticas y lineamientos internos',
            text: 'Los compradores nuevos y áreas solicitantes hacen preguntas repetitivas sobre umbrales de autorización, políticas de compras y flujos en SAP, interrumpiendo al equipo senior. Buscamos un asistente que responda con base en los manuales vigentes.',
          },
          {
            label: 'Onboarding rápido de requerimientos por categoría',
            text: 'Para ciertas categorías técnicas es difícil identificar qué anexos y especificaciones exige cada proceso antes de lanzar un concurso. Queremos una guía interactiva que indique requisitos exactos según el tipo de compra.',
          },
        ],
        Otro: [
          {
            label: 'Evaluación cualitativa de riesgos de suministro',
            text: 'Monitorear noticias, incidencias de entrega y capacidad de proveedores estratégicos se hace de forma aislada y reactiva. Nos gustaría consolidar señales tempranas en un tablero claro para anticipar riesgos antes de afectar planta.',
          },
          {
            label: 'Estandarización de comunicación bilingüe con proveedores',
            text: 'Redactar comunicados técnicos o aclaraciones de especificaciones en español e inglés consume tiempo y genera malentendidos en los alcances. Queremos agilizar la redacción consistente manteniendo el contexto técnico de compras.',
          },
        ],
      },
      problemLabel: 'Problema de fondo a resolver',
      problemPlaceholder:
        'Describe el flujo actual, el cuello de botella, su impacto en horas o calidad y qué resultado esperas validar con IA...',
      charsUnit: 'caracteres',
      minReached: 'Longitud mínima alcanzada (80+ caracteres)',
      minRequired: (min) => `Mínimo requerido: ${min} caracteres`,
      modalityLabel: 'Modalidad de participación',
      modalities: {
        Individual: 'Individual',
        'En equipo': 'En equipo',
      },
      teammatesLabel: 'Compañeros de equipo (opcional)',
      teammatesPlaceholder: 'Ej. Ana López, Roberto Díaz',
      teammatesHint:
        'Puedes incluir hasta 300 caracteres con los nombres de tu equipo.',
      commitmentBold1: 'Confirmo mi compromiso de asistencia',
      commitmentMid: ' a las sesiones prácticas de ',
      commitmentBold2: 'IA Labs · Enero',
      commitmentEnd:
        ' de Procurement Academy para desarrollar y validar este reto.',
      privacyNote:
        'Al enviar, tu registro se cifra en el cliente y se guarda directamente en Firestore con validación de dominio y sello de tiempo oficial.',
      submitBtn: 'Enviar postulación',
      submittingBtn: 'Registrando postulación...',
      cooldownBtn: (s) => `Disponible en ${s}s`,
      cooldownError: (s) =>
        `Por protección contra envíos duplicados, espera ${s} segundos antes de registrar otro caso.`,
      submitError:
        'No fue posible completar el registro en este momento. Verifica tu conexión e intenta nuevamente.',
    },
    receipt: {
      confirmedKicker: 'Registro confirmado · IA Labs Enero',
      title: 'Postulación recibida',
      folioLabel: 'Folio de seguimiento',
      submittedOnLabel: 'Fecha de registro',
      applicantLabel: 'Postulante',
      emailLabel: 'Correo autorizado',
      deptLabel: 'Gerencia / Área',
      categoryModalityLabel: 'Categoría y Modalidad',
      challengeTitleLabel: 'Título del reto',
      teamMembersLabel: 'Equipo',
      copyBtn: 'Copiar comprobante',
      copiedBtn: '¡Copiado!',
      downloadBtn: 'Descargar (.txt)',
      downloadFilenamePrefix: 'IA-Labs-Comprobante-',
      cooldownActive: (s) =>
        `Protección anti-duplicados activa (${s}s para nuevo envío)`,
      cooldownReady: 'Listo para registrar un nuevo reto si lo necesitas.',
      registerAnotherBtn: 'Registrar otro caso',
      dateLocale: 'es-MX',
    },
    footer: {
      navAria: 'Enlaces institucionales',
      overview: 'Convocatoria',
      guide: 'Cómo plantearlo',
      faq: 'FAQ',
      registration: 'Postulación',
      copyright: 'Procurement AI Academy · IA Labs Edición Enero',
    },
    errorBoundary: {
      title: 'No fue posible cargar la vista',
      description:
        'Se detectó una interrupción temporal al procesar la aplicación. Puedes intentar recargar la vista actual.',
      retryBtn: 'Reintentar',
    },
  },
  en: {
    meta: {
      pageTitle: 'IA Labs · January Edition — Procurement Academy',
    },
    splash: {
      badgeAlt: 'Procurement Academy IA Labs Badge',
      kicker: 'Procurement Academy',
      title: 'IA Labs · January Edition',
      status: 'Preparing registration portal...',
    },
    nav: {
      homeAria: 'Procurement Academy IA Labs home',
      primaryNavAria: 'Primary navigation',
      mobileNavAria: 'Mobile quick navigation',
      overview: 'Overview',
      guide: 'Guide',
      faq: 'FAQ',
      registration: 'Registration',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      lightLabel: 'Light',
      darkLabel: 'Dark',
      langGroupAria: 'Select language',
      cta: 'Submit challenge',
    },
    hero: {
      edition: 'January Edition',
      title: 'Submit a real procurement problem and prototype its AI solution.',
      descPart1: 'During the hands-on ',
      descLabs: 'IA Labs · January',
      descPart2: ' sessions at ',
      descAcademy: 'Procurement Academy',
      descPart3:
        ', we will work directly on real day-to-day operational bottlenecks to design and validate practical Artificial Intelligence prototypes.',
      ctaPrimary: 'Submit my challenge',
      ctaSecondary: 'How to frame your problem',
      openCall: 'Open Call',
      labTitle: 'IA Labs · January',
      highlights: [
        {
          title: 'Hands-on sessions in January',
          description:
            'Guided coaching to move from an operational bottleneck to a working prototype.',
        },
        {
          title: 'Individual or team format',
          description:
            'Submit a solo initiative or collaborate with colleagues from your department.',
        },
        {
          title: 'No prior coding required',
          description:
            'What matters most is clearly articulating the business pain point and its impact.',
        },
      ],
      domainsPrefix: 'Registration open for ',
      domainsAnd: ', and ',
      domainsSuffix: ' addresses.',
    },
    guide: {
      kicker: 'Submission Guide',
      title: 'How should you frame your underlying problem?',
      subtitlePart1: 'The strongest ',
      subtitleLabs: 'IA Labs',
      subtitlePart2:
        ' cases start with a clearly defined operational pain point rather than a specific tool. Structure your proposal around these three elements:',
      useTemplateBtn: 'Use template in form',
      templateText: `1. Current workflow or bottleneck:
Describe step by step which task or handoff causes delays or manual rework today.

2. Time, quality, or operational impact:
Indicate how many hours it takes, how often it happens, and what errors or risks it creates.

3. Expected outcome:
Explain what you want to achieve or validate during the January IA Labs sessions.`,
      cards: [
        {
          step: '01.',
          title: 'Current workflow or bottleneck',
          description:
            'Describe which repetitive task, manual data entry, or approval delay slows down your daily workflow.',
          example:
            'Example: “Every Monday we manually consolidate 12 RFQ spreadsheets in different supplier layouts before we can compare pricing.”',
        },
        {
          step: '02.',
          title: 'Time, quality, or operational impact',
          description:
            'Quantify or explain the operational cost of the problem: hours spent, rework cycles, or delayed supplier responses.',
          example:
            'Example: “It takes 6 hours per buyer each week and leads to missed price validity dates or delivery terms.”',
        },
        {
          step: '03.',
          title: 'Expected AI outcome',
          description:
            'Define the concrete deliverable or improvement you want to validate during the January sessions, without worrying about the technical stack.',
          example:
            'Example: “A prototype that reads incoming quotes and automatically builds a comparison matrix flagging deviations.”',
        },
      ],
    },
    faq: {
      kicker: 'Frequently Asked Questions',
      title: 'Quick answers before submitting',
      subtitle:
        'Key details on data confidentiality, time commitment, and participation formats.',
      items: [
        {
          id: 'privacy',
          question: 'How are my challenge details and email kept confidential?',
          answer:
            'Your email and problem description are encrypted directly in your browser (2048-bit RSA-OAEP + AES-256-GCM) before submission. Public database reads are blocked, and the private decryption key remains offline with the organizing team.',
        },
        {
          id: 'commitment',
          question: 'What time commitment do the January sessions require?',
          answer:
            'You will join guided hands-on workshops during January to scope the problem, design an AI workflow, and test a practical prototype for your team—no prior coding experience required.',
        },
        {
          id: 'multiple',
          question: 'Can I submit multiple challenges or join as a team?',
          answer:
            'Yes. You can submit separate cases (with a short anti-duplicate cooldown between entries) and choose the “Team” format to list colleagues from your department collaborating on the challenge.',
        },
        {
          id: 'eligibility',
          question: 'Which email domains are eligible to register?',
          answer:
            'Registration accepts authorized corporate or partner email addresses ending in @vw.com.mx, @proveed-vw.com.mx, or @outlook.com.',
        },
      ],
    },
    form: {
      kicker: 'Registration Form',
      title: 'Submit your challenge for IA Labs · January',
      subtitle:
        'Complete the fields below with a clear description of your operational problem. All submissions are encrypted client-side and stored privately.',
      draftRestored: 'Draft restored',
      draftSavedNote: 'Your progress is auto-saved locally in this browser.',
      clearDraftBtn: 'Clear draft',
      offlineBanner:
        'You are currently offline. You can keep drafting locally and submit once your connection is restored.',
      offlineError:
        'No internet connection detected right now. Please reconnect and try submitting your challenge again.',
      fullNameLabel: 'Full name',
      fullNamePlaceholder: 'e.g. Laura Hernandez Vazquez',
      fullNameHint: 'Minimum 5 characters, letters and spaces only.',
      emailLabel: 'Authorized email address',
      emailPlaceholder: 'first.last@vw.com.mx',
      emailHint:
        'Accepts @vw.com.mx, @proveed-vw.com.mx, or @outlook.com only.',
      deptLabel: 'Department / Area',
      deptPlaceholder: 'Select your department...',
      deptDetailLabel: 'Sub-area or team cell (optional)',
      deptDetailOtherLabel: 'Specify your department or area',
      deptDetailPlaceholder: 'e.g. Powertrain / Plant CapEx',
      deptDetailOtherPlaceholder: 'Name of your department or unit',
      titleLabel: 'Challenge title',
      titlePlaceholder: 'e.g. Automated comparison of supplier RFQ quotes',
      titleHint: 'Clear summary between 10 and 100 characters.',
      categoryLabel: 'Challenge category',
      categories: {
        'Automatización de tareas repetitivas': 'Repetitive task automation',
        'Análisis y cruce de datos': 'Data analysis & cross-referencing',
        'Gestión documental / reportes': 'Document management & reporting',
        'Asistente de consulta / conocimiento': 'Knowledge & query assistant',
        Otro: 'Other',
      },
      quickExamplesTitle: 'Quick examples by category',
      quickExamplesFor: (catLabel) => `Examples for: ${catLabel}`,
      quickExamplesDefaultHint:
        'Select a category or click an example below to insert it into your description:',
      insertExampleAction: 'Use example',
      categoryExamples: {
        'Automatización de tareas repetitivas': [
          {
            label: 'Weekly follow-up on open purchase orders',
            text: 'Every Monday we spend 4 hours checking open purchase orders across spreadsheets to draft manual supplier follow-ups for upcoming deliveries. We want to automatically flag overdue items and prepare clear reminder drafts.',
          },
          {
            label: 'Pre-validation of incoming purchase requisitions',
            text: 'We frequently receive purchase requisitions with missing specifications or invalid cost centers, causing back-and-forth delays of up to 3 days. We want an automated pre-check to validate required details before sourcing starts.',
          },
        ],
        'Análisis y cruce de datos': [
          {
            label: 'Standardized supplier RFQ quote comparison',
            text: 'Every week we manually consolidate over 10 supplier RFQ spreadsheets with different layouts and currencies before comparing bids. It takes 6 hours per buyer and causes pricing errors; we need an automated comparison table highlighting deviations.',
          },
          {
            label: 'Cross-checking raw material price claims',
            text: 'Whenever suppliers request price adjustments, we manually reconcile historical quotes, active contracts, and commodity indices. Verifying whether an increase is valid takes too long; we want a quick comparison highlighting key variances.',
          },
        ],
        'Gestión documental / reportes': [
          {
            label: 'Extracting key clauses from supplier agreements',
            text: 'Reviewing lengthy contract drafts takes hours of scanning PDFs for penalty terms, payment conditions, and renewal windows. We want to summarize critical clauses automatically and flag deviations from standard templates.',
          },
          {
            label: 'Executive recaps from supplier review meetings',
            text: 'After monthly supplier performance reviews, consolidating meeting notes, commitments, and follow-up dates into an executive report takes up to 2 days. We want to turn raw notes into a clean action-oriented summary.',
          },
        ],
        'Asistente de consulta / conocimiento': [
          {
            label: 'Q&A on procurement policies and approval thresholds',
            text: 'New buyers and internal stakeholders repeatedly ask about approval limits, sourcing guidelines, and SAP workflows, interrupting senior staff. We want a quick assistant grounded in our official manuals and SOPs.',
          },
          {
            label: 'Guided sourcing checklist by purchasing category',
            text: 'For specialized technical categories it is hard to remember which compliance attachments and specs are needed before launching an RFP. We want an interactive guide listing exact requirements based on the purchase type.',
          },
        ],
        Otro: [
          {
            label: 'Early supply-risk signal monitoring',
            text: 'Tracking supplier delivery incidents, capacity constraints, and news happens in silos and reactively. We want to bring early warning signals into a clear summary so teams can mitigate plant disruptions sooner.',
          },
          {
            label: 'Bilingual technical supplier communication',
            text: 'Drafting clear technical clarifications and scope changes in both Spanish and English takes considerable time and risks misunderstandings. We want faster, consistent drafting tailored to procurement terminology.',
          },
        ],
      },
      problemLabel: 'Underlying problem to solve',
      problemPlaceholder:
        'Describe the current workflow, the bottleneck, its impact on hours or quality, and the outcome you hope to validate with AI...',
      charsUnit: 'characters',
      minReached: 'Minimum length reached (80+ characters)',
      minRequired: (min) => `Minimum required: ${min} characters`,
      modalityLabel: 'Participation format',
      modalities: {
        Individual: 'Individual',
        'En equipo': 'Team',
      },
      teammatesLabel: 'Team members (optional)',
      teammatesPlaceholder: 'e.g. Ana Lopez, Roberto Diaz',
      teammatesHint:
        'Include up to 300 characters with your teammates’ names.',
      commitmentBold1: 'I confirm my commitment to attend',
      commitmentMid: ' the hands-on ',
      commitmentBold2: 'IA Labs · January',
      commitmentEnd:
        ' sessions at Procurement Academy to develop and validate this challenge.',
      privacyNote:
        'Upon submission, your proposal is encrypted client-side and stored in Firestore with domain validation and an official server timestamp.',
      submitBtn: 'Submit challenge',
      submittingBtn: 'Submitting challenge...',
      cooldownBtn: (s) => `Available in ${s}s`,
      cooldownError: (s) =>
        `To prevent duplicate submissions, please wait ${s} seconds before submitting another challenge.`,
      submitError:
        'We could not complete your registration right now. Please check your connection and try again.',
    },
    receipt: {
      confirmedKicker: 'Registration confirmed · IA Labs January',
      title: 'Submission received',
      folioLabel: 'Reference folio',
      submittedOnLabel: 'Submitted on',
      applicantLabel: 'Applicant',
      emailLabel: 'Authorized email',
      deptLabel: 'Department / Area',
      categoryModalityLabel: 'Category & Format',
      challengeTitleLabel: 'Challenge title',
      teamMembersLabel: 'Team members',
      copyBtn: 'Copy receipt',
      copiedBtn: 'Copied!',
      downloadBtn: 'Download (.txt)',
      downloadFilenamePrefix: 'IA-Labs-Receipt-',
      cooldownActive: (s) =>
        `Duplicate protection active (${s}s until next submission)`,
      cooldownReady: 'Ready to submit another challenge if needed.',
      registerAnotherBtn: 'Submit another challenge',
      dateLocale: 'en-US',
    },
    footer: {
      navAria: 'Institutional links',
      overview: 'Overview',
      guide: 'Problem Guide',
      faq: 'FAQ',
      registration: 'Registration',
      copyright: 'Procurement AI Academy · IA Labs January Edition',
    },
    errorBoundary: {
      title: 'Unable to load view',
      description:
        'A temporary interruption occurred while rendering the application. You can try reloading the current view.',
      retryBtn: 'Try again',
    },
  },
  de: {
    meta: {
      pageTitle: 'IA Labs · Ausgabe Januar — Procurement Academy',
    },
    splash: {
      badgeAlt: 'Abzeichen der Procurement Academy IA Labs',
      kicker: 'Procurement Academy',
      title: 'IA Labs · Ausgabe Januar',
      status: 'Anmeldeportal wird vorbereitet...',
    },
    nav: {
      homeAria: 'Startseite von Procurement Academy IA Labs',
      primaryNavAria: 'Hauptnavigation',
      mobileNavAria: 'Mobile Schnellnavigation',
      overview: 'Überblick',
      guide: 'Leitfaden',
      faq: 'FAQ',
      registration: 'Anmeldung',
      switchToLight: 'Zum hellen Modus wechseln',
      switchToDark: 'Zum dunklen Modus wechseln',
      lightLabel: 'Hell',
      darkLabel: 'Dunkel',
      langGroupAria: 'Sprache auswählen',
      cta: 'Idee einreichen',
    },
    hero: {
      edition: 'Ausgabe Januar',
      title:
        'Reichen Sie ein reales Einkaufsproblem ein und entwickeln Sie dessen KI-Prototyp.',
      descPart1: 'In den praxisorientierten Sessions von ',
      descLabs: 'IA Labs · Januar',
      descPart2: ' der ',
      descAcademy: 'Procurement Academy',
      descPart3:
        ' arbeiten wir direkt an konkreten operativen Engpässen aus Ihrem Arbeitsalltag, um funktionale Prototypen mit Künstlicher Intelligenz zu entwerfen und zu validieren.',
      ctaPrimary: 'Challenge einreichen',
      ctaSecondary: 'So formulieren Sie das Problem',
      openCall: 'Offene Ausschreibung',
      labTitle: 'IA Labs · Januar',
      highlights: [
        {
          title: 'Praxissessions im Januar',
          description:
            'Begleitetes Coaching vom operativen Engpass bis zum funktionsfähigen Prototyp.',
        },
        {
          title: 'Einzeln oder im Team',
          description:
            'Reichen Sie eine eigene Initiative ein oder arbeiten Sie mit Kolleginnen und Kollegen Ihres Bereichs zusammen.',
        },
        {
          title: 'Keine Programmierkenntnisse nötig',
          description:
            'Entscheidend ist eine klare Beschreibung des Geschäftsproblems und seiner Wirkung.',
        },
      ],
      domainsPrefix: 'Registrierung freigeschaltet für Adressen mit ',
      domainsAnd: ' und ',
      domainsSuffix: '.',
    },
    guide: {
      kicker: 'Leitfaden zur Einreichung',
      title: 'Wie beschreiben Sie das zugrunde liegende Problem?',
      subtitlePart1: 'Die stärksten ',
      subtitleLabs: 'IA Labs',
      subtitlePart2:
        '-Fälle beginnen mit einem klar definierten operativen Engpass – nicht mit einem bestimmten Tool. Strukturieren Sie Ihren Vorschlag anhand dieser drei Punkte:',
      useTemplateBtn: 'Vorlage im Formular nutzen',
      templateText: `1. Aktueller Prozess oder Engpass:
Beschreiben Sie Schritt für Schritt, welche Aufgabe oder Übergabe heute Verzögerungen oder manuelle Nacharbeit verursacht.

2. Auswirkung auf Zeit, Qualität oder Betrieb:
Geben Sie an, wie viele Stunden anfallen, wie häufig das Problem auftritt und welche Fehler oder Risiken entstehen.

3. Erwartetes Ergebnis:
Erklären Sie, was Sie in den Januar-Sessions der IA Labs konkret erreichen oder validieren möchten.`,
      cards: [
        {
          step: '01.',
          title: 'Aktueller Prozess oder Engpass',
          description:
            'Beschreiben Sie, welche wiederkehrende Tätigkeit, manuelle Datenerfassung oder Freigabeverzögerung Ihren Arbeitsalltag bremst.',
          example:
            'Beispiel: „Jeden Montag führen wir manuell 12 RFQ-Tabellen mit unterschiedlichen Lieferantenformaten zusammen, bevor wir Preise vergleichen können.“',
        },
        {
          step: '02.',
          title: 'Auswirkung auf Zeit, Qualität oder Betrieb',
          description:
            'Quantifizieren oder erläutern Sie den operativen Aufwand: investierte Stunden, Korrekturschleifen oder verspätete Lieferantenantworten.',
          example:
            'Beispiel: „Dies kostet pro Einkäufer 6 Stunden pro Woche und führt zu übersehenen Preisbindungsfristen oder Lieferbedingungen.“',
        },
        {
          step: '03.',
          title: 'Erwartetes Ergebnis mit KI',
          description:
            'Definieren Sie das konkrete Ergebnis oder die Verbesserung, die Sie im Januar validieren möchten – ohne sich um die Technik zu kümmern.',
          example:
            'Beispiel: „Ein Prototyp, der eingehende Angebote ausliest und automatisch eine Vergleichsmatrix mit Abweichungshinweisen erstellt.“',
        },
      ],
    },
    faq: {
      kicker: 'Häufig gestellte Fragen',
      title: 'Kurze Antworten vor der Einreichung',
      subtitle:
        'Wichtige Hinweise zu Vertraulichkeit, Zeitaufwand und Teilnahmeformaten.',
      items: [
        {
          id: 'privacy',
          question:
            'Wie bleiben meine Falldetails und meine E-Mail-Adresse vertraulich?',
          answer:
            'Ihre E-Mail-Adresse und Problembeschreibung werden direkt in Ihrem Browser verschlüsselt (2048-Bit RSA-OAEP + AES-256-GCM), bevor sie übermittelt werden. Öffentliche Datenbank-Lesezugriffe sind gesperrt und der private Entschlüsselungsschlüssel verbleibt offline beim Organisationsteam.',
        },
        {
          id: 'commitment',
          question: 'Welchen Zeitaufwand erfordern die Sessions im Januar?',
          answer:
            'Im Januar finden begleitete Praxis-Workshops statt, um die Challenge einzugrenzen, einen KI-gestützten Ablauf zu entwerfen und einen praxistauglichen Prototyp für Ihren Bereich zu testen – Programmierkenntnisse sind nicht erforderlich.',
        },
        {
          id: 'multiple',
          question:
            'Kann ich mehrere Challenges einreichen oder als Team teilnehmen?',
          answer:
            'Ja. Sie können separate Fälle einreichen (mit einer kurzen Sicherheits-Wartezeit zwischen zwei Sendungen) und die Option „Im Team“ wählen, um Kolleginnen und Kollegen aus Ihrer Abteilung anzugeben.',
        },
        {
          id: 'eligibility',
          question: 'Welche E-Mail-Domains sind für die Anmeldung zugelassen?',
          answer:
            'Die Anmeldung akzeptiert ausschließlich autorisierte geschäftliche oder Partner-Adressen mit den Endungen @vw.com.mx, @proveed-vw.com.mx oder @outlook.com.',
        },
      ],
    },
    form: {
      kicker: 'Anmeldeformular',
      title: 'Reichen Sie Ihre Challenge für IA Labs · Januar ein',
      subtitle:
        'Beschreiben Sie in den folgenden Feldern Ihr operatives Problem möglichst klar. Alle Einreichungen werden clientseitig verschlüsselt und privat gespeichert.',
      draftRestored: 'Entwurf wiederhergestellt',
      draftSavedNote:
        'Ihr Fortschritt wird automatisch lokal in diesem Browser gespeichert.',
      clearDraftBtn: 'Entwurf löschen',
      offlineBanner:
        'Sie sind derzeit offline. Sie können Ihren Entwurf lokal weiter bearbeiten und absenden, sobald die Verbindung wiederhergestellt ist.',
      offlineError:
        'Derzeit besteht keine Internetverbindung. Bitte verbinden Sie sich erneut und senden Sie Ihre Challenge noch einmal ab.',
      fullNameLabel: 'Vollständiger Name',
      fullNamePlaceholder: 'z. B. Laura Hernández Vázquez',
      fullNameHint: 'Mindestens 5 Zeichen, nur Buchstaben und Leerzeichen.',
      emailLabel: 'Autorisierte E-Mail-Adresse',
      emailPlaceholder: 'vorname.nachname@vw.com.mx',
      emailHint:
        'Akzeptiert nur @vw.com.mx, @proveed-vw.com.mx oder @outlook.com.',
      deptLabel: 'Abteilung / Bereich',
      deptPlaceholder: 'Bereich auswählen...',
      deptDetailLabel: 'Unterbereich oder Teamzelle (optional)',
      deptDetailOtherLabel: 'Abteilung oder Bereich angeben',
      deptDetailPlaceholder: 'z. B. Powertrain / Werk CapEx',
      deptDetailOtherPlaceholder: 'Name Ihrer Abteilung oder Einheit',
      titleLabel: 'Titel der Challenge',
      titlePlaceholder:
        'z. B. Automatischer Vergleich von Lieferanten-RFQ-Angeboten',
      titleHint: 'Klare Zusammenfassung zwischen 10 und 100 Zeichen.',
      categoryLabel: 'Kategorie der Challenge',
      categories: {
        'Automatización de tareas repetitivas':
          'Automatisierung wiederkehrender Aufgaben',
        'Análisis y cruce de datos': 'Datenanalyse & Datenabgleich',
        'Gestión documental / reportes': 'Dokumentenmanagement & Reporting',
        'Asistente de consulta / conocimiento':
          'Wissens- & Auskunftsassistent',
        Otro: 'Sonstiges',
      },
      quickExamplesTitle: 'Schnellbeispiele nach Kategorie',
      quickExamplesFor: (catLabel) => `Beispiele für: ${catLabel}`,
      quickExamplesDefaultHint:
        'Wählen Sie eine Kategorie oder klicken Sie auf ein Beispiel, um es in Ihre Beschreibung einzufügen:',
      insertExampleAction: 'Beispiel übernehmen',
      categoryExamples: {
        'Automatización de tareas repetitivas': [
          {
            label: 'Wöchentliche Nachverfolgung offener Bestellungen',
            text: 'Jeden Montag verbringen wir 4 Stunden damit, offene Bestellungen in mehreren Tabellen zu prüfen und manuelle Lieferanten-Erinnerungen für anstehende Lieferungen zu verfassen. Wir möchten Verspätungen automatisch erkennen und klare Nachfassentwürfe vorbereiten.',
          },
          {
            label: 'Vorprüfung eingehender Bestellanforderungen',
            text: 'Wir erhalten häufig Bestellanforderungen mit fehlenden Spezifikationen oder ungültigen Kostenstellen, was Rückfragen und Verzögerungen von bis zu 3 Tagen verursacht. Wir möchten eine automatische Vorprüfung der Pflichtangaben vor dem Ausschreibungsstart.',
          },
        ],
        'Análisis y cruce de datos': [
          {
            label: 'Standardisierter Vergleich von RFQ-Angeboten',
            text: 'Jede Woche führen wir manuell über 10 RFQ-Tabellen von Lieferanten mit unterschiedlichen Layouts und Währungen zusammen, bevor wir Angebote vergleichen können. Das dauert 6 Stunden pro Einkäufer und verursacht Preisfehler; wir benötigen eine automatische Vergleichstabelle mit Abweichungswarnungen.',
          },
          {
            label: 'Abgleich von Rohstoffpreiserhöhungen',
            text: 'Wenn Lieferanten Preisanpassungen fordern, gleichen wir historische Angebote, laufende Verträge und Rohstoffindizes manuell ab. Die Prüfung dauert zu lange; wir wünschen uns eine schnelle Auswertung, die zentrale Abweichungen sofort hervorhebt.',
          },
        ],
        'Gestión documental / reportes': [
          {
            label: 'Extraktion wichtiger Klauseln aus Lieferantenverträgen',
            text: 'Die Prüfung umfangreicher Vertragsentwürfe kostet Stunden beim Durchsuchen langer PDFs nach Vertragsstrafen, Zahlungszielen und Verlängerungsfristen. Wir möchten kritische Klauseln automatisch zusammenfassen und Abweichungen vom Standard markieren.',
          },
          {
            label: 'Management-Zusammenfassung von Lieferantengesprächen',
            text: 'Nach monatlichen Lieferanten-Reviews dauert das Konsolidieren von Gesprächsnotizen, Vereinbarungen und Terminen für den Management-Bericht bis zu 2 Tage. Wir möchten kurze Notizen automatisch in strukturierte Protokolle mit Verantwortlichen umwandeln.',
          },
        ],
        'Asistente de consulta / conocimiento': [
          {
            label: 'Fragen zu Einkaufsrichtlinien & Freigabegrenzen',
            text: 'Neue Einkäufer und Fachabteilungen stellen wiederholt Fragen zu Genehmigungsgrenzen, Beschaffungsrichtlinien und SAP-Abläufen und unterbrechen damit erfahrene Kollegen. Wir möchten einen Assistenten auf Basis unserer gültigen Handbücher und SOPs.',
          },
          {
            label: 'Geführte Checkliste nach Einkaufskategorie',
            text: 'Bei spezialisierten technischen Kategorien ist schwer im Blick zu behalten, welche Compliance-Anlagen und Spezifikationen vor einer Ausschreibung nötig sind. Wir möchten einen interaktiven Leitfaden, der je Einkaufsart exakt die Anforderungen auflistet.',
          },
        ],
        Otro: [
          {
            label: 'Früherkennung qualitativer Lieferkettenrisiken',
            text: 'Das Verfolgen von Liefervorfällen, Kapazitätsengpässen und Nachrichten erfolgt bislang isoliert und reaktiv. Wir möchten Frühwarnsignale gebündelt zusammenfassen, damit Teams Werksstörungen rechtzeitig abwenden können.',
          },
          {
            label: 'Mehrsprachige technische Lieferantenkommunikation',
            text: 'Das Verfassen präziser technischer Rückfragen und Leistungsänderungen auf Spanisch, Englisch und Deutsch kostet viel Zeit und birgt Missverständnisse. Wir möchten eine schnellere, konsistente Formulierung im passenden Einkaufskontext.',
          },
        ],
      },
      problemLabel: 'Zu lösendes Kernproblem',
      problemPlaceholder:
        'Beschreiben Sie den aktuellen Ablauf, den Engpass, den Aufwand in Stunden oder Qualität und welches Ergebnis Sie mit KI validieren möchten...',
      charsUnit: 'Zeichen',
      minReached: 'Mindestlänge erreicht (80+ Zeichen)',
      minRequired: (min) => `Mindestens erforderlich: ${min} Zeichen`,
      modalityLabel: 'Teilnahmeformat',
      modalities: {
        Individual: 'Einzeln',
        'En equipo': 'Im Team',
      },
      teammatesLabel: 'Teammitglieder (optional)',
      teammatesPlaceholder: 'z. B. Ana López, Roberto Díaz',
      teammatesHint:
        'Geben Sie bis zu 300 Zeichen mit den Namen Ihres Teams an.',
      commitmentBold1: 'Ich bestätige meine verbindliche Teilnahme',
      commitmentMid: ' an den Praxissessions der ',
      commitmentBold2: 'IA Labs · Januar',
      commitmentEnd:
        ' der Procurement Academy, um diese Challenge auszuarbeiten und zu validieren.',
      privacyNote:
        'Beim Absenden wird Ihr Beitrag direkt im Browser verschlüsselt und mit Domain-Prüfung sowie offiziellem Zeitstempel in Firestore gespeichert.',
      submitBtn: 'Challenge absenden',
      submittingBtn: 'Wird übermittelt...',
      cooldownBtn: (s) => `Verfügbar in ${s}s`,
      cooldownError: (s) =>
        `Zum Schutz vor Mehrfacheinreichungen warten Sie bitte ${s} Sekunden, bevor Sie einen weiteren Fall senden.`,
      submitError:
        'Ihre Anmeldung konnte derzeit nicht abgeschlossen werden. Bitte prüfen Sie Ihre Verbindung und versuchen Sie es erneut.',
    },
    receipt: {
      confirmedKicker: 'Anmeldung bestätigt · IA Labs Januar',
      title: 'Einreichung erhalten',
      folioLabel: 'Referenznummer',
      submittedOnLabel: 'Eingereicht am',
      applicantLabel: 'Einreichende Person',
      emailLabel: 'Autorisierte E-Mail',
      deptLabel: 'Abteilung / Bereich',
      categoryModalityLabel: 'Kategorie & Format',
      challengeTitleLabel: 'Titel der Challenge',
      teamMembersLabel: 'Teammitglieder',
      copyBtn: 'Beleg kopieren',
      copiedBtn: 'Kopiert!',
      downloadBtn: 'Herunterladen (.txt)',
      downloadFilenamePrefix: 'IA-Labs-Beleg-',
      cooldownActive: (s) =>
        `Duplikatschutz aktiv (${s}s bis zur nächsten Einreichung)`,
      cooldownReady:
        'Bereit für eine weitere Einreichung, falls erforderlich.',
      registerAnotherBtn: 'Weitere Challenge einreichen',
      dateLocale: 'de-DE',
    },
    footer: {
      navAria: 'Institutionelle Links',
      overview: 'Überblick',
      guide: 'Leitfaden',
      faq: 'FAQ',
      registration: 'Anmeldung',
      copyright: 'Procurement AI Academy · IA Labs Ausgabe Januar',
    },
    errorBoundary: {
      title: 'Ansicht konnte nicht geladen werden',
      description:
        'Bei der Darstellung der Anwendung ist ein vorübergehender Fehler aufgetreten. Sie können versuchen, die Ansicht neu zu laden.',
      retryBtn: 'Erneut versuchen',
    },
  },
};
