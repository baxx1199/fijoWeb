# Datos del proyecto para el informe

Información comprobada el 29 de diciembre de 2026. Sirve como insumo: conviene redactar el informe con palabras propias.

## Ficha

- **Nombre:** FijoWeb
- **Asignatura:** Informática y Convergencia Tecnológica (CUN, Colombia)
- **Problema:** quienes buscan su primer empleo en tecnología suelen tener poca orientación sobre hoja de vida, entrevistas, formación y dónde postularse, y muchas personas no pueden pagar ayuda.
- **Público:** estudiantes universitarios en Colombia que buscan sus primeras prácticas o su primer empleo en tecnología, sobre todo con recursos limitados.
- **Solución:** una plataforma web gratuita, sin registro, que guía paso a paso.
- **Integrantes:** María José Orozco (Ingeniería Industrial, ficha 56655) y Joshua Julián Cobos (Ingeniería de Software, ficha 55629), estudiantes
- **Enlace del sitio:** https://baxx1199.github.io/fijoWeb/

## Dato de contexto

La tasa de desocupación de los jóvenes de 15 a 28 años en Colombia fue de **15,5 %** en el trimestre agosto - octubre de 2026. En el mismo periodo de 2025 fue de 14,7 % (aumento de 0,8 puntos porcentuales). La cifra cubre todos los sectores, no solo tecnología.

Fuente: DANE (11 de diciembre de 2026). *Mercado laboral de la juventud, trimestre móvil agosto - octubre 2026*. Boletín técnico, GEIH. https://www.dane.gov.co/files/operaciones/GEIH/bol-GEIHMLJ-ago-oct2026.pdf

## Funciones

| Sección | Archivo | Qué hace |
|---|---|---|
| Inicio | `index.html` | Presenta el problema con una cifra citada, ayuda a elegir por dónde empezar y resume el recorrido. |
| Tu ruta | `roadmap.html` | Seis etapas, 23 tareas y una barra de progreso con un bus que avanza. Guarda el avance. |
| Hoja de vida | `cv-builder.html` | Formulario guiado con consejos, vista previa en vivo, lista de revisión, ejemplo ficticio y exportación a PDF. |
| Cursos | `courses.html` | 24 cursos gratuitos (tecnología, IA, habilidades blandas e inglés) con filtros por área, duración, idioma y certificado. |
| Portales | `portals.html` | 11 portales con filtros por tipo y por lo que se busca, más consejos contra ofertas falsas. |
| Entrevistas | `interviews.html` | 15 preguntas con guía, método STAR, pregunta al azar y cronómetro de 90 segundos. |
| Recursos | `resources.html` | Infografía, video, podcast con texto y tres documentos descargables. |
| Contacto | `contact.html` | Formulario de Google, equipo, privacidad y fuentes. |

## Formatos digitales integrados

| Formato | Dónde aparece | Estado |
|---|---|---|
| Hipertexto (HTML) | Las 8 páginas | Listo |
| Imagen (PNG y SVG) | Infografía, iconos | Listo |
| Interacción (JavaScript) | Filtros, formulario, progreso, cronómetro | Listo |
| Documento (PDF) | Lista de chequeo, guía de entrevista, hoja de vida exportada | Listo |
| Documento editable (DOCX) | Plantilla de hoja de vida | Listo |
| Video (YouTube) | Recursos | Pendiente de grabar |
| Audio (MP3) | Recursos | Listo |
| Formulario en la nube (Google Forms) | Contacto | Listo |

**Convergencia tecnológica:** un mismo contenido, la ruta de seis etapas, se ofrece como página interactiva, infografía y PDF, y se resume en audio y video. Todo se consulta desde un solo sitio en celular o computador.

## Tecnologías

- **HTML5, CSS3 y JavaScript**, sin frameworks, servidor propio, base de datos ni proceso de compilación.
- **localStorage:** guarda la hoja de vida y el avance solo en el navegador de cada visitante.
- **Impresión del navegador:** genera el PDF de la hoja de vida.
- **Google Fonts:** tipografía Archivo, con licencia abierta SIL OFL.
- **YouTube y Google Forms:** video y formulario, una vez configurados.
- **GitHub Pages:** alojamiento gratuito del sitio.
- **Claude (inteligencia artificial):** apoyo en investigación, redacción, diseño y programación. Revisen si la asignatura pide declararlo de una forma específica.

## Diseño

- **Concepto:** la tabla de ruta de las busetas colombianas. El recorrido va de «Sin experiencia» a «Primer empleo».
- **Colores de base («marfil y dorado»):** marfil `#FFFAF2`, tinta `#15173A`, texto secundario `#4A4D70`, dorado `#EBB94A` y azul de enlaces `#1737C8`.
- **Colores de los letreros:** amarillo `#FFC914`, azul `#1737C8`, magenta `#C90F54`, verde `#00704C` y marfil `#FFFAF2`, sobre un panel de tinta.
- **Adaptable:** diseñado primero para celular.

## Accesibilidad

- Navegación con teclado, foco visible y enlace para saltar al contenido.
- Etiquetas en todos los campos y mensajes de error en texto.
- Texto alternativo en la infografía, con versión completa en texto.
- Texto del podcast disponible en la página.
- Animaciones desactivadas si la persona lo pide en su sistema.

## Privacidad

- Los datos de la hoja de vida y el avance no se envían a ningún servidor. Hay botones para borrarlos.
- No hay cookies propias, publicidad ni analítica.
- GitHub Pages, Google Fonts, YouTube y Google Forms reciben los datos técnicos normales de una visita.

## Pruebas realizadas

- Revisión de desborde en las 8 páginas a 320, 375, 768, 1024 y 1280 píxeles de ancho.
- Prueba de todos los filtros, del guardado, del borrado, del cronómetro y de la validación del correo.
- Exportación de la hoja de vida a PDF en Microsoft Edge: el texto se puede seleccionar y conserva el orden de lectura.
- Revisión de los enlaces internos y externos. LinkedIn e Indeed bloquean las revisiones automáticas repetidas; ambos abrieron antes en una consulta individual.
- **No se probó** en celulares físicos, Safari ni Firefox, ni con lectores de pantalla.

## Fuentes de los cursos

Se consultó la página oficial de cada curso: los 12 primeros el 29 de diciembre de 2026 y los 12 últimos, desde «Introducción a la IA moderna», el 30 de diciembre.

