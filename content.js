// content.js
// Todo el texto del portafolio vive acá, en español (es) y en inglés (en).
// Para cambiar algo, editá solamente este archivo.
//
// - FILES: lo que muestran info, proyectos, estudios, habilidades y contacto.
// - UI:    mensajes del sistema, descripciones de comandos y textos de la página.
//
// Las URLs de los proyectos y de los perfiles (GitHub, LinkedIn) se leen de FILES.es:
// el comando "open" las toma de ahí, así que no hay que duplicarlas en ningún otro lado.

const FILES = {
  es: {
    info: `Hola soy Walter, estudiante de Ingeniería en Informática en la Universidad Nacional Arturo Jauretche, en Florencio Varela, Buenos Aires, Argentina, actualmente cursando la carrera. Mi pasión por la tecnología abarca desde el desarrollo de software hasta la contribución en proyectos open source, con un enfoque especial en el ecosistema GNU/Linux y la filosofía del software libre. Me motiva explorar nuevas tecnologías, aprender de forma continua y aplicar mis conocimientos en proyectos reales.

Poseo experiencia en programación con lenguajes como Python, Rust, Bash, assambler, C y JavaScript, además de desarrollo de proyectos electrónicos utilizando plataformas como Arduino, ATmega328P, ATtiny85, ESP32 y Raspberry Pi. Tengo habilidades avanzadas en administración de sistemas GNU/Linux, creación de entornos personalizados y desarrollo de distribuciones Linux basadas en Debian.

En este portafolios, presento algunos de mis proyectos y los logros que he alcanzado en mi camino para convertirme en un ingeniero informático integral.`,

    projects: `Estos son solo algunos de mis proyectos.
    
1. Robot Seguidor de Línea con Arduino Nano y Perceptrón
Rol: Estudiante / Desarrollador
Stack: C++, electrónica, arquitectura de computadoras
Proyecto académico desarrollado para la materia Arquitectura y Organización de Computadoras de la Universidad Nacional Arturo Jauretche (UNAJ).
El objetivo es construir un robot autónomo capaz de seguir una línea negra utilizando dos sensores infrarrojos y un algoritmo de aprendizaje supervisado (Perceptrón).
https://github.com/due204/Facultad/tree/main/Arquitectura_de_computadoras

2. Desarrollo de una aplicación para escuchar radios online
Rol: Desarrollador
Stack: C++, electrónica, I2C, OLED, WIFI, ESP8266, ESP32
Proyecto de una radio FM/Online basada en ESP8266, desarrollada como sistema embebido capaz de sintonizar estaciones de radio FM y online mediante un módulo CJMCU-470 (SI4703), controlar la reproducción mediante un encoder rotativo y mostrar información en una pantalla OLED.
https://github.com/due204/RadioFM-OnLine

3. RetoPantallaSuit
Rol: Desarrollador
Stack: C#, autismo, proyecto propio y personal
RetoPantalla es una aplicación educativa pensada para ayudar a niños a practicar el reconocimiento de letras, números, palabras y frases mediante pequeños desafíos de escritura.
https://github.com/due204/RetoPantallaSuit

4. Aplicación para mover el mouse
Rol: Desarrollador Python y Rust
Stack: Python, Rust
Movimouse es una aplicación para evitar el apagado de proyectores por inactividad para la facultad, inicialmente en Python y luego en Rust para mejorar mis habilidades en este lenguaje. La aplicación mueve el mouse según parámetros de cantidad de píxeles y tiempo en segundos.
https://github.com/due204/movimouse

5. Colaboración en un proyecto de software libre
Rol: Contribuidor en documentación y pruebas de software
He colaborado en Centrux Linux, una distribución GNU/Linux orientada al análisis forense, como parte de la comunidad de software libre. Mi rol incluyó la mejora de la documentación y la realización de pruebas de nuevas funcionalidades. Gracias a mis contribuciones, los usuarios pudieron comprender mejor el software, y ayudé a mejorar la estabilidad del sistema al identificar y reportar errores críticos. Esta experiencia me brindó la oportunidad de trabajar con la comunidad open source y fortalecer mis habilidades en entornos Linux.
https://centrux.org/

Tip: escribí "open 1" para abrir el repositorio del proyecto 1 (o "open 2", etc.).`,

    studies: `Estudios cursados actualmente:
- Ingeniería en Informática: Universidad Nacional Arturo Jauretche, Florencio Varela, Buenos Aires, Argentina

Cursos y certificaciones completados:
- Java - Oracle Brasil ONE (Oracle Next Education)
- Django - UTN FRBA
- Diplomatura en Python - UTN FRBA
- Diplomatura en Arduino y sistemas embebidos - UTN FRRe
- Especialización superior en GNU/Linux - UTN FRA
- Electrónica - Inst. Damper Electrónica`,

    skills: `HABILIDADES TÉCNICAS

Electrónica y reparaciones electrónicas
- Diagnóstico y reparación de circuitos electrónicos.
- Diseño y ensamblaje de circuitos electrónicos personalizados.
- Soldadura, microsoldaduras y reensamblaje de componentes electrónicos.

Microcontroladores y sistemas embebidos
- Programación en Arduino, ATmega328P, ATtiny85, ESP8266 y ESP32.
- Programación en assembler bajo arquitectura AVR.
- Configuración y uso de Raspberry Pi en proyectos IoT y embebidos.
- Diseño de soluciones con sensores y actuadores.

Desarrollo y prototipado electrónico
- Integración de hardware y software en proyectos de automatización.
- Uso de plataformas de prototipado rápido para sistemas embebidos.
- Diseño de PCBs para proyectos electrónicos.

Programación y desarrollo de software
- Lenguajes: Python, JavaScript, Rust, C y Bash.
- Desarrollo de páginas web con HTML, CSS y JavaScript.
- Creación de scripts automatizados en Bash y Python.
- Diseño y construcción de interfaces estilo terminal y GUI.

Bases de datos
- SQL y ORMs como SQLAlchemy.
- Gestión de bases de datos relacionales.

GNU/Linux y software libre
- Administración de sistemas GNU/Linux (Debian, Ubuntu, etc.).
- Creación de paquetes .deb y distribución personalizada basada en GNU/Linux.
- Contribuciones a proyectos de software libre (por ejemplo, Centrux GNU/Linux).
- Filosofía del software libre y open source.

Desarrollo full stack
- Configuración de servidores locales (http-server, python3 -m http.server).
- Consumo de APIs con JavaScript y Python.

Control de versiones
- Uso de Git y GitHub para el control de versiones y la colaboración en proyectos.

Matemáticas y algoritmos
- Derivadas, integrales y su aplicación en la resolución de problemas.
- Diseño y optimización de algoritmos básicos.

HABILIDADES BLANDAS

Resolución de problemas
- Capacidad para identificar y solucionar errores en proyectos de software.
- Adaptabilidad para encontrar soluciones alternativas (como cambiar de herramienta cuando algo falla).

Aprendizaje autónomo
- Facilidad para aprender nuevos lenguajes y herramientas de programación.
- Curiosidad por explorar tecnologías afines a mis intereses.

Trabajo en equipo
- Colaboración en proyectos comunitarios de software libre.
- Experiencia en documentación y pruebas colaborativas.

Comunicación
- Capacidad para explicar conceptos técnicos de manera clara.
- Experiencia en redactar documentación técnica.

HABILIDADES ADICIONALES

Idiomas
- Español (nativo).
- Inglés (nivel técnico suficiente para leer documentación).
- Japonés (nivel inicial, en proceso de mejora).
- Esperanto (nivel inicial, en proceso de mejora).

Diseño y creatividad
- Creación de interfaces y estilos personalizados (como este portafolio estilo terminal).
- Composición de temas musicales con software y estructuras específicas.

Gestión de proyectos
- Planificación y ejecución de proyectos personales, como la personalización de distribuciones GNU/Linux y la creación de aplicaciones.`,

    contact: `Información de contacto:
- Nombre: Walter Corach
- Email: due204@gmail.com
- LinkedIn: https://www.linkedin.com/in/due204/
- GitHub: https://github.com/due204
- Ubicación: Buenos Aires, Argentina

Tip: "github" y "linkedin" abren mis perfiles directamente.`,
  },

  en: {
    info: `I'm a Computer Science Engineering student at the Universidad Nacional Arturo Jauretche, in Florencio Varela, Buenos Aires, Argentina, currently in my third term. My passion for technology ranges from software development to contributing to open source projects, with a special focus on the GNU/Linux ecosystem and the free software philosophy. I'm driven to explore new technologies, keep learning, and apply what I know to real projects that make a difference.

I have programming experience in languages such as Python, Rust, Bash, C and JavaScript, as well as electronics projects built on platforms such as Arduino, ATmega328P, ATtiny85 and Raspberry Pi. I have advanced skills in GNU/Linux system administration, building customized environments and developing Debian-based Linux distributions. I enjoy solving complex problems and designing innovative solutions that combine software and hardware efficiently.

In this portfolio I present some of my most notable projects and what I have achieved on my way to becoming a well-rounded software developer.`,

    projects: `1. Line-Following Robot with Arduino Nano and Perceptron
Role: Student / Developer
Stack: C++, electronics, computer architecture
Academic project developed for the Computer Architecture and Organization course at the National University of Arturo Jauretche (UNAJ).
The goal is to build an autonomous robot capable of following a black line using two infrared sensors and a supervised learning algorithm (Perceptron).
https://github.com/due204/Facultad/tree/main/Arquitectura_de_computadoras

2. Online Radio Receiver Application
Role: Developer
Stack: C++, electronics, I2C, OLED, Wi-Fi, ESP8266, ESP32
ESP8266-based FM/Online radio project, built as an embedded system capable of tuning FM and online radio stations through a CJMCU-470 (SI4703) module, controlling playback with a rotary encoder, and displaying information on an OLED screen.
https://github.com/due204/RadioFM-OnLine

3. RetoPantallaSuit
Role: Developer
Stack: C#, autism, personal project
RetoPantalla is an educational application designed to help children practice recognizing letters, numbers, words, and phrases through short writing challenges.
https://github.com/due204/RetoPantallaSuit

4. Mouse Mover Application
Role: Python and Rust Developer
Stack: Python, Rust
Movimouse is an application to prevent university projectors from turning off due to inactivity, built first in Python and later in Rust to improve my skills with that language. The application moves the mouse according to pixel distance and time in seconds parameters.
https://github.com/due204/movimouse

5. Free software collaboration
Role: Documentation and software testing contributor
I have contributed to Centrux Linux, a GNU/Linux distribution focused on digital forensics, as part of the free software community. My role included improving documentation and testing new features. Thanks to my contributions, users could better understand the software, and I helped improve system stability by identifying and reporting critical bugs. This experience gave me the chance to work with the open source community and strengthen my skills in Linux environments.
https://centrux.org/

Tip: type "open 1" to open the repository of project 1 (or "open 2", etc.).`,

    studies: `Currently studying:
- Computer Science Engineering: Universidad Nacional Arturo Jauretche, Florencio Varela, Buenos Aires, Argentina

Completed courses and certifications:
- Java - Oracle Brasil ONE (Oracle Next Education)
- Django - UTN FRBA
- Python Diploma - UTN FRBA
- Arduino and Embedded Systems Diploma - UTN FRRe
- Advanced Specialization in GNU/Linux - UTN FRA
- Electronics - Inst. Damper Electrónica`,

    skills: `TECHNICAL SKILLS

Electronics and electronic repair
- Diagnosis and repair of electronic circuits.
- Design and assembly of custom electronic circuits.
- Soldering, micro-soldering and reassembly of electronic components.

Microcontrollers and embedded systems
- Programming for Arduino, ATmega328P, ATtiny85, ESP8266 and ESP32.
- Assembly programming on the AVR architecture.
- Setup and use of Raspberry Pi in IoT and embedded projects.
- Design of solutions with sensors and actuators.

Electronic development and prototyping
- Hardware and software integration in automation projects.
- Use of rapid prototyping platforms for embedded systems.
- PCB design for electronic projects.

Programming and software development
- Languages: Python, JavaScript, Rust, C and Bash.
- Web development with HTML, CSS and JavaScript.
- Automation scripts in Bash and Python.
- Design and development of terminal-style interfaces and GUIs.

Databases
- SQL and ORMs such as SQLAlchemy.
- Relational database management.

GNU/Linux and free software
- GNU/Linux system administration (Debian, Ubuntu, etc.).
- Building .deb packages and custom GNU/Linux-based distributions.
- Contributions to free software projects (for example, Centrux GNU/Linux).
- Free software and open source philosophy.

Full stack development
- Local server setup (http-server, python3 -m http.server).
- Consuming APIs with JavaScript and Python.

Version control
- Git and GitHub for version control and collaboration on projects.

Math and algorithms
- Derivatives, integrals and their use in problem solving.
- Design and optimization of basic algorithms.

SOFT SKILLS

Problem solving
- Ability to find and fix bugs in software projects.
- Adaptability to find alternative solutions (such as switching tools when something fails).

Self-directed learning
- Ease in learning new programming languages and tools.
- Curiosity to explore technologies related to my interests.

Teamwork
- Collaboration on community free software projects.
- Experience in collaborative documentation and testing.

Communication
- Ability to explain technical concepts clearly.
- Experience writing technical documentation.

ADDITIONAL SKILLS

Languages
- Spanish (native).
- English (technical level, enough to read documentation).
- Japanese (beginner, improving).
- Esperanto (beginner, improving).

Design and creativity
- Building custom interfaces and styles (like this terminal-style portfolio).
- Composing music with software and specific structures.

Project management
- Planning and carrying out personal projects, such as customizing GNU/Linux distributions and building applications.`,

    contact: `Contact information:
- Name: Walter Corach
- Email: due204@gmail.com
- LinkedIn: https://www.linkedin.com/in/due204/
- GitHub: https://github.com/due204
- Location: Buenos Aires, Argentina

Tip: "github" and "linkedin" open my profiles directly.`,
  },
};

