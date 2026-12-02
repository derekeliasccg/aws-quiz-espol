// Preguntas del juego. Edita este archivo para cambiar el contenido.
// Cada pregunta: scenario (texto), options (exactamente 4), correctIndex (0 a 3), explanation (una frase).
// El orden de las opciones es fijo: no se mezcla.
window.QUESTIONS = [
  {
    scenario: "Tu club quiere publicar las fotos del evento para que cualquiera las descargue, y necesitas guardar miles de archivos sin administrar discos. ¿Qué servicio eliges?",
    options: ["Amazon S3", "Amazon RDS", "AWS Lambda", "Amazon CloudWatch"],
    correctIndex: 0,
    explanation: "Amazon S3 es almacenamiento de objetos casi ilimitado, ideal para fotos y archivos estáticos."
  },
  {
    scenario: "Cada vez que alguien sube una foto a tu bucket, quieres generar una miniatura automáticamente, sin mantener ningún servidor encendido. ¿Qué usas?",
    options: ["Amazon EC2", "AWS Lambda", "Amazon DynamoDB", "AWS IAM"],
    correctIndex: 1,
    explanation: "AWS Lambda ejecuta tu código en respuesta a eventos y solo pagas por el tiempo de ejecución."
  },
  {
    scenario: "Debes ejecutar una aplicación antigua que exige un sistema operativo específico y acceso completo al servidor. ¿Qué servicio encaja mejor?",
    options: ["Amazon S3", "AWS Lambda", "Amazon CloudWatch", "Amazon EC2"],
    correctIndex: 3,
    explanation: "Amazon EC2 te da una máquina virtual donde controlas el sistema operativo y el software instalado."
  },
  {
    scenario: "Tu juego móvil guarda el perfil de millones de jugadores y necesita lecturas en milisegundos con tráfico que sube y baja mucho. ¿Qué base de datos eliges?",
    options: ["Amazon DynamoDB", "Amazon S3", "Amazon EC2", "AWS IAM"],
    correctIndex: 0,
    explanation: "Amazon DynamoDB es una base de datos NoSQL administrada con latencia de milisegundos que escala automáticamente."
  },
  {
    scenario: "Tu API empieza a fallar de madrugada y quieres recibir una alerta cuando los errores superen un límite, además de revisar los logs. ¿Qué servicio usas?",
    options: ["Amazon RDS", "Amazon S3", "Amazon CloudWatch", "AWS Lambda"],
    correctIndex: 2,
    explanation: "Amazon CloudWatch recopila métricas y logs y permite crear alarmas que te avisan de problemas."
  },
  {
    scenario: "Tu sistema de notas de la facultad tiene tablas relacionadas (estudiantes, materias, matrículas) y necesita consultas SQL con joins. ¿Qué servicio eliges?",
    options: ["Amazon S3", "Amazon RDS", "Amazon CloudWatch", "AWS Lambda"],
    correctIndex: 1,
    explanation: "Amazon RDS ofrece bases de datos relacionales administradas, como MySQL o PostgreSQL, que soportan SQL y joins."
  },
  {
    scenario: "Quieres que un compañero pueda leer un bucket de S3 pero no borrar nada ni tocar otros servicios. ¿Con qué servicio defines esos permisos?",
    options: ["Amazon EC2", "Amazon DynamoDB", "Amazon CloudWatch", "AWS IAM"],
    correctIndex: 3,
    explanation: "AWS IAM controla quién puede hacer qué en tu cuenta mediante usuarios, roles y políticas de mínimo privilegio."
  },
  {
    scenario: "Tienes un proceso de análisis de datos que corre sin parar durante 3 horas seguidas. ¿Dónde lo ejecutas?",
    options: ["AWS Lambda, porque no hay servidores", "Amazon EC2, porque Lambda limita cada ejecución a 15 minutos", "Amazon CloudWatch, porque monitorea todo", "AWS IAM, porque controla los permisos"],
    correctIndex: 1,
    explanation: "Una ejecución de Lambda dura como máximo 15 minutos, así que un proceso de 3 horas corre mejor en una instancia EC2."
  }
];
