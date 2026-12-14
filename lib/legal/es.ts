import { OPERADOR, type Documento } from "./documentos";

/**
 * Termos e política em espanhol — **tradução de referência** (decisão do
 * Otávio, 05/10). A página avisa no topo que a versão que vale é a em
 * português. Segue `termos.ts` e `privacidade.ts` seção por seção, com as
 * mesmas âncoras: mudou lá, muda aqui.
 */
export const TERMOS_ES: Documento = {
  slug: "termos",
  titulo: "Términos de uso",
  resumo: "Las reglas de la red: lo que publicas, quién lo ve, cómo funcionan los puntos y de quién es cada responsabilidad.",
  secoes: [
    {
      titulo: "Qué es Reps Club",
      paragrafos: [
        "Un diario de entrenamiento con desafíos. Registras el entrenamiento que hiciste — la foto o el video, los ejercicios, las series —, sigues a quien entrena contigo, das me gusta, comentas y creas grupos de desafío — abiertos o cerrados — para desafiar a tu grupo. Cada día entrenado y registrado suma puntos.",
        `Quien opera el servicio es ${OPERADOR.nome}. Para hablar con nosotros: ${OPERADOR.contato}.`,
      ],
    },
    {
      titulo: "Reps Club no orienta entrenamientos",
      paragrafos: [
        "**No somos un servicio de salud.** No damos orientación médica, nutricional ni de entrenamiento. Lo que aparece aquí es el registro de lo que cada persona dice que hizo, no una recomendación: el entrenamiento de otra persona no es el tuyo.",
        "Antes de empezar o cambiar un programa de ejercicios, consulta a un médico y, si puedes, a un profesional de educación física. Si sientes dolor, mareo o algo fuera de lo común, detente.",
      ],
    },
    {
      titulo: "Tu cuenta",
      paragrafos: [
        "Cualquier persona de 18 años o más crea su propia cuenta, con correo, contraseña y un @usuario.",
        "La contraseña es tuya y no se presta. Si sospechas que alguien accedió a tu cuenta, cambia la contraseña y avísanos.",
        "El @usuario es tu dirección en la red. No uses el nombre o la marca de otra persona o empresa para hacerte pasar por ella.",
      ],
    },
    {
      titulo: "Lo que publicas",
      paragrafos: [
        "**Tú eliges dónde aparece cada registro.** En tu perfil, lo ve cualquier persona con cuenta en Reps Club — o solo tus amigos (a quien sigues y te sigue de vuelta), si tu cuenta es privada. En un grupo, los miembros del grupo. Puedes marcar los dos. Tu perfil (nombre, @, bio y foto) lo ve todo el que tiene cuenta. Registra solo lo que aceptas que esas personas vean.",
        "Quien está en un grupo contigo ve lo que registras en él, incluso si después sale o lo eliminan — lo ya registrado queda en el grupo hasta que lo borres.",
        "El contenido sigue siendo tuyo. Nos das permiso para guardar y mostrar las fotos y los videos en la red, y reducir el tamaño de las fotos para exhibirlas, y solo para eso. Si lo borras, sale de la red.",
        "No publiques: fotos o videos de otra persona sin su autorización, desnudez, contenido sexual, violencia, odio, acoso, publicidad engañosa ni nada ilegal. Quitamos lo que no respete esto, y podemos suspender la cuenta de quien insista.",
      ],
    },
    {
      titulo: "Puntos",
      paragrafos: [
        "Los puntos registran tu constancia. Hoy: **10 puntos por cada día entrenado y publicado con foto o video, y 5 más cuando la publicación lista los ejercicios**. Cuenta una publicación por día. Si borras la publicación, sus puntos salen del saldo.",
        "**Desafíos:** el ranking de un grupo suma los puntos de los registros hechos en él, entre el inicio y el fin del desafío, con la misma regla — un día cuenta una vez. Quien crea el grupo elige las fechas, el nombre, la foto y si es abierto (cualquiera entra desde la búsqueda) o cerrado (quien lo encuentra pide entrar, y quien lo creó acepta o rechaza); cambia el enlace de invitación, elimina miembros y puede borrar el grupo. El nombre, la foto y el tipo del grupo aparecen en la búsqueda para toda la red: elige un nombre y una foto que todos puedan ver. Los desafíos no tienen premio de Reps Club; lo que acuerden los miembros queda entre ellos.",
        "**Los puntos no son dinero.** No se compran, no se venden, no se transfieren a otra persona y no se cambian por dinero. Hoy el saldo no compra nada.",
        "Cuando los puntos puedan canjearse por productos o descuentos, eso vendrá con un reglamento propio, que dice qué se canjea, por cuánto y hasta cuándo — y se te avisará antes.",
        "Podemos cambiar la regla de puntuación, siempre avisando en la app. **Un entrenamiento inventado, una foto o un video que no es del entrenamiento, una cuenta duplicada o cualquier forma de engañar la puntuación** cancela los puntos ganados así, y puede suspender la cuenta.",
      ],
    },
    {
      titulo: "Apps y relojes conectados",
      paragrafos: [
        "La conexión con otras apps de entrenamiento y con relojes todavía no está disponible. Cuando lo esté, será decisión tuya, se deshará cuando quieras, y el uso de esa app seguirá sus propios términos.",
        "Y nada se publicará solo: un entrenamiento traído de otra app solo aparecerá en la red cuando elijas publicarlo.",
      ],
    },
    {
      titulo: "Lo que no está permitido",
      paragrafos: [
        "Intentar acceder a datos de otras personas o a registros de grupos de los que no formas parte, automatizar cuentas, recolectar datos de la red en masa, sobrecargar el servicio o eludir las protecciones de seguridad y de puntuación.",
      ],
    },
    {
      titulo: "Disponibilidad y responsabilidad",
      paragrafos: [
        "Reps Club está en construcción. Puede quedar fuera de línea, cambiar o perder funciones. Hacemos lo posible para no perder lo que publicaste, pero no prometemos que el servicio sea ininterrumpido.",
        "No respondemos por lo que publican otras personas, ni por lesiones derivadas del entrenamiento — incluido un entrenamiento copiado de otra publicación.",
      ],
    },
    {
      titulo: "Cerrar la cuenta",
      paragrafos: [
        `Puedes borrar cualquier publicación en cualquier momento. Para cerrar la cuenta y borrar todo lo que es tuyo, escribe a ${OPERADOR.contato}: respondemos en hasta 15 días. Los puntos de una cuenta cerrada dejan de existir.`,
      ],
    },
    {
      titulo: "Cambios en estos términos",
      paragrafos: [
        "Si cambiamos algo relevante, avisamos en la app y te pedimos que aceptes de nuevo. La fecha de la versión está al final de esta página.",
        "**Cambió el 14 de diciembre de 2026:** la publicación acepta video, además de foto; el feed muestra también registros de quien no sigues; y los grupos ganaron foto, búsqueda y el tipo abierto o cerrado, con solicitud para entrar.",
        "**Cambió el 13 de diciembre de 2026:** llegaron los grupos de desafío, con ranking por puntos, y la cuenta privada. Cada registro aparece donde tú elijas.",
        "**Cambió el 29 de noviembre de 2026:** Reps Club dejó de ser una herramienta de entrenador y alumno y se convirtió en una red social de entrenamiento, con perfil público, seguidores y puntos.",
      ],
    },
    {
      titulo: "Ley y jurisdicción",
      paragrafos: [
        "Estos términos siguen la ley brasileña. Es competente el foro del domicilio de quien usa el servicio, como manda el Código de Defensa del Consumidor de Brasil.",
      ],
    },
  ],
};

