// ============================================
// INVENTARIO TECNOLÓGICO
// Azahel Solís
// ============================================

export const territories = [
  // ------------------------------------------
  // 01. LENGUAJES DE PROGRAMACIÓN
  // ------------------------------------------
  {
    id: 'programming',
    name: 'Lenguajes de programación',
    subtitle: 'Los lenguajes con los que doy vida a mis ideas.',
    accent: '#A78BFA',
    techs: [
      { id: 'java', name: 'Java', icon: 'openjdk', note: 'Desarrollo de aplicaciones de escritorio y lógica de negocio.', projects: ['dtechpos'] },
      { id: 'python', name: 'Python', icon: 'python', note: 'Desarrollo de aplicaciones, automatización, procesamiento de datos e interfaces.', projects: ['iovia', 'meteo-station', 'pointillism-lily'] },
      { id: 'javascript', name: 'JavaScript', icon: 'javascript', note: 'Desarrollo web y aplicaciones móviles.', projects: ['machtia', 'portfolio'] },
      { id: 'typescript', name: 'TypeScript', icon: 'typescript', note: 'Desarrollo tipado de aplicaciones y servicios web.', projects: ['antojodehoy'] },
      { id: 'dart', name: 'Dart', icon: 'dart', note: 'Lenguaje utilizado en el desarrollo multiplataforma con Flutter.', projects: ['tasky'] },
      { id: 'sql', name: 'SQL', icon: null, note: 'Consultas, relaciones, modelado y manipulación de datos.', projects: ['dtechpos', 'antojodehoy'] },
      { id: 'cpp', name: 'C++', icon: 'cplusplus', note: 'Programación y fundamentos de desarrollo de software.', projects: [] },
    ],
  },

  // ------------------------------------------
  // 02. BACKEND E INGENIERÍA DE SERVICIOS
  // ------------------------------------------
  {
    id: 'backend',
    name: 'Backend e ingeniería de servicios',
    subtitle: 'La lógica, arquitectura y servicios detrás de cada producto.',
    accent: '#60A5FA',
    techs: [
      { id: 'fastapi', name: 'FastAPI', icon: 'fastapi', note: 'Desarrollo de APIs y servicios backend utilizando Python.', projects: ['meteo-station'] },
      { id: 'nodejs', name: 'Node.js', icon: 'nodedotjs', note: 'Entorno de ejecución para desarrollar servicios backend.', projects: ['antojodehoy'] },
      { id: 'nextjs', name: 'Next.js', icon: 'nextdotjs', note: 'Desarrollo full-stack, servicios web y aplicaciones con App Router.', projects: ['antojodehoy'] },
      { id: 'rest', name: 'APIs REST', icon: null, note: 'Diseño, desarrollo, estructuración y consumo de servicios HTTP.', projects: ['antojodehoy'] },
      { id: 'route-handlers', name: 'Route Handlers', icon: null, note: 'Construcción de endpoints y servicios dentro de Next.js.', projects: ['antojodehoy'] },
      { id: 'zod', name: 'Zod', icon: null, note: 'Validación de datos y definición de esquemas.', projects: ['antojodehoy'] },
      { id: 'drizzle', name: 'Drizzle ORM', icon: null, note: 'Acceso tipado y persistencia en bases de datos SQL.', projects: ['antojodehoy'] },
    ],
  },

  // ------------------------------------------
  // 03. DESARROLLO WEB
  // ------------------------------------------
  {
    id: 'web',
    name: 'Desarrollo web',
    subtitle: 'Interfaces y experiencias digitales.',
    accent: '#38BDF8',
    techs: [
      { id: 'react', name: 'React', icon: 'react', note: 'Construcción de interfaces y aplicaciones web.', projects: ['portfolio'] },
      { id: 'vite', name: 'Vite', icon: 'vite', note: 'Herramienta de desarrollo y construcción de aplicaciones web.', projects: ['portfolio'] },
      { id: 'html', name: 'HTML', icon: 'html5', note: 'Estructuración de contenido web.', projects: ['portfolio'] },
      { id: 'css', name: 'CSS', icon: 'css3', note: 'Diseño, estilos, animaciones y composición de interfaces.', projects: ['portfolio'] },
    ],
  },

  // ------------------------------------------
  // 04. DESARROLLO DE APLICACIONES
  // ------------------------------------------
  {
    id: 'applications',
    name: 'Desarrollo de aplicaciones',
    subtitle: 'Soluciones de escritorio y dispositivos móviles.',
    accent: '#34D399',
    techs: [
      { id: 'javafx', name: 'JavaFX', icon: null, note: 'Construcción de interfaces gráficas de escritorio.', projects: ['dtechpos'] },
      { id: 'react-native', name: 'React Native', icon: 'react', note: 'Desarrollo de aplicaciones móviles.', projects: ['machtia'] },
      { id: 'flutter', name: 'Flutter', icon: 'flutter', note: 'Desarrollo de aplicaciones multiplataforma.', projects: ['tasky'] },
      { id: 'pyside6', name: 'PySide6', icon: 'qt', note: 'Desarrollo de interfaces gráficas utilizando Python.', projects: ['pointillism-lily'] },
      { id: 'qt', name: 'Qt', icon: 'qt', note: 'Framework para el desarrollo de interfaces multiplataforma.', projects: ['pointillism-lily'] },
    ],
  },

  // ------------------------------------------
  // 05. BASES DE DATOS Y PERSISTENCIA
  // ------------------------------------------
  {
    id: 'databases',
    name: 'Bases de datos y persistencia',
    subtitle: 'Modelado, almacenamiento y gestión de información.',
    accent: '#FB923C',
    techs: [
      { id: 'postgresql', name: 'PostgreSQL', icon: 'postgresql', note: 'Base de datos relacional principal de trabajo, especialmente en AntojoDeHoy.', projects: ['antojodehoy'] },
      { id: 'mysql', name: 'MySQL', icon: 'mysql', note: 'Gestión de información relacional y procedimientos almacenados.', projects: ['dtechpos'] },
      { id: 'sqlite', name: 'SQLite', icon: 'sqlite', note: 'Base de datos relacional ligera y embebida.', projects: [] },
      { id: 'firebase', name: 'Firebase', icon: 'firebase', note: 'Plataforma de servicios para el desarrollo de aplicaciones.', projects: [] },
      { id: 'supabase', name: 'Supabase', icon: 'supabase', note: 'Plataforma backend basada en PostgreSQL.', projects: ['antojodehoy'] },
    ],
  },

  // ------------------------------------------
  // 06. INTELIGENCIA ARTIFICIAL
  // ------------------------------------------
  {
    id: 'artificial-intelligence',
    name: 'Inteligencia artificial',
    subtitle: 'Integración de modelos y construcción de experiencias inteligentes.',
    accent: '#F472B6',
    techs: [
      { id: 'llm-apis', name: 'APIs de modelos de lenguaje', icon: null, note: 'Integración y consumo de modelos de lenguaje.', projects: ['khataris'] },
      { id: 'ai-integration', name: 'Integración de servicios de IA', icon: null, note: 'Conexión de servicios externos y capacidades de inteligencia artificial.', projects: ['khataris'] },
      { id: 'prompt-engineering', name: 'Ingeniería de prompts', icon: null, note: 'Diseño y estructuración de instrucciones para modelos.', projects: ['khataris'] },
      { id: 'tokens', name: 'Gestión de tokens', icon: null, note: 'Manejo de tokens y límites de contexto de modelos.', projects: ['khataris'] },
      { id: 'context-management', name: 'Gestión de contexto', icon: null, note: 'Administración de información y contexto conversacional.', projects: ['khataris'] },
      { id: 'ai-assistants', name: 'Asistentes inteligentes', icon: null, note: 'Diseño e integración de asistentes basados en IA.', projects: ['khataris'] },
    ],
  },

  // ------------------------------------------
  // 07. VISIÓN ARTIFICIAL
  // ------------------------------------------
  {
    id: 'computer-vision',
    name: 'Visión artificial',
    subtitle: 'Interpretación, procesamiento y análisis de imágenes.',
    accent: '#22D3EE',
    techs: [
      { id: 'opencv', name: 'OpenCV', icon: null, note: 'Biblioteca para procesamiento y análisis de imágenes.', projects: [] },
      { id: 'image-processing', name: 'Procesamiento de imágenes', icon: null, note: 'Transformación y manipulación de información visual.', projects: [] },
      { id: 'image-analysis', name: 'Análisis de imágenes', icon: null, note: 'Interpretación y extracción de información visual.', projects: [] },
    ],
  },

  // ------------------------------------------
  // 08. IOT Y HARDWARE
  // ------------------------------------------
  {
    id: 'iot',
    name: 'IoT y hardware',
    subtitle: 'Integración de software con dispositivos físicos.',
    accent: '#FBBF24',
    techs: [
      { id: 'esp32', name: 'ESP32', icon: null, note: 'Microcontroladores para proyectos conectados.', projects: ['meteo-station'] },
      { id: 'sensors', name: 'Sensores electrónicos', icon: null, note: 'Lectura de variables ambientales y físicas: DHT11, FC-37 y YL-69.', projects: ['meteo-station'] },
      { id: 'wifi-communication', name: 'Comunicación Wi-Fi', icon: null, note: 'Conectividad e intercambio de información entre dispositivos.', projects: ['meteo-station'] },
    ],
  },

  // ------------------------------------------
  // 09. DESARROLLO DE VIDEOJUEGOS
  // ------------------------------------------
  {
    id: 'game-development',
    name: 'Desarrollo de videojuegos',
    subtitle: 'Creación de experiencias interactivas.',
    accent: '#C084FC',
    techs: [
      { id: 'godot', name: 'Godot', icon: 'godotengine', note: 'Motor de desarrollo de videojuegos.', projects: ['kymera'] },
    ],
  },

  // ------------------------------------------
  // 10. SISTEMAS E INFRAESTRUCTURA
  // ------------------------------------------
  {
    id: 'systems',
    name: 'Sistemas e infraestructura',
    subtitle: 'Entornos, servidores y herramientas de desarrollo.',
    accent: '#94A3B8',
    techs: [
      { id: 'linux', name: 'Linux', icon: 'linux', note: 'Entorno de desarrollo y administración de sistemas.', projects: ['pointillism-lily'] },
      { id: 'windows', name: 'Windows', icon: 'windows', note: 'Entorno de desarrollo.', projects: ['portfolio'] },
      { id: 'git', name: 'Git', icon: 'git', note: 'Control de versiones y gestión de código.', projects: [] },
      { id: 'maven', name: 'Maven', icon: 'apachemaven', note: 'Gestión de dependencias y construcción de proyectos Java.', projects: ['dtechpos'] },
      { id: 'vps', name: 'Administración de VPS', icon: null, note: 'Gestión y administración de servidores virtuales.', projects: [] },
    ],
  },

  // ------------------------------------------
  // 11. HERRAMIENTAS CIENTÍFICAS Y GRÁFICAS
  // ------------------------------------------
  {
    id: 'scientific-tools',
    name: 'Herramientas científicas y gráficas',
    subtitle: 'Procesamiento numérico, simulación y desarrollo visual.',
    accent: '#FCA5A5',
    techs: [
      { id: 'numpy', name: 'NumPy', icon: null, note: 'Operaciones numéricas y manipulación de arreglos.', projects: ['pointillism-lily'] },
      { id: 'pygame', name: 'Pygame', icon: null, note: 'Desarrollo de experiencias gráficas e interactivas con Python.', projects: [] },
    ],
  },
];