const UI = {
  es: {
    langName: 'Español',
    title: 'Bienvenidos',
    footerLabel: 'Comandos más usados:',
    inputLabel: 'Línea de comandos',

    // Nombres de los archivos que se ven con ls y se leen con cat
    files: {
      info: 'informacion',
      projects: 'proyectos',
      studies: 'estudios',
      skills: 'habilidades',
      contact: 'contactos',
    },

    welcome: `Hola, probá con: info, proyectos, habilidades, cv, contacto.
Escribí "ayuda" para ver todos los comandos, o tocá los botones de abajo.`,

    notFound: (name) => `bash: ${name}: orden no encontrada`,
    helpTitle: 'Página de ayuda de comandos disponibles:',
    helpShortcuts: 'Atajos: ↑/↓ recorren el historial · Tab autocompleta · Ctrl+L limpia la pantalla',
    aliasLabel: 'alias',

    catMissing: 'cat: falta el nombre del archivo. Probá con "ls".',
    catBinary: (name) => `cat: ${name}: es un archivo binario. Usá "cv" para abrirlo.`,
    catNotFound: (name) => `cat: ${name}: No existe el archivo o el directorio`,

    opening: (what) => `Abriendo ${what} en una pestaña nueva...`,
    openFallback: 'Si no se abrió, hacé clic acá:',
    downloading: 'Descargando CV...',
    cvBadOption: (option) => `cv: opción no válida: '${option}'. Usá "cv" o "cv -d".`,
    project: 'proyecto',
    openUsage: (n) => `Uso: open <1-${n}|github|linkedin>`,
    openUnknown: (target) => `open: no existe: '${target}'. Probá con "open 1", "open github" u "open linkedin".`,

    exiting: 'Saliendo de la terminal...',
    sudo: (user) => `${user} no está en el archivo sudoers. Se informará de este incidente.`,
    dateLocale: 'es-AR',
    neofetchOs: 'Debian GNU/Linux (edición portafolio)',

    langCurrent: (name) => `Idioma actual: ${name}. Disponibles: es, en. Uso: lang en`,
    langUnknown: (choice) => `lang: idioma no disponible: '${choice}'. Usá "lang es" o "lang en".`,
    langChanged: 'Idioma cambiado a Español.',

    themeCurrent: (current, list) => `Tema actual: ${current}. Disponibles: ${list}. Uso: theme amber`,
    themeUnknown: (choice, list) => `theme: tema desconocido: '${choice}'. Disponibles: ${list}.`,
    themeChanged: (name) => `Tema cambiado a ${name}.`,

    desc: {
      help: 'Muestra la lista de comandos disponibles',
      cat: 'Muestra el contenido de un archivo (ejemplo: cat proyectos)',
      cd: 'No hace nada, pero no da error :)',
      clear: 'Limpia la terminal',
      contact: 'Muestra cómo contactarme',
      cv: 'Abre mi CV en una pestaña nueva (cv -d o cv --download lo descarga)',
      date: 'Muestra la fecha y la hora actuales',
      studies: 'Muestra mis estudios realizados',
      exit: 'Cierra la terminal',
      github: 'Abre mi perfil de GitHub',
      skills: 'Muestra mis habilidades',
      history: 'Muestra los comandos que escribiste en esta sesión',
      info: 'Muestra información acerca de mí',
      lang: 'Cambia el idioma (lang en / lang es)',
      linkedin: 'Abre mi perfil de LinkedIn',
      ls: 'Lista los archivos disponibles (se leen con cat)',
      neofetch: 'Muestra información del sistema (versión portafolio)',
      open: 'Abre el repositorio de un proyecto o un perfil (open 1, open github)',
      projects: 'Muestra algunos de los proyectos en los que participé',
      pwd: 'Muestra la URL de la página',
      sudo: 'Intenta ejecutar un comando como administrador',
      theme: 'Cambia el color de la terminal (theme amber)',
      whoami: 'Muestra el identificador de usuario efectivo',
    },
  },

  en: {
    langName: 'English',
    title: 'Welcome',
    footerLabel: 'Most used commands:',
    inputLabel: 'Command line',

    files: {
      info: 'about',
      projects: 'projects',
      studies: 'studies',
      skills: 'skills',
      contact: 'contact',
    },

    welcome: `Hi, I'm Walter Corach.
I'm passionate about software development, GNU/Linux and electronics.

Try: info, projects, skills, cv, contact.
Type "help" to see all commands, or tap the buttons below.`,

    notFound: (name) => `bash: ${name}: command not found`,
    helpTitle: 'Help page for available commands:',
    helpShortcuts: 'Shortcuts: ↑/↓ browse history · Tab autocompletes · Ctrl+L clears the screen',
    aliasLabel: 'alias',

    catMissing: 'cat: missing file name. Try "ls".',
    catBinary: (name) => `cat: ${name}: is a binary file. Use "cv" to open it.`,
    catNotFound: (name) => `cat: ${name}: No such file or directory`,

    opening: (what) => `Opening ${what} in a new tab...`,
    openFallback: 'If it did not open, click here:',
    downloading: 'Downloading CV...',
    cvBadOption: (option) => `cv: invalid option: '${option}'. Use "cv" or "cv -d".`,
    project: 'project',
    openUsage: (n) => `Usage: open <1-${n}|github|linkedin>`,
    openUnknown: (target) => `open: not found: '${target}'. Try "open 1", "open github" or "open linkedin".`,

    exiting: 'Closing the terminal...',
    sudo: (user) => `${user} is not in the sudoers file. This incident will be reported.`,
    dateLocale: 'en-US',
    neofetchOs: 'Debian GNU/Linux (portfolio edition)',

    langCurrent: (name) => `Current language: ${name}. Available: es, en. Usage: lang es`,
    langUnknown: (choice) => `lang: language not available: '${choice}'. Use "lang es" or "lang en".`,
    langChanged: 'Language changed to English.',

    themeCurrent: (current, list) => `Current theme: ${current}. Available: ${list}. Usage: theme amber`,
    themeUnknown: (choice, list) => `theme: unknown theme: '${choice}'. Available: ${list}.`,
    themeChanged: (name) => `Theme changed to ${name}.`,

    desc: {
      help: 'Shows the list of available commands',
      cat: 'Prints the contents of a file (example: cat projects)',
      cd: "Does nothing, but doesn't complain :)",
      clear: 'Clears the terminal',
      contact: 'Shows how to reach me',
      cv: 'Opens my CV in a new tab (cv -d or cv --download downloads it)',
      date: 'Shows the current date and time',
      studies: 'Shows my education',
      exit: 'Closes the terminal',
      github: 'Opens my GitHub profile',
      skills: 'Shows my skills',
      history: 'Shows the commands you typed in this session',
      info: 'Shows information about me',
      lang: 'Changes the language (lang en / lang es)',
      linkedin: 'Opens my LinkedIn profile',
      ls: 'Lists the available files (read them with cat)',
      neofetch: 'Shows system information (portfolio edition)',
      open: 'Opens a project repository or a profile (open 1, open github)',
      projects: 'Shows some of the projects I worked on',
      pwd: 'Shows the page URL',
      sudo: 'Tries to run a command as administrator',
      theme: 'Changes the terminal color (theme amber)',
      whoami: 'Shows the effective user ID',
    },
  },
};