| Curso | Proveedor | Duración | Idioma | Certificado gratis | Enlace |
|---|---|---|---|---|---|
| Variables y estructuras de control en Python | SENA (Betowa) | 48 horas | Español | Sí, del SENA | https://betowa.sena.edu.co/oferta?search=Python&modality=V |
| Fundamentos de Python 1 | Cisco Networking Academy | 30 horas | Español | Sí, insignia digital | https://www.netacad.com/courses/python-essentials-1?courseLang=es-XL |
| Escribir el primer código con C# | Microsoft Learn | 2 h 39 min | Español | No | https://learn.microsoft.com/es-es/training/paths/get-started-c-sharp-part-1/ |
| Introducción a Git | Microsoft Learn | 1 h 26 min | Español | No | https://learn.microsoft.com/es-es/training/modules/intro-to-git/ |
| Análisis exploratorio de datos en Python | SENA (Betowa) | 48 horas | Español | Sí, del SENA | https://betowa.sena.edu.co/oferta?search=Python&modality=V |
| Pandas | Kaggle Learn | 4 horas | Inglés | Sí, de Kaggle | https://www.kaggle.com/learn/pandas |
| SQLBolt: aprende SQL | SQLBolt | A tu ritmo | Inglés | No | https://sqlbolt.com/ |
| Conceptos básicos de hardware de computadora | Cisco Networking Academy | 6 horas | Español | Sí, insignia digital | https://www.netacad.com/courses/computer-hardware-basics?courseLang=es-XL |
| Conceptos básicos de redes | Cisco Networking Academy | 22 horas | Español | Sí, insignia digital | https://www.netacad.com/courses/networking-basics?courseLang=es-XL |
| Linux Unhatched | Cisco Networking Academy | 8 horas | Español | Sí, insignia digital | https://www.netacad.com/courses/linux-unhatched?courseLang=es-XL |
| Introducción a la ciberseguridad | Cisco Networking Academy | 6 horas | Español | Sí, insignia digital | https://www.netacad.com/courses/introduction-to-cybersecurity?courseLang=es-XL |
| Conceptos de la nube | Microsoft Learn | 56 min | Español | No | https://learn.microsoft.com/es-es/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/ |
| Introducción a la IA moderna | Cisco Networking Academy | 6 horas | Español | Sí, insignia digital | https://www.netacad.com/courses/introduction-to-modern-ai?courseLang=es-XL |
| Introducción a la IA generativa y los agentes | Microsoft Learn | 37 min | Español | No | https://learn.microsoft.com/es-es/training/modules/fundamentals-generative-ai/ |
| Generación de códigos de software con inteligencia artificial | SENA (Betowa) | 48 horas | Español | Sí, del SENA | https://betowa.sena.edu.co/oferta?search=inteligencia&modality=V |
| Intro to Machine Learning | Kaggle Learn | 3 horas | Inglés | Sí, de Kaggle | https://www.kaggle.com/learn/intro-to-machine-learning |
| Comunicación empresarial | HP LIFE | Hasta 60 min | Español | Sí, de HP LIFE | https://www.life-global.org/es/course/135-comunicaci%C3%B3n-empresarial |
| Presentaciones efectivas | HP LIFE | Hasta 60 min | Español | Sí, de HP LIFE | https://www.life-global.org/es/course/139-presentaciones-efectivas |
| Pensamiento crítico en la era de la IA | HP LIFE | Hasta 60 min | Español | Sí, de HP LIFE | https://www.life-global.org/es/course/441-pensamiento-cr%C3%ADtico-en-la-era-de-la-ia |
| Comunicación en equipos de trabajo | SENA (Betowa) | 48 horas | Español | Sí, del SENA | https://betowa.sena.edu.co/oferta?search=equipo&modality=V |
| Desarrollo de la inteligencia emocional en lo personal y laboral | SENA (Betowa) | 40 horas | Español | Sí, del SENA | https://betowa.sena.edu.co/oferta?search=inteligencia&modality=V |
| English Does Work, nivel 1 | SENA (Betowa) | 48 horas | Inglés | Sí, del SENA | https://betowa.sena.edu.co/oferta?search=Ingles&modality=V |
| A2 English for Developers | freeCodeCamp | A tu ritmo | Inglés | Sí, al aprobar el examen | https://www.freecodecamp.org/learn/a2-english-for-developers/ |
| 1st English Course | USA Learns | 20 unidades, a tu ritmo | Inglés | La página no lo indica | https://www.usalearns.org/1st-free-online-english-course |

- El certificado del SENA se apoya en su portal de certificados (https://certificados.sena.edu.co/) y en notas de prensa: la ficha de cada curso no lo detalla. La inscripción depende de los cupos.
- «Certificado» incluye las insignias digitales de Cisco. Los cursos de Microsoft Learn otorgan logros en el perfil, no un certificado.

## Fuentes de los portales

| Portal | Tipo | Enlace |
|---|---|---|
| Agencia Pública de Empleo del SENA | Público | https://ape.sena.edu.co/home |
| Servicio Público de Empleo | Público | https://www.serviciodeempleo.gov.co/ |
| Computrabajo | General | https://co.computrabajo.com/trabajo-de-practicante-de-sistemas |
| elempleo | General | https://www.elempleo.com/co/ |
| Magneto | General | https://www.magneto365.com/co/trabajos/ofertas-empleo-de-practicante |
| LinkedIn | General | https://co.linkedin.com/jobs/desarrollador-junior-empleos |
| Indeed Colombia | General | https://co.indeed.com/ |
| ticjob | Especializado en TI | https://ticjob.co/ |
| Get on Board | Especializado en TI | https://www.getonbrd.com/empleos-colombia |
| Hireline | Especializado en TI | https://hireline.io/co/empleos-de-junior-en-colombia |
| Torre | Especializado en TI | https://torre.ai/es |

«Registro gratuito» aparece solo en los portales que lo dicen en su propia página.

## Pendiente del equipo

- [ ] Enviar la encuesta (`docs/survey.md`) y agregar los resultados al informe.
- [x] Grabar el podcast.
- [x] Crear el formulario de comentarios (`docs/feedback-form.md`).
- [ ] Grabar el video.
- [ ] Completar `js/config.js` con el video. Los nombres, el audio y el formulario ya están.
- [ ] Revisar todos los textos y confirmar que el equipo está de acuerdo con ellos.