// ============================================
// CONOCIMIENTOS Y CONCEPTOS TÉCNICOS
// ============================================

export const concepts = [
  // Fundamentos
  { name: 'Programación orientada a objetos', area: 'Fundamentos' },
  { name: 'Estructuras de datos y algoritmos', area: 'Fundamentos' },

  // Arquitectura y backend
  { name: 'Arquitectura de software', area: 'Backend' },
  { name: 'Arquitectura backend', area: 'Backend' },
  { name: 'Arquitectura por capas', area: 'Backend' },
  { name: 'Separación de responsabilidades', area: 'Backend' },
  { name: 'Patrón Repository', area: 'Backend' },
  { name: 'Diseño y desarrollo de APIs REST', area: 'Backend' },
  { name: 'Manejo de solicitudes HTTP', area: 'Backend' },
  { name: 'Integración de servicios', area: 'Backend' },

  // Datos
  { name: 'Modelado relacional', area: 'Bases de datos' },
  { name: 'Diseño de bases de datos', area: 'Bases de datos' },
  { name: 'Procedimientos almacenados', area: 'Bases de datos' },
  { name: 'Persistencia de datos', area: 'Bases de datos' },

  // Producto y lógica
  { name: 'Diseño de reglas de negocio', area: 'Desarrollo de software' },
  { name: 'Validación de datos', area: 'Desarrollo de software' },

  // Inteligencia artificial
  { name: 'Ingeniería de prompts', area: 'Inteligencia artificial' },
  { name: 'Gestión de contexto y tokens', area: 'Inteligencia artificial' },
  { name: 'Integración de modelos de lenguaje', area: 'Inteligencia artificial' },

  // Visión artificial
  { name: 'Procesamiento de imágenes', area: 'Visión artificial' },
  { name: 'Análisis de información visual', area: 'Visión artificial' },

  // IoT
  { name: 'Comunicación entre dispositivos', area: 'IoT' },
  { name: 'Adquisición de datos mediante sensores', area: 'IoT' },

  // Algoritmos
  { name: 'Optimización de problemas mediante restricciones', area: 'Algoritmos' },
];