export const PRIVACIDADE_ES: Documento = {
  slug: "privacidade",
  titulo: "Política de privacidad",
  resumo: "Lo que Reps Club guarda sobre ti, quién ve cada cosa y cómo borrarlo.",
  secoes: [
    {
      titulo: "Quién cuida tus datos",
      paragrafos: [
        `${OPERADOR.nome} decide qué se hace con los datos de la red (responsable, según la LGPD de Brasil). Para cualquier pedido sobre tus datos: ${OPERADOR.contato}.`,
      ],
    },
    {
      titulo: "Qué guardamos",
      paragrafos: [
        "**Cuenta:** correo y contraseña (la contraseña se guarda cifrada; nadie la lee).",
        "**Perfil:** nombre, @usuario, bio y foto de perfil — los tres últimos, si los completas.",
        "**Publicaciones:** la foto o el video, el título, la descripción, la duración, los ejercicios y las series (repeticiones y peso) y la fecha.",
        "**Red:** a quién sigues y quién te sigue, tus me gusta y tus comentarios, y si tu cuenta es privada.",
        "**Grupos:** los grupos de desafío que creaste o a los que entraste (nombre, foto, fechas, si es abierto o cerrado y miembros), las solicitudes para entrar que hiciste y en qué grupos se hizo cada uno de tus registros.",
        "**Puntos:** el historial de lo que ganaste y de lo que se revirtió.",
      ],
    },
    {
      titulo: "Quién ve cada cosa",
      paragrafos: [
        "**Tu perfil** (nombre, @, bio, foto, cuántos entrenamientos, seguidores y seguidos) lo ve cualquier persona con cuenta en Reps Club, incluso con la cuenta privada. Quien no tiene cuenta no ve nada.",
        "**Los registros de tu perfil**, con los me gusta y los comentarios, los ve cualquier persona con cuenta — o, con la **cuenta privada** activada, solo tus amigos: a quien sigues y te sigue de vuelta. También aparecen en el feed de quien no te sigue — la cuenta privada te saca de ahí.",
        "**El registro hecho en un grupo** lo ven los miembros de ese grupo, y solo ellos si no marcas también el perfil. **El grupo:** el nombre, la foto, las fechas, cuántos miembros tiene, quién lo creó y si es abierto o cerrado aparecen en la búsqueda de grupos para cualquier persona con cuenta. Quiénes son los miembros y el ranking, solo los ven los miembros. Cuando pides entrar a un grupo cerrado, quien lo creó ve tu solicitud.",
        "**Solo tú ves** tu correo y tu saldo e historial de puntos. El ranking de un grupo muestra solo los puntos de los registros hechos en él, dentro de las fechas del desafío.",
        "El bloqueo de personas todavía no existe.",
        "No vendemos ningún dato ni mostramos anuncios.",
      ],
    },
    {
      titulo: "Para qué lo usamos",
      paragrafos: [
        "Para que la red funcione: mostrar lo que publicas a quien puede verlo, armar tu feed con quien sigues y con tus grupos, contar los puntos y armar el ranking de los desafíos. La base legal es la ejecución del contrato que describen estos términos.",
        "No usamos tus datos para entrenar inteligencia artificial ni para perfiles de publicidad.",
      ],
    },
    {
      titulo: "Quién nos ayuda a guardarlo",
      paragrafos: [
        "La base de datos, las fotos y los videos están en Supabase, en servidores en São Paulo. El sitio funciona en Vercel, y los correos de la cuenta (confirmación y recuperación de contraseña) salen por Hostinger. Ellos guardan y transportan los datos por nosotros, y no los usan para nada propio."
      ],
    },
    {
      titulo: "Por cuánto tiempo",
      paragrafos: [
        "Mientras exista tu cuenta. Una publicación borrada sale en el acto, con la foto o el video. El historial de puntos guarda la reversión de una publicación borrada (el número, no la publicación).",
        "Quien sale de un grupo, o es eliminado por quien lo creó, deja de ver el grupo; los registros que ya hizo en él siguen visibles para los miembros hasta que se borren. Un grupo borrado desaparece para todos, y cada registro sigue con quien lo registró.",
        "Cuando la cuenta se cierra, borramos todo lo que es tuyo en hasta 15 días, salvo lo que la ley obligue a conservar.",
      ],
    },
    {
      titulo: "Tus derechos",
      paragrafos: [
        "Puedes ver y corregir tu perfil en cualquier momento, en Perfil → Editar perfil, y borrar cualquier publicación o comentario tuyo.",
        `Para pedir una copia de tus datos, el cierre de la cuenta o cualquier otro derecho de la LGPD, escribe a ${OPERADOR.contato}. Respondemos en hasta 15 días.`,
      ],
    },
    {
      titulo: "Cookies",
      ancora: "cookies",
      paragrafos: [
        "Hoy solo usamos cookies **esenciales**: la de tu sesión (para que sigas conectado), la del idioma que elegiste y la que guarda tu respuesta al aviso de cookies. Ninguna te identifica ante terceros.",
        "Si algún día usamos una herramienta de medición de uso, solo se cargará si la aceptaste en el aviso. Para cambiar tu respuesta, usa el enlace “Cookies” en el pie de la página de inicio.",
      ],
    },
    {
      titulo: "Si te anotaste en la lista del sitio",
      ancora: "contato-pelo-site",
      paragrafos: [
        "Hasta el 29/11/2026 la página de inicio tenía el campo “Entrar en la lista”, para quien todavía no usaba Reps Club. Guardó tu correo y de qué versión de la página viniste — nada más —, y sirve solo para que te escribamos.",
        `Para verlo o borrarlo, escribe a ${OPERADOR.contato}. Lo borramos en hasta 15 días.`,
      ],
    },
    {
      titulo: "Si usaste Reps Club antes del 29/11/2026",
      paragrafos: [
        "Hasta el 29 de noviembre de 2026 Reps Club era una herramienta de entrenador y alumno. Los datos de ese producto (programas, sesiones, reevaluaciones, agenda, anotaciones) ya no aparecen en ninguna pantalla. Se exportan, se guardan en archivo para quien pida una copia y después se borran de la base de datos.",
        `Si quieres la copia, o que los borremos antes, escribe a ${OPERADOR.contato}.`,
      ],
    },
    {
      titulo: "Menores de edad",
      paragrafos: ["Reps Club es para personas de 18 años o más."],
    },
    {
      titulo: "Cambios en esta política",
      paragrafos: [
        "Si cambiamos lo que guardamos, para qué, con quién lo compartimos o por cuánto tiempo, avisamos en la app y te pedimos que aceptes de nuevo. La fecha de la versión está al final de esta página.",
        "**Cambió el 14 de diciembre de 2026:** la publicación acepta video; los registros del perfil aparecen también en el feed de quien no te sigue (la cuenta privada te saca de ahí); y los grupos aparecen en la búsqueda — nombre, foto, fechas, cuántos miembros, quién lo creó y si es abierto o cerrado.",
        "**Cambió el 13 de diciembre de 2026:** llegaron los grupos de desafío y la cuenta privada. Cada registro aparece donde tú elijas — en el perfil y/o en grupos cerrados —, y la cuenta privada muestra los registros del perfil solo a tus amigos.",
        "**Cambió el 29 de noviembre de 2026:** Reps Club se convirtió en una red social de entrenamiento. El perfil y las publicaciones pasan a ser visibles para cualquier persona con cuenta, y se suman los seguidores y los puntos.",
      ],
    },
  ],
};
