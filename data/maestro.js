(function () {
  const MANUAL_MAESTRO = [
    { id: "m_001", cat: "Estructura Bíblica", q: "¿Cuántos libros componen en total la Biblia protestante (Reina Valera 1960)?", options: ["60 libros", "66 libros", "70 libros", "73 libros"], ans: 1 },
    { id: "m_002", cat: "Estructura Bíblica", q: "¿Cuántos libros pertenecen al Antiguo Testamento y cuántos al Nuevo Testamento?", options: ["39 en el AT y 27 en el NT", "40 en el AT y 26 en el NT", "38 en el AT y 28 en el NT", "37 en el AT y 29 en el NT"], ans: 0 },
    { id: "m_003", cat: "Estructura Bíblica", q: "¿Cuáles son los cinco libros que forman el Pentateuco?", options: ["Mateo, Marcos, Lucas, Juan, Hechos", "Génesis, Éxodo, Levítico, Números, Deuteronomio", "Job, Salmos, Proverbios, Eclesiastés, Cantares", "Isaías, Jeremías, Ezequiel, Daniel, Oseas"], ans: 1 },
    { id: "m_004", cat: "Estructura Bíblica", q: "¿Qué libro del Nuevo Testamento se ubica inmediatamente después de los cuatro Evangelios?", options: ["Romanos", "Hechos de los Apóstoles", "Apocalipsis", "Hebreos"], ans: 1 },
    { id: "m_005", cat: "Estructura Bíblica", q: "¿Cuál es el capítulo más largo y cuál es el capítulo más corto de toda la Biblia?", options: ["Salmo 119 y Salmo 117", "Salmo 150 y Salmo 23", "Isaías 53 y Judas 1", "Génesis 1 y Abdías 1"], ans: 0 },
    { id: "m_006", cat: "7 Fiestas de 3 Tiempos", q: "¿En qué capítulo del Pentateuco se enumeran en orden las fiestas solemnes de Jehová?", options: ["Génesis 12", "Levítico 23", "Deuteronomio 1", "Números 33"], ans: 1 },
    { id: "m_007", cat: "Estructura Bíblica", q: "¿Cuáles son los tres libros históricos que preceden inmediatamente al libro de Job en RV1960?", options: ["Esdras, Nehemías y Ester", "Rut, 1 Samuel y 2 Samuel", "1 Crónicas, 2 Crónicas y Esdras", "Jueces, Rut y Ester"], ans: 0 },
    { id: "m_008", cat: "Estructura Bíblica", q: "¿Cuántos capítulos en total tiene toda la Biblia (Antiguo y Nuevo Testamento)?", options: ["1.050 capítulos", "1.189 capítulos", "1.250 capítulos", "929 capítulos"], ans: 1 },
    { id: "m_009", cat: "Estructura Bíblica", q: "¿Cuántos capítulos tiene el Antiguo Testamento y cuántos el Nuevo Testamento?", options: ["929 en el AT y 260 en el NT", "890 en el AT y 299 en el NT", "900 en el AT y 289 en el NT", "950 en el AT y 239 en el NT"], ans: 0 },
    { id: "m_010", cat: "Estructura Bíblica", q: "¿Cuántos libros de la Biblia tienen un solo capítulo?", options: ["3 libros", "5 libros", "7 libros", "4 libros"], ans: 1 },
    { id: "m_011", cat: "Estructura Bíblica", q: "¿Cuál es el único libro del Antiguo Testamento que tiene un solo capítulo?", options: ["Hageo", "Abdías", "Joel", "Malaquías"], ans: 1 },
    { id: "m_012", cat: "Estructura Bíblica", q: "¿Cuáles son los cuatro libros del Nuevo Testamento que tienen un solo capítulo?", options: ["Tito, Filemón, 2 Juan, Judas", "Filemón, 2 Juan, 3 Juan, Judas", "1 Pedro, 2 Pedro, 2 Juan, 3 Juan", "Colosenses, Filemón, 3 Juan, Judas"], ans: 1 },
    { id: "m_013", cat: "Estructura Bíblica", q: "¿Cuántos libros conforman la sección de Libros Históricos del Antiguo Testamento (de Josué a Ester)?", options: ["10 libros", "12 libros", "14 libros", "9 libros"], ans: 1 },
    { id: "m_014", cat: "Estructura Bíblica", q: "¿Cuáles son los cinco libros Poéticos o de Sabiduría en la estructura del Antiguo Testamento?", options: ["Job, Salmos, Proverbios, Eclesiastés y Cantares", "Salmos, Proverbios, Lamentaciones, Eclesiastés y Job", "Rut, Job, Salmos, Proverbios y Cantares", "Job, Salmos, Eclesiastés, Daniel y Cantares"], ans: 0 },
    { id: "m_015", cat: "Estructura Bíblica", q: "¿Qué libros integran el grupo llamado Profetas Mayores?", options: ["Isaías, Jeremías, Ezequiel, Daniel y Oseas", "Isaías, Jeremías, Lamentaciones, Ezequiel y Daniel", "Isaías, Jeremías, Ezequiel y Daniel solamente", "Isaías, Ezequiel, Daniel, Zacarías y Malaquías"], ans: 1 },
    { id: "m_016", cat: "Estructura Bíblica", q: "¿Cuántos libros forman los llamados Profetas Menores?", options: ["10 libros", "12 libros", "14 libros", "8 libros"], ans: 1 },
    { id: "m_017", cat: "Estructura Bíblica", q: "¿Cuál es el primer libro y cuál es el último libro de los Profetas Menores?", options: ["Joel y Zacarías", "Oseas y Malaquías", "Amós y Hageo", "Oseas y Zacarías"], ans: 1 },
    { id: "m_018", cat: "Estructura Bíblica", q: "¿Qué libro tiene mayor cantidad de capítulos en el Antiguo Testamento después de Salmos (150)?", options: ["Génesis (50)", "Isaías (66)", "Jeremías (52)", "Ezequiel (48)"], ans: 1 },
    { id: "m_019", cat: "Estructura Bíblica", q: "¿Qué dos libros del Nuevo Testamento empatan con la mayor cantidad de capítulos (28 capítulos cada uno)?", options: ["Mateo y Lucas", "Lucas y Hechos", "Mateo y Hechos", "Juan y Apocalipsis"], ans: 2 },
    { id: "m_020", cat: "Estructura Bíblica", q: "¿Cuál de los cuatro Evangelios tiene menos capítulos (16 capítulos)?", options: ["Mateo", "Marcos", "Lucas", "Juan"], ans: 1 },
    { id: "m_021", cat: "Estructura Bíblica", q: "¿Cuántos capítulos tienen respectivamente Lucas y Juan?", options: ["24 y 21 capítulos", "28 y 22 capítulos", "21 y 24 capítulos", "25 y 20 capítulos"], ans: 0 },
    { id: "m_022", cat: "Estructura Bíblica", q: "¿Cuántas epístolas paulinas van de Romanos a Filemón?", options: ["11 epístolas", "13 epístolas", "14 epístolas", "12 epístolas"], ans: 1 },
    { id: "m_023", cat: "Estructura Bíblica", q: "¿Cuál es el orden correcto de las cuatro epístolas pastorales/personales al final de las cartas de Pablo?", options: ["1 Timoteo, 2 Timoteo, Tito, Filemón", "Tito, 1 Timoteo, 2 Timoteo, Filemón", "1 Tesalonicenses, 2 Tesalonicenses, Tito, Filemón", "Filemón, Tito, 1 Timoteo, 2 Timoteo"], ans: 0 },
    { id: "m_024", cat: "Estructura Bíblica", q: "¿Qué libro separa la carta a Filemón de la epístola de Santiago?", options: ["1 Pedro", "Hebreos", "Judas", "Tito"], ans: 1 },
    { id: "m_025", cat: "Estructura Bíblica", q: "¿Cuántos capítulos suman en total los cinco libros del Pentateuco?", options: ["150 capítulos", "187 capítulos", "200 capítulos", "175 capítulos"], ans: 1 },
    { id: "m_026", cat: "Estructura Bíblica", q: "¿Cuántos capítulos suman en conjunto los cinco libros de los Profetas Mayores (Isaías a Daniel)?", options: ["150 capítulos", "183 capítulos", "195 capítulos", "168 capítulos"], ans: 1 },
    { id: "m_027", cat: "Estructura Bíblica", q: "¿Cuántos capítulos tiene cada uno de los libros de Éxodo, Levítico, Números y Deuteronomio?", options: ["40, 27, 36 y 34", "50, 27, 35 y 34", "40, 30, 36 y 32", "42, 27, 36 y 33"], ans: 0 },
    { id: "m_028", cat: "Estructura Bíblica", q: "¿Cuál es el versículo más largo y cuál es el versículo más corto en la Biblia (según extensión tradicional)?", options: ["Ester 8:9 y Juan 11:35", "Salmo 119:1 y Éxodo 20:13", "Génesis 1:1 y Apocalipsis 22:21", "Ester 9:10 y 1 Tesalonicenses 5:16"], ans: 0 },
    { id: "m_029", cat: "Estructura Bíblica", q: "¿En qué idiomas originales fueron escritos los libros de la Biblia?", options: ["Hebreo, arameo y griego", "Hebreo, latín y griego", "Arameo, siríaco y griego", "Solo hebreo y latín"], ans: 0 },
    { id: "m_030", cat: "Estructura Bíblica", q: "¿Cuántos capítulos suman en conjunto los doce libros de los Profetas Menores?", options: ["52 capítulos", "67 capítulos", "74 capítulos", "80 capítulos"], ans: 1 },
    { id: "m_031", cat: "Estructura Bíblica", q: "¿Qué libro se encuentra entre Jeremías y Ezequiel?", options: ["Daniel", "Isaías", "Lamentaciones", "Oseas"], ans: 2 },
    { id: "m_032", cat: "Estructura Bíblica", q: "¿Qué tres profetas menores están ubicados inmediatamente antes de Zacarías?", options: ["Habacuc, Sofonías y Hageo", "Nahúm, Habacuc y Sofonías", "Joel, Amós y Abdías", "Miqueas, Nahúm y Hageo"], ans: 0 },
    { id: "m_033", cat: "Estructura Bíblica", q: "¿Cuántos capítulos tiene el libro de Ezequiel y cuántos el libro de Daniel?", options: ["48 y 12", "52 y 14", "40 y 12", "48 y 10"], ans: 0 },
    { id: "m_034", cat: "Estructura Bíblica", q: "¿Cuántos capítulos tiene la Epístola a los Romanos y cuántos 1 Corintios?", options: ["16 y 16", "16 y 13", "14 y 16", "12 y 16"], ans: 0 },
    { id: "m_035", cat: "Estructura Bíblica", q: "¿Cuál es el orden exacto de las cuatro epístolas ubicadas juntas después de 2 Corintios?", options: ["Gálatas, Efesios, Filipenses, Colosenses", "Efesios, Gálatas, Filipenses, Colosenses", "Filipenses, Colosenses, Efesios, Gálatas", "Gálatas, Filipenses, Efesios, Colosenses"], ans: 0 },
    { id: "m_036", cat: "Estructura Bíblica", q: "¿En cuántos libros se divide originalmente el libro de los Salmos (colecciones internas)?", options: ["3 libros", "5 libros", "7 libros", "12 libros"], ans: 1 },
    { id: "m_037", cat: "Estructura Bíblica", q: "¿Cuál grupo de epístolas generales tiene 5 capítulos cada una?", options: ["Santiago, 1 Pedro y 1 Juan", "2 Pedro, 1 Juan y Judas", "Santiago, 2 Pedro y 1 Juan", "1 Pedro, 2 Pedro y 1 Juan"], ans: 0 },
    { id: "m_038", cat: "Estructura Bíblica", q: "¿Qué libros proféticos menores tienen exactamente 3 capítulos cada uno?", options: ["Joel, Nahúm, Habacuc y Sofonías", "Oseas, Joel, Amós y Jonás", "Hageo, Malaquías, Nahúm y Abdías", "Jonás, Miqueas, Habacuc y Sofonías"], ans: 0 },
    { id: "m_039", cat: "Estructura Bíblica", q: "¿Cuántos capítulos suman en total los cuatro Evangelios (Mateo, Marcos, Lucas y Juan)?", options: ["80 capítulos", "89 capítulos", "94 capítulos", "78 capítulos"], ans: 1 },
    { id: "m_040", cat: "Estructura Bíblica", q: "¿Cuántos capítulos suman en total las 13 epístolas paulinas (de Romanos a Filemón)?", options: ["75 capítulos", "87 capítulos", "92 capítulos", "100 capítulos"], ans: 1 },
    { id: "m_041", cat: "Estructura Bíblica", q: "¿Qué dos libros del Nuevo Testamento tienen exactamente 13 capítulos cada uno?", options: ["2 Corintios y Hebreos", "Romanos y Hebreos", "Gálatas y Efesios", "1 Corintios y Apocalipsis"], ans: 0 },
    { id: "m_042", cat: "7 Fiestas de 3 Tiempos", q: "En la estructura de las 7 fiestas de 3 tiempos, ¿qué fiestas pertenecen al primer tiempo (mes primero)?", options: ["Pascua, Panes sin Levadura y Primicias (Resurrección)", "Pentecostés, Trompetas y Expiación", "Pascua, Pentecostés y Tabernáculos", "Trompetas, Expiación y Tabernáculos"], ans: 0 },
    { id: "m_043", cat: "7 Fiestas de 3 Tiempos", q: "¿Cuál es la fiesta que forma el segundo tiempo de las 7 fiestas de 3 tiempos?", options: ["La Fiesta de las Trompetas", "La Fiesta de las Semanas (Pentecostés)", "El Día de Expiación", "La Fiesta de los Tabernáculos"], ans: 1 },
    { id: "m_044", cat: "7 Fiestas de 3 Tiempos", q: "¿Qué tres fiestas pertenecen al tercer tiempo (mes séptimo sagrado)?", options: ["Trompetas, Día de Expiación y Tabernáculos", "Pascua, Primicias y Pentecostés", "Panes sin Levadura, Expiación y Tabernáculos", "Pentecostés, Trompetas y Tabernáculos"], ans: 0 },
    { id: "m_045", cat: "Estructura Bíblica", q: "¿Qué libro del Antiguo Testamento relata el regreso de los exiliados justo antes de Nehemías?", options: ["Ester", "2 Crónicas", "Esdras", "Hageo"], ans: 2 },
    { id: "m_046", cat: "Estructura Bíblica", q: "¿Cuántos capítulos tienen Oseas y Zacarías respectivamente?", options: ["14 capítulos cada uno", "12 capítulos cada uno", "14 y 12 capítulos", "12 y 14 capítulos"], ans: 0 },
    { id: "m_047", cat: "Estructura Bíblica", q: "¿Cuál es el único Evangelio que incluye el discurso del aposento alto (capítulos 13 al 17) con el lavamiento de pies?", options: ["Mateo", "Marcos", "Lucas", "Juan"], ans: 3 },
    { id: "m_048", cat: "Estructura Bíblica", q: "¿Cuántos capítulos suman los 12 Libros Históricos del Antiguo Testamento (de Josué a Ester)?", options: ["210 capítulos", "249 capítulos", "260 capítulos", "198 capítulos"], ans: 1 },
    { id: "m_049", cat: "Estructura Bíblica", q: "¿Qué dos libros históricos están divididos en '1' y '2' después de 2 Reyes?", options: ["1 y 2 Samuel", "1 y 2 Crónicas", "Esdras y Nehemías", "1 y 2 Macabeos"], ans: 1 },
    { id: "m_050", cat: "Estructura Bíblica", q: "¿Cuántos versículos tiene el Salmo 119, el capítulo más extenso de la Biblia?", options: ["150 versículos", "176 versículos", "160 versículos", "120 versículos"], ans: 1 },
    { id: "m_051", cat: "Estructura Bíblica", q: "¿Qué libros integran las llamadas 'Epístolas de la Prisión' escritas por Pablo?", options: ["Efesios, Filipenses, Colosenses y Filemón", "Romanos, Gálatas, 1 Corintios y Tito", "1 Tesalonicenses, 2 Tesalonicenses, 1 Timoteo y 2 Timoteo", "Hebreos, Santiago, 1 Pedro y Judas"], ans: 0 },
    { id: "m_052", cat: "Estructura Bíblica", q: "¿Qué libros del Nuevo Testamento conforman los Evangelios Sinópticos?", options: ["Mateo, Marcos y Lucas", "Marcos, Lucas y Juan", "Mateo, Lucas y Juan", "Mateo, Marcos y Juan"], ans: 0 },
    { id: "m_053", cat: "Estructura Bíblica", q: "¿Cuál de los cuatro Evangelios NO pertenece a los sinópticos?", options: ["Mateo", "Marcos", "Lucas", "Juan"], ans: 3 },
    { id: "m_054", cat: "Estructura Bíblica", q: "¿Qué libro fue escrito por el mismo autor humano que el Evangelio de Lucas?", options: ["Romanos", "Hechos de los Apóstoles", "Hebreos", "1 Pedro"], ans: 1 },
    { id: "m_055", cat: "Estructura Bíblica", q: "¿Cuáles dos libros del Antiguo Testamento están redactados parcialmente en arameo además de hebreo?", options: ["Esdras y Daniel", "Génesis y Éxodo", "Salmos y Proverbios", "Rut y Ester"], ans: 0 },
    { id: "m_056", cat: "Estructura Bíblica", q: "¿Qué libro del Antiguo Testamento NO menciona explícitamente el nombre de Dios ('Jehová' o 'Dios')?", options: ["Rut", "Ester", "Eclesiastés", "Nehemías"], ans: 1 },
    { id: "m_057", cat: "Estructura Bíblica", q: "¿Cuántos años abarca aproximadamente el período de silencio intertestamentario entre Malaquías y Mateo?", options: ["100 años", "400 años", "70 años", "700 años"], ans: 1 },
    { id: "m_058", cat: "Estructura Bíblica", q: "¿Qué profetas ejercieron su ministerio después del regreso del cautiverio babilónico (posexílicos)?", options: ["Hageo, Zacarías y Malaquías", "Isaías, Jeremías y Oseas", "Amós, Joel y Abdías", "Nahúm, Habacuc y Sofonías"], ans: 0 },
    { id: "m_059", cat: "Estructura Bíblica", q: "¿Qué dos libros históricos narran la historia paralela de los reyes de Judá e Israel después de 1 y 2 Reyes?", options: ["1 y 2 Samuel", "1 y 2 Crónicas", "Esdras y Nehemías", "Josué y Jueces"], ans: 1 },
    { id: "m_060", cat: "Estructura Bíblica", q: "¿En qué capítulo de Éxodo se encuentran por primera vez los Diez Mandamientos?", options: ["Éxodo 12", "Éxodo 20", "Éxodo 32", "Éxodo 40"], ans: 1 },
    { id: "m_061", cat: "Estructura Bíblica", q: "¿En qué capítulo de Deuteronomio se repiten los Diez Mandamientos?", options: ["Deuteronomio 1", "Deuteronomio 5", "Deuteronomio 18", "Deuteronomio 28"], ans: 1 },
    { id: "m_062", cat: "Estructura Bíblica", q: "¿Qué capítulo de Isaías contiene la profecía del Siervo Sufriente leída por el etíope en Hechos 8?", options: ["Isaías 40", "Isaías 53", "Isaías 61", "Isaías 9"], ans: 1 },
    { id: "m_063", cat: "Estructura Bíblica", q: "¿En qué capítulo de 1 Corintios desarrolla Pablo la doctrina de la resurrección de los muertos?", options: ["1 Corintios 11", "1 Corintios 13", "1 Corintios 15", "1 Corintios 8"], ans: 2 },
    { id: "m_064", cat: "Estructura Bíblica", q: "¿Qué capítulo de 1 Corintios es conocido como la preeminencia del amor?", options: ["1 Corintios 12", "1 Corintios 13", "1 Corintios 14", "1 Corintios 16"], ans: 1 },
    { id: "m_065", cat: "Estructura Bíblica", q: "¿Qué capítulo de Hebreos reúne la lista de los héroes de la fe desde Abel hasta los profetas?", options: ["Hebreos 7", "Hebreos 9", "Hebreos 11", "Hebreos 13"], ans: 2 },
    { id: "m_066", cat: "Estructura Bíblica", q: "¿En qué capítulos de Génesis se relata el pacto de la circuncisión con Abraham y la destrucción de Sodoma?", options: ["Génesis 12 y 15", "Génesis 17 y 19", "Génesis 22 y 24", "Génesis 11 y 14"], ans: 1 },
    { id: "m_067", cat: "Estructura Bíblica", q: "¿En qué capítulos de Apocalipsis aparecen las cartas a las siete iglesias de Asia?", options: ["Apocalipsis 1", "Apocalipsis 2 y 3", "Apocalipsis 4 y 5", "Apocalipsis 6 y 7"], ans: 1 },
    { id: "m_068", cat: "Estructura Bíblica", q: "¿Cuál es el orden correcto de las siete iglesias mencionadas en Apocalipsis 2 y 3?", options: ["Éfeso, Esmirna, Pérgamo, Tiatira, Sardis, Filadelfia, Laodicea", "Éfeso, Pérgamo, Esmirna, Sardis, Tiatira, Laodicea, Filadelfia", "Esmirna, Éfeso, Tiatira, Pérgamo, Filadelfia, Sardis, Laodicea", "Laodicea, Filadelfia, Sardis, Tiatira, Pérgamo, Esmirna, Éfeso"], ans: 0 },
    { id: "m_069", cat: "Estructura Bíblica", q: "¿En qué libro y capítulo se narra la institución de la Pascua antes del éxodo de Egipto?", options: ["Éxodo 12", "Levítico 16", "Números 9", "Deuteronomio 16"], ans: 0 },
    { id: "m_070", cat: "Estructura Bíblica", q: "¿Qué capítulo de Levítico describe detalladamente el ritual anual del Día de Expiación (Yom Kipur)?", options: ["Levítico 11", "Levítico 16", "Levítico 19", "Levítico 25"], ans: 1 },
    { id: "m_071", cat: "Estructura Bíblica", q: "¿En qué capítulo de Levítico se listan los animales limpios e inmundos para comer?", options: ["Levítico 7", "Levítico 11", "Levítico 18", "Levítico 23"], ans: 1 },
    { id: "m_072", cat: "Estructura Bíblica", q: "¿Cuántos capítulos tiene la primera sección de Isaías (1–39) y cuántos la segunda (40–66)?", options: ["39 y 27 capítulos", "30 y 36 capítulos", "40 y 26 capítulos", "33 y 33 capítulos"], ans: 0 },
    { id: "m_073", cat: "Estructura Bíblica", q: "¿Cuántos poemas acrósticos o capítulos alfabéticos componen el libro de Lamentaciones?", options: ["3 capítulos", "5 capítulos", "7 capítulos", "12 capítulos"], ans: 1 },
    { id: "m_074", cat: "Estructura Bíblica", q: "¿Cuántos capítulos tiene la epístola de Gálatas y cuántos Efesios?", options: ["6 capítulos cada una", "4 capítulos cada una", "5 capítulos cada una", "6 y 4 capítulos"], ans: 0 },
    { id: "m_075", cat: "Estructura Bíblica", q: "¿Cuántos capítulos tiene la epístola a los Filipenses y cuántos a los Colosenses?", options: ["4 capítulos cada una", "6 y 4 capítulos", "5 y 3 capítulos", "4 y 6 capítulos"], ans: 0 },
    { id: "m_076", cat: "Estructura Bíblica", q: "¿Dónde se ubican las dos epístolas del apóstol Pedro en el orden del Nuevo Testamento?", options: ["Después de Santiago y antes de 1 Juan", "Antes de Hebreos", "Después de Judas", "Entre Tito y Filemón"], ans: 0 },
    { id: "m_077", cat: "Estructura Bíblica", q: "¿Qué libro de la Biblia termina con: 'En aquellos días no había rey en Israel; cada uno hacía lo que bien le parecía'?", options: ["Josué", "Jueces", "Rut", "1 Samuel"], ans: 1 },
    { id: "m_078", cat: "Estructura Bíblica", q: "¿Qué libro del Antiguo Testamento termina con el decreto de Ciro rey de Persia para reedificar la casa de Jehová?", options: ["2 Reyes", "2 Crónicas", "Daniel", "Ester"], ans: 1 },
    { id: "m_079", cat: "Estructura Bíblica", q: "¿Qué libro y capítulo del Nuevo Testamento contiene el relato del derramamiento del Espíritu Santo en Pentecostés?", options: ["Lucas 2", "Hechos 2", "Romanos 2", "1 Corintios 2"], ans: 1 },
    { id: "m_080", cat: "Estructura Bíblica", q: "¿En qué capítulo de Hechos se relata la conversión de Saulo camino a Damasco por primera vez?", options: ["Hechos 7", "Hechos 9", "Hechos 13", "Hechos 15"], ans: 1 },
    { id: "m_081", cat: "Estructura Bíblica", q: "¿En qué capítulo de Hechos se celebra el Concilio de Jerusalén?", options: ["Hechos 10", "Hechos 15", "Hechos 18", "Hechos 21"], ans: 1 },
    { id: "m_082", cat: "Estructura Bíblica", q: "¿Qué libros de los Evangelios incluyen una genealogía de Jesús?", options: ["Mateo (cap. 1) y Lucas (cap. 3)", "Marcos (cap. 1) y Juan (cap. 1)", "Mateo (cap. 1) y Juan (cap. 1)", "Lucas (cap. 1) y Marcos (cap. 2)"], ans: 0 },
    { id: "m_083", cat: "Estructura Bíblica", q: "¿Qué capítulos de Mateo contienen el Sermón del Monte?", options: ["Mateo 5 al 7", "Mateo 10 al 12", "Mateo 13 al 15", "Mateo 24 al 25"], ans: 0 },
    { id: "m_084", cat: "Estructura Bíblica", q: "¿Qué capítulos de Mateo recogen el discurso profético del Monte de los Olivos sobre las señales del fin?", options: ["Mateo 5 y 6", "Mateo 13", "Mateo 24 y 25", "Mateo 26 y 27"], ans: 2 },
    { id: "m_085", cat: "Estructura Bíblica", q: "¿En qué capítulo de Ezequiel se halla la visión del valle de los huesos secos?", options: ["Ezequiel 1", "Ezequiel 28", "Ezequiel 37", "Ezequiel 47"], ans: 2 },
    { id: "m_086", cat: "Estructura Bíblica", q: "¿Cómo se divide estructuralmente el libro de Daniel entre relatos históricos y visiones proféticas?", options: ["Capítulos 1–6 históricos y 7–12 visiones", "Capítulos 1–4 históricos y 5–12 visiones", "Capítulos 1–8 históricos y 9–12 visiones", "Capítulos 1–3 históricos y 4–12 visiones"], ans: 0 },
    { id: "m_087", cat: "Estructura Bíblica", q: "¿Qué capítulo de Daniel contiene la profecía de las setenta semanas?", options: ["Daniel 2", "Daniel 7", "Daniel 9", "Daniel 11"], ans: 2 },
    { id: "m_088", cat: "Estructura Bíblica", q: "¿En qué capítulos de Apocalipsis se describen las siete trompetas?", options: ["Apocalipsis 2 y 3", "Apocalipsis 8, 9 y 11", "Apocalipsis 15 y 16", "Apocalipsis 21 y 22"], ans: 1 },
    { id: "m_089", cat: "Estructura Bíblica", q: "¿En qué capítulos de Apocalipsis se derraman las siete copas de la ira de Dios?", options: ["Apocalipsis 6", "Apocalipsis 12", "Apocalipsis 15 y 16", "Apocalipsis 19"], ans: 2 },
    { id: "m_090", cat: "Estructura Bíblica", q: "¿En qué orden ocurren los tres grupos de siete juicios en Apocalipsis?", options: ["Sellos, Trompetas y Copas", "Trompetas, Sellos y Copas", "Copas, Sellos y Trompetas", "Sellos, Copas y Trompetas"], ans: 0 },
    { id: "m_091", cat: "Estructura Bíblica", q: "¿Qué libro de la Biblia tiene más versículos después de Salmos?", options: ["Génesis (1.533)", "Jeremías (1.364)", "Isaías (1.292)", "Éxodo (1.213)"], ans: 0 },
    { id: "m_092", cat: "Estructura Bíblica", q: "¿Qué libro del Nuevo Testamento tiene más versículos?", options: ["Mateo (1.071)", "Lucas (1.151)", "Hechos (1.007)", "Juan (879)"], ans: 1 },
    { id: "m_093", cat: "Estructura Bíblica", q: "¿Qué libro tiene menos versículos en todo el Nuevo Testamento?", options: ["Judas", "Filemón", "2 Juan", "3 Juan"], ans: 2 },
    { id: "m_094", cat: "Estructura Bíblica", q: "¿Qué tres salmos consecutivos forman la trilogía del Pastor sufriente, Pastor presente y Rey de gloria?", options: ["Salmos 22, 23 y 24", "Salmos 1, 2 y 3", "Salmos 90, 91 y 92", "Salmos 119, 120 y 121"], ans: 0 },
    { id: "m_095", cat: "Estructura Bíblica", q: "¿Cómo se titulan los Salmos 120 al 134 en la Reina Valera 1960?", options: ["Cántico gradual", "Salmo de Asaf", "Masquil de David", "Alabanza de Aleluya"], ans: 0 },
    { id: "m_096", cat: "Estructura Bíblica", q: "¿Qué capítulos de Romanos forman la sección sobre Israel y el remanente elegido?", options: ["Romanos 1 al 3", "Romanos 6 al 8", "Romanos 9 al 11", "Romanos 12 al 16"], ans: 2 },
    { id: "m_097", cat: "Estructura Bíblica", q: "¿En qué capítulos de Génesis se narra la historia de José en Egipto hasta su muerte?", options: ["Génesis 12 al 25", "Génesis 26 al 36", "Génesis 37 al 50", "Génesis 1 al 11"], ans: 2 },
    { id: "m_098", cat: "Estructura Bíblica", q: "¿Qué capítulo de Nehemías narra la lectura pública de la ley por Esdras y la celebración de la fiesta de los Tabernáculos?", options: ["Nehemías 1", "Nehemías 4", "Nehemías 8", "Nehemías 13"], ans: 2 },
    { id: "m_099", cat: "Estructura Bíblica", q: "¿Cuál es el último libro de la sección de Epístolas Generales antes de Apocalipsis?", options: ["3 Juan", "2 Pedro", "Judas", "Hebreos"], ans: 2 },
    { id: "m_100", cat: "Estructura Bíblica", q: "¿Qué versículo abre la Biblia (Génesis 1:1) y qué versículo la cierra (Apocalipsis 22:21)?", options: ["'En el principio creó Dios los cielos y la tierra' / 'La gracia de nuestro Señor Jesucristo sea con todos vosotros. Amén.'", "'Sea la luz' / 'Ven, Señor Jesús'", "'En el principio era el Verbo' / 'Ciertamente vengo en breve'", "'Jehová es mi pastor' / 'Gloria a Dios en las alturas'"], ans: 0 }
  ];

  const BOOKS = [
    ["Génesis", 50, "Pentateuco"], ["Éxodo", 40, "Pentateuco"], ["Levítico", 27, "Pentateuco"], ["Números", 36, "Pentateuco"], ["Deuteronomio", 34, "Pentateuco"],
    ["Josué", 24, "Libros Históricos (AT)"], ["Jueces", 21, "Libros Históricos (AT)"], ["Rut", 4, "Libros Históricos (AT)"], ["1 Samuel", 31, "Libros Históricos (AT)"], ["2 Samuel", 24, "Libros Históricos (AT)"], ["1 Reyes", 22, "Libros Históricos (AT)"], ["2 Reyes", 25, "Libros Históricos (AT)"], ["1 Crónicas", 29, "Libros Históricos (AT)"], ["2 Crónicas", 36, "Libros Históricos (AT)"], ["Esdras", 10, "Libros Históricos (AT)"], ["Nehemías", 13, "Libros Históricos (AT)"], ["Ester", 10, "Libros Históricos (AT)"],
    ["Job", 42, "Libros Poéticos y de Sabiduría"], ["Salmos", 150, "Libros Poéticos y de Sabiduría"], ["Proverbios", 31, "Libros Poéticos y de Sabiduría"], ["Eclesiastés", 12, "Libros Poéticos y de Sabiduría"], ["Cantares", 8, "Libros Poéticos y de Sabiduría"],
    ["Isaías", 66, "Profetas Mayores"], ["Jeremías", 52, "Profetas Mayores"], ["Lamentaciones", 5, "Profetas Mayores"], ["Ezequiel", 48, "Profetas Mayores"], ["Daniel", 12, "Profetas Mayores"],
    ["Oseas", 14, "Profetas Menores"], ["Joel", 3, "Profetas Menores"], ["Amós", 9, "Profetas Menores"], ["Abdías", 1, "Profetas Menores"], ["Jonás", 4, "Profetas Menores"], ["Miqueas", 7, "Profetas Menores"], ["Nahúm", 3, "Profetas Menores"], ["Habacuc", 3, "Profetas Menores"], ["Sofonías", 3, "Profetas Menores"], ["Hageo", 2, "Profetas Menores"], ["Zacarías", 14, "Profetas Menores"], ["Malaquías", 4, "Profetas Menores"],
    ["Mateo", 28, "Evangelios"], ["Marcos", 16, "Evangelios"], ["Lucas", 24, "Evangelios"], ["Juan", 21, "Evangelios"],
    ["Hechos", 28, "Libro Histórico del NT"],
    ["Romanos", 16, "Epístolas Paulinas"], ["1 Corintios", 16, "Epístolas Paulinas"], ["2 Corintios", 13, "Epístolas Paulinas"], ["Gálatas", 6, "Epístolas Paulinas"], ["Efesios", 6, "Epístolas Paulinas"], ["Filipenses", 4, "Epístolas Paulinas"], ["Colosenses", 4, "Epístolas Paulinas"], ["1 Tesalonicenses", 5, "Epístolas Paulinas"], ["2 Tesalonicenses", 3, "Epístolas Paulinas"], ["1 Timoteo", 6, "Epístolas Paulinas"], ["2 Timoteo", 4, "Epístolas Paulinas"], ["Tito", 3, "Epístolas Paulinas"], ["Filemón", 1, "Epístolas Paulinas"],
    ["Hebreos", 13, "OmitirDiv"],
    ["Santiago", 5, "Epístolas Generales"], ["1 Pedro", 5, "Epístolas Generales"], ["2 Pedro", 3, "Epístolas Generales"], ["1 Juan", 5, "Epístolas Generales"], ["2 Juan", 1, "Epístolas Generales"], ["3 Juan", 1, "Epístolas Generales"], ["Judas", 1, "Epístolas Generales"],
    ["Apocalipsis", 22, "Libro Profético del NT"]
  ];

  const CH_POOL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 16, 21, 22, 24, 25, 27, 28, 29, 31, 34, 36, 40, 42, 48, 50, 52, 66, 150];
  const DIVS = ["Pentateuco", "Libros Históricos (AT)", "Libros Poéticos y de Sabiduría", "Profetas Mayores", "Profetas Menores", "Evangelios", "Libro Histórico del NT", "Epístolas Paulinas", "Epístolas Generales", "Libro Profético del NT"];

  function numDist(correct, seed) {
    const out = [];
    let idx = (seed * 7) % CH_POOL.length;
    while (out.length < 3) {
      const val = CH_POOL[idx % CH_POOL.length];
      if (val !== correct && !out.includes(val)) out.push(val);
      idx += 3;
    }
    return out;
  }

  function bookDist(cIdx, exIdx, seed) {
    const out = [];
    let idx = (seed * 11) % BOOKS.length;
    while (out.length < 3) {
      const p = idx % BOOKS.length;
      if (p !== cIdx && p !== exIdx && !out.includes(BOOKS[p][0])) out.push(BOOKS[p][0]);
      idx += 5;
    }
    return out;
  }

  const GENERATED = [];
  // 1) Capítulos (66)
  BOOKS.forEach(([name, ch], i) => {
    const d = numDist(ch, i + 1);
    GENERATED.push({
      id: `gm_cap_${i + 1}`, cat: "Estructura Bíblica (Capítulos)",
      q: `¿Cuántos capítulos tiene el libro de ${name}?`,
      options: [`${ch} ${ch === 1 ? "capítulo" : "capítulos"}`, `${d[0]} ${d[0] === 1 ? "capítulo" : "capítulos"}`, `${d[1]} ${d[1] === 1 ? "capítulo" : "capítulos"}`, `${d[2]} ${d[2] === 1 ? "capítulo" : "capítulos"}`],
      ans: 0
    });
  });
  // 2) Libro siguiente (65)
  BOOKS.forEach(([name], i) => {
    if (i < BOOKS.length - 1) {
      const d = bookDist(i + 1, i, i + 17);
      GENERATED.push({ id: `gm_next_${i + 1}`, cat: "Estructura Bíblica (Orden)", q: `En RV1960, ¿qué libro sigue inmediatamente después de ${name}?`, options: [BOOKS[i + 1][0], d[0], d[1], d[2]], ans: 0 });
    }
  });
  // 3) Libro anterior (65)
  BOOKS.forEach(([name], i) => {
    if (i > 0) {
      const d = bookDist(i - 1, i, i + 31);
      GENERATED.push({ id: `gm_prev_${i + 1}`, cat: "Estructura Bíblica (Orden)", q: `En RV1960, ¿qué libro se encuentra inmediatamente antes de ${name}?`, options: [BOOKS[i - 1][0], d[0], d[1], d[2]], ans: 0 });
    }
  });
  // 4) División literaria (65)
  BOOKS.forEach(([name, , div], i) => {
    if (div !== "OmitirDiv") {
      const d = [];
      let idx = (i * 3) % DIVS.length;
      while (d.length < 3) {
        const dn = DIVS[idx % DIVS.length];
        if (dn !== div && !d.includes(dn)) d.push(dn);
        idx += 2;
      }
      GENERATED.push({ id: `gm_div_${i + 1}`, cat: "Estructura Bíblica (Divisiones)", q: `¿A qué clasificación bíblica pertenece el libro de ${name}?`, options: [div, d[0], d[1], d[2]], ans: 0 });
    }
  });
  // 5) Posición del 1 al 66 (66)
  BOOKS.forEach(([name], i) => {
    GENERATED.push({
      id: `gm_pos_${i + 1}`, cat: "Estructura Bíblica (Posición)",
      q: `Dentro de los 66 libros de la Biblia, ¿qué número de lugar ocupa ${name}?`,
      options: [`Libro N° ${i + 1}`, `Libro N° ${((i + 4) % 66) + 1}`, `Libro N° ${((i + 13) % 66) + 1}`, `Libro N° ${((i + 29) % 66) + 1}`],
      ans: 0
    });
  });
  // 6) Dos lugares después (64)
  BOOKS.forEach(([name], i) => {
    if (i < BOOKS.length - 2) {
      const d = bookDist(i + 2, i, i + 43);
      GENERATED.push({ id: `gm_two_${i + 1}`, cat: "Estructura Bíblica (Secuencia)", q: `¿Qué libro está ubicado exactamente dos lugares después de ${name}?`, options: [BOOKS[i + 2][0], d[0], d[1], d[2]], ans: 0 });
    }
  });
  // 7) Dos lugares antes (primeros 9 libros tras Rut para completar exactamente 500)
  for (let i = 2; i <= 10; i++) {
    const d = bookDist(i - 2, i, i + 59);
    GENERATED.push({ id: `gm_twoprev_${i + 1}`, cat: "Estructura Bíblica (Secuencia)", q: `¿Qué libro está ubicado exactamente dos lugares antes de ${BOOKS[i][0]}?`, options: [BOOKS[i - 2][0], d[0], d[1], d[2]], ans: 0 });
  }

  window.QUESTIONS_MAESTRO = [...MANUAL_MAESTRO, ...GENERATED]; // Exactamente 500 preguntas
})();