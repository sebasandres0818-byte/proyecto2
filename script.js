/* =========================================================================
   1. PUNTITOS ANIMADOS EN EL FONDO (CANVAS)
   ========================================================================= */
const canvas = document.getElementById("particles-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const dotColors = [
  "rgba(108, 99, 255, 0.45)",
  "rgba(255, 107, 157, 0.45)",
  "rgba(46, 196, 182, 0.45)",
  "rgba(255, 159, 104, 0.45)"
];

for (let i = 0; i < 65; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 4 + 1.8,
    dx: (Math.random() - 0.5) * 0.7,
    dy: (Math.random() - 0.5) * 0.7,
    color: dotColors[Math.floor(Math.random() * dotColors.length)]
  });
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const p of particles) {
    p.x += p.dx;
    p.y += p.dy;

    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* =========================================================================
   2. NAVEGACIÓN ENTRE SECCIONES INDEPENDIENTES
   ========================================================================= */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const pageSections = document.querySelectorAll(".page-section");
const navButtons = document.querySelectorAll(".nav-link");

function showSection(sectionId) {
  pageSections.forEach((sec) => {
    sec.classList.toggle("active-section", sec.id === sectionId);
  });

  navButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === sectionId);
  });

  navLinks.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => showSection(btn.dataset.section));
});

document.querySelectorAll("[data-go-section]").forEach((btn) => {
  btn.addEventListener("click", () => showSection(btn.dataset.goSection));
});

/* =========================================================================
   3. RULETA DE CASOS REALES (EDITABLES AQUÍ)
   ========================================================================= */
const realCases = [
  {
    tipo: "Caso Real · Bullying",
    titulo: "Caso de Rick Guayaquil",
    resumen: "Adolescente de 16 años que falleció el 1 de febrero de 2025 tras denunciarse acoso escolar homofóbico constante y hostigamiento en su plantel. Su madre, Roxana Ramos, señaló omisiones pese a reportes previos e impulsó iniciativas legislativas vinculadas al acoso escolar; en mayo de 2026 la Comisión de Protección Integral a Niñas, Niños y Adolescentes de la Asamblea Nacional resolvió iniciar un proceso de fiscalización. Puedes revisar el seguimiento en la nota de la Asamblea Nacional sobre el Caso Rick o el reportaje en Edición 111."
  },
  {
    tipo: "Caso Real · Cyberbullying",
    titulo: "Difusión de fotos y videos en Cuenca",
    resumen: "Una joven universitaria fue acosada y denigrada mediante fotografías y vídeos compartidos en redes sociales, lo que derivó en un intento de suicidio e impulsó una investigación de la Unidad de Delitos Cibernéticos de la Policía Nacional. Puedes revisar el reporte oficial en el Ministerio de Gobierno."
  },
  {
    tipo: "Caso Real · Suplantación",
    titulo: "Fotos Indevidas",
    resumen: "Usaron el celular de un chico para subir fotos intimas de el a las redes sociales."
  },
  {
    tipo: "Bullyng",
    titulo: "Agresión en Unidad Educativa Municipal del sur de Quito",
    resumen: "En mayo de 2026 se difundió un video en redes sociales donde un estudiante intenta meter la cabeza de otro en un inodoro mientras un tercero graba. La Secretaría de Educación del Municipio de Quito activó protocolos y remitió el expediente a la Junta de Resolución de Conflictos."
  }
];

const rouletteTrack = document.getElementById("rouletteTrack");
let currentRouletteIndex = 0;

function renderRoulette() {
  rouletteTrack.innerHTML = "";
  realCases.forEach((item) => {
    const card = document.createElement("div");
    card.className = "roulette-card";
    card.innerHTML = `
      <span class="case-badge">${item.tipo}</span>
      <h3>${item.titulo}</h3>
      <p>${item.resumen}</p>
    `;
    rouletteTrack.appendChild(card);
  });
  updateRoulettePositions();
}

function updateRoulettePositions() {
  const cards = document.querySelectorAll(".roulette-card");
  const total = cards.length;
  cards.forEach((card, i) => {
    card.classList.remove("is-active", "is-prev", "is-next");
    if (i === currentRouletteIndex) {
      card.classList.add("is-active");
    } else if (i === (currentRouletteIndex - 1 + total) % total) {
      card.classList.add("is-prev");
    } else if (i === (currentRouletteIndex + 1) % total) {
      card.classList.add("is-next");
    }
  });
}

document.getElementById("prevCard").addEventListener("click", () => {
  currentRouletteIndex = (currentRouletteIndex - 1 + realCases.length) % realCases.length;
  updateRoulettePositions();
});

document.getElementById("nextCard").addEventListener("click", () => {
  currentRouletteIndex = (currentRouletteIndex + 1) % realCases.length;
  updateRoulettePositions();
});

document.getElementById("spinRoulette").addEventListener("click", () => {
  let spins = 0;
  const maxSpins = 6 + Math.floor(Math.random() * realCases.length);
  const timer = setInterval(() => {
    currentRouletteIndex = (currentRouletteIndex + 1) % realCases.length;
    updateRoulettePositions();
    spins++;
    if (spins >= maxSpins) clearInterval(timer);
  }, 150);
});

renderRoulette();

/* =========================================================================
   4. TEMAS Y 4 CASOS FICTICIOS (CON IMÁGENES Y MODAL)
   ========================================================================= */
const topicsData = [
  {
    id: "bullying",
    tag: "Tema 1",
    titulo: "¿Qué es el Bullying?",
    resumen: "Acoso físico, verbal, psicológico o social repetitivo dentro del entorno escolar.",
    imagen: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
    detalle: `
      <p>El <strong>bullying</strong> es cualquier forma de maltrato intencional y repetitivo entre estudiantes, donde existe un desequilibrio de poder.</p>
      <ul>
        <li><strong>Físico:</strong> golpes, empujones, esconder o dañar pertenencias.</li>
        <li><strong>Verbal:</strong> insultos, apodos ofensivos, humillaciones o burlas.</li>
        <li><strong>Psicológico:</strong> amenazas, intimidación o manipulación emocional.</li>
        <li><strong>Social:</strong> excluir intencionalmente a alguien de grupos o actividades.</li>
      </ul>
    `
  },
  {
    id: "cyberbullying",
    tag: "Tema 2",
    titulo: "¿Qué es el Cyberbullying?",
    resumen: "Acoso realizado mediante celulares, redes sociales, chats y plataformas digitales.",
    imagen: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    detalle: `
      <p>El <strong>cyberbullying</strong> ocurre cuando la tecnología se usa para molestar, amenazar o humillar a otra persona, incluso fuera del horario escolar.</p>
      <ul>
        <li>Difusión de fotos, videos o capturas sin consentimiento.</li>
        <li>Creación de perfiles falsos para suplantar identidad.</li>
        <li>Mensajes ofensivos o exclusión en grupos de curso.</li>
        <li>Para estudiantes de <strong>Informática</strong>, cuidar la privacidad, contraseñas y huella digital es fundamental.</li>
      </ul>
    `
  },
  {
    id: "quehacer",
    tag: "Tema 3",
    titulo: "¿Qué hacer?",
    resumen: "Pasos claros para actuar si sufres acoso o presencias una situación de bullying.",
    imagen: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
    detalle: `
      <p>No te quedes en silencio. Actuar a tiempo protege tu bienestar y el de tus compañeros:</p>
      <ul>
        <li><strong>Guarda evidencia:</strong> toma capturas de pantalla antes de bloquear o borrar chats.</li>
        <li><strong>No respondas con violencia:</strong> evita escalar el conflicto.</li>
        <li><strong>Configura tu privacidad:</strong> restringe quién puede verte, etiquetarte o agregarte a grupos.</li>
        <li><strong>Habla con un adulto de confianza:</strong> no tienes que enfrentarlo solo/a.</li>
      </ul>
    `
  },
  {
    id: "acudir",
    tag: "Tema 4",
    titulo: "¿Con quién acudir?",
    resumen: "Redes de apoyo dentro de la Unidad Educativa Dolores Sucre y en casa.",
    imagen: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=900&q=80",
    detalle: `
      <p>Si tú o un compañero viven bullying o cyberbullying, pueden acudir a:</p>
      <ul>
        <li><strong>DECE (Departamento de Consejería Estudiantil)</strong> de la Unidad Educativa Dolores Sucre.</li>
        <li><strong>Docente tutor</strong> o profesores de confianza de Informática.</li>
        <li><strong>Inspección y autoridades</strong> de la institución educativa.</li>
        <li><strong>Padres, madres o representantes legales.</strong></li>
      </ul>
    `
  }
];

const fictitiousCases = [
  {
    tag: "Caso Ficticio 1",
    titulo: "La foto en el laboratorio",
    resumen: "Un compañero tomó una foto distraída a Elena durante una práctica y la editó para burlarse.",
    imagen: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=900&q=80",
    detalle: `
      <p><strong>Historia:</strong> Durante la clase de programación, un estudiante tomó una foto sin permiso a Elena mientras se quedaba dormida y la convirtió en meme para el grupo del curso.</p>
      <p><strong>Consecuencia:</strong> Elena dejó de participar en prácticas grupales y sus calificaciones bajaron por el estrés.</p>
      <p><strong>Reflexión:</strong> Compartir fotos sin consentimiento no es una broma: invade la privacidad y constituye cyberbullying.</p>
    `
  },
  {
    tag: "Caso Ficticio 2",
    titulo: "El grupo silencioso",
    resumen: "Mateo fue eliminado del chat de tareas de su curso y todos dejaron de responderle.",
    imagen: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80",
    detalle: `
      <p><strong>Historia:</strong> Tras una discusión menor, dos líderes del grupo sacaron a Mateo del chat donde enviaban las tareas y le pidieron al resto no integrarlo en equipos.</p>
      <p><strong>Consecuencia:</strong> Mateo se sintió aislado y faltó una semana a clases.</p>
      <p><strong>Reflexión:</strong> La exclusión social también es bullying. Un buen compañero incluye y corta las cadenas de acoso.</p>
    `
  },
  {
    tag: "Caso Ficticio 3",
    titulo: "El rumor en redes",
    resumen: "Desde una cuenta anónima comenzaron a publicar mentiras sobre Sofía antes de las elecciones estudiantiles.",
    imagen: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=900&q=80",
    detalle: `
      <p><strong>Historia:</strong> Una cuenta recién creada publicó chismes falsos sobre Sofía en redes sociales, y varios estudiantes los compartieron sin verificar.</p>
      <p><strong>Consecuencia:</strong> Sofía sufrió ansiedad y pensó en retirarse de la vida estudiantil.</p>
      <p><strong>Reflexión:</strong> Reenviar rumores te vuelve cómplice del daño. Siempre verifica, no compartas y reporta cuentas falsas.</p>
    `
  },
  {
    tag: "Caso Ficticio 4",
    titulo: "La mochila escondida",
    resumen: "Cada vez que Andrés salía al baño, escondían sus cuadernos y se burlaban al verlo buscarlos.",
    imagen: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    detalle: `
      <p><strong>Historia:</strong> Un grupo de compañeros escondía casi todos los días la mochila y el cuaderno de Andrés, grabando su reacción de enojo.</p>
      <p><strong>Consecuencia:</strong> Andrés empezó a reaccionar con rabia y estuvo a punto de recibir una sanción disciplinaria injusta.</p>
      <p><strong>Reflexión:</strong> Si ves que alguien molesta repetidamente a otro compañero, avisa al docente tutor o al DECE.</p>
    `
  }
];

const topicsGrid = document.getElementById("topicsGrid");
const casesGrid = document.getElementById("casesGrid");
const detailModal = document.getElementById("detailModal");

function openModal(item) {
  document.getElementById("modalImage").src = item.imagen;
  document.getElementById("modalTag").textContent = item.tag;
  document.getElementById("modalTitle").textContent = item.titulo;
  document.getElementById("modalContent").innerHTML = item.detalle;
  detailModal.classList.add("open");
  detailModal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  detailModal.classList.remove("open");
  detailModal.setAttribute("aria-hidden", "true");
}

document.getElementById("closeModal").addEventListener("click", closeModal);
detailModal.addEventListener("click", (e) => {
  if (e.target === detailModal) closeModal();
});

topicsData.forEach((topic) => {
  const card = document.createElement("article");
  card.className = "info-card";
  card.innerHTML = `
    <img src="${topic.imagen}" alt="${topic.titulo}" loading="lazy" />
    <div class="info-card-body">
      <span class="pill-tag">${topic.tag}</span>
      <h3>${topic.titulo}</h3>
      <p>${topic.resumen}</p>
      <span class="card-cta">Abrir tema →</span>
    </div>
  `;
  card.addEventListener("click", () => openModal(topic));
  topicsGrid.appendChild(card);
});

fictitiousCases.forEach((c) => {
  const card = document.createElement("article");
  card.className = "info-card";
  card.innerHTML = `
    <img src="${c.imagen}" alt="${c.titulo}" loading="lazy" />
    <div class="info-card-body">
      <span class="pill-tag">${c.tag}</span>
      <h3>${c.titulo}</h3>
      <p>${c.resumen}</p>
      <span class="card-cta">Leer caso completo →</span>
    </div>
  `;
  card.addEventListener("click", () => openModal(c));
  casesGrid.appendChild(card);
});

document.querySelectorAll("[data-open-topic]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetTopic = topicsData.find((t) => t.id === btn.dataset.openTopic);
    if (targetTopic) openModal(targetTopic);
  });
});

/* =========================================================================
   5. ACTIVIDAD: CHAT INTERACTIVO TIPO VIDEOJUEGO
   ========================================================================= */
const chatMessages = document.getElementById("chatMessages");
const chatChoices = document.getElementById("chatChoices");
const chatStatus = document.getElementById("chatStatus");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");

const chatScenes = [
  {
    intro: [
      { sender: "Diego", role: "aggressor", text: "Jajaja ¿vieron cómo se trabó Camila en la exposición de hoy? 😂" },
      { sender: "Valeria", role: "aggressor", text: "Sí, hice un sticker con su cara, ya lo paso al grupo." },
      { sender: "Camila", role: "victim", text: "Por favor chicos, borren eso... me da mucha vergüenza." }
    ],
    options: [
      {
        type: "defend",
        label: "🛡️ Defenderla: 'Ya paren, eso no da risa y la están haciendo sentir mal.'",
        userText: "Ya paren, chicos. Eso no da risa, borren ese sticker y respeten a Camila.",
        replies: [
          { sender: "Camila", role: "victim", text: "Gracias por defenderme... de verdad me sentía muy mal." },
          { sender: "Diego", role: "aggressor", text: "Uy, tranquilo/a, solo era broma..." }
        ],
        feedback: "Excelente decisión: frenar el acoso a tiempo da apoyo real a la víctima y reduce la presión del grupo."
      },
      {
        type: "criticize",
        label: "⚠️ Seguir la burla: 'Bueno, sí estuvo un poco chistosa la exposición.'",
        userText: "Bueno, la verdad sí estuvo un poco chistosa la exposición jajaja.",
        replies: [
          { sender: "Valeria", role: "aggressor", text: "Vieron, hasta aquí se ríen. Ya la subo a historias." },
          { sender: "Camila", role: "victim", text: "No entiendo por qué todos se ponen en mi contra..." }
        ],
        feedback: "Cuidado: sumarse a la burla refuerza a los agresores y aumenta el daño emocional en tu compañera."
      },
      {
        type: "silent",
        label: "🤐 No decir nada (dejar en visto).",
        userText: "(Decidiste no escribir nada y dejar el mensaje en visto.)",
        replies: [
          { sender: "Diego", role: "aggressor", text: "Nadie dice nada, así que sigamos pasando memes." },
          { sender: "Camila", role: "victim", text: ":( pensé que alguien me iba a apoyar..." }
        ],
        feedback: "El silencio muchas veces se interpreta como aprobación. Si no te sientes seguro/a escribiendo, apoya en privado y avisa a un adulto."
      }
    ]
  },
  {
    intro: [
      { sender: "Valeria", role: "aggressor", text: "Al fin y al cabo, en el grupo nadie debería defenderla. Mejor hagamos otro chat sin ella." }
    ],
    options: [
      {
        type: "defend",
        label: "🛡️ Proponer ayuda y respeto: 'Todos somos compañeros. Si siguen así, hablaré con el tutor.'",
        userText: "No voy a entrar a ningún grupo para excluir a alguien. Si siguen con esto, voy a mostrar las capturas al tutor.",
        replies: [
          { sender: "Camila", role: "victim", text: "Gracias por no dejarme sola en esto." },
          { sender: "Sistema", role: "system", text: "Escena completada: defender con respeto y poner límites ayuda a frenar el cyberbullying." }
        ],
        feedback: "¡Muy bien! Guardar evidencia y acudir a un adulto de confianza o al DECE es el paso más efectivo."
      },
      {
        type: "criticize",
        label: "⚠️ Apoyar la exclusión: 'Sí, mejor háganse otro grupo.'",
        userText: "Sí, mejor hagan otro grupo para no tener problemas.",
        replies: [
          { sender: "Sistema", role: "system", text: "Escena completada: excluir a una compañera también es bullying social." }
        ],
        feedback: "Recuerda que aislar a alguien en redes o chats es una forma de acoso escolar."
      },
      {
        type: "silent",
        label: "🤐 Salir del chat sin avisar a nadie.",
        userText: "(Saliste del chat en silencio.)",
        replies: [
          { sender: "Sistema", role: "system", text: "Escena completada: salir te protege a ti, pero informar a un adulto también ayuda a Camila." }
        ],
        feedback: "Puedes salir de ambientes tóxicos, y además avisar al DECE o a un docente protege a la víctima."
      }
    ]
  }
];

let sceneIndex = 0;

function addMessage(sender, role, text) {
  const div = document.createElement("div");
  div.className = `msg ${role === "me" ? "me" : role === "system" ? "system" : "other " + role}`;
  div.innerHTML = role === "system" ? text : `<span class="msg-sender">${sender}</span>${text}`;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function loadScene(index) {
  if (index >= chatScenes.length) {
    chatChoices.innerHTML = `<span class="choice-label">¡Actividad terminada! Puedes seguir escribiendo o reiniciar el chat.</span>`;
    chatStatus.textContent = "Finalizado";
    return;
  }

  chatStatus.textContent = `En línea · Escena ${index + 1} de ${chatScenes.length}`;
  const scene = chatScenes[index];
  scene.intro.forEach((m, i) => {
    setTimeout(() => addMessage(m.sender, m.role, m.text), i * 500);
  });

  setTimeout(() => {
    chatChoices.innerHTML = `
      <span class="choice-label">¿Qué eliges responder en el grupo?</span>
      <div class="choice-buttons"></div>
    `;
    const btnContainer = chatChoices.querySelector(".choice-buttons");
    scene.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `choice-btn ${opt.type}`;
      btn.textContent = opt.label;
      btn.addEventListener("click", () => handleChoice(opt));
      btnContainer.appendChild(btn);
    });
  }, scene.intro.length * 500);
}

function handleChoice(opt) {
  addMessage("Tú", "me", opt.userText);
  chatChoices.innerHTML = `<span class="choice-label">Esperando respuestas del grupo...</span>`;
  opt.replies.forEach((r, i) => {
    setTimeout(() => addMessage(r.sender, r.role, r.text), (i + 1) * 550);
  });
  setTimeout(() => {
    addMessage("Reflexión", "system", opt.feedback);
    sceneIndex++;
    loadScene(sceneIndex);
  }, (opt.replies.length + 1) * 550 + 300);
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;
  addMessage("Tú", "me", text);
  chatInput.value = "";
  setTimeout(() => {
    addMessage("Sistema", "system", "Recuerda: en un chat real, tus palabras pueden ayudar a frenar el acoso o aumentarlo. ¡Elige siempre el respeto!");
  }, 600);
});

document.getElementById("resetChat").addEventListener("click", () => {
  chatMessages.innerHTML = "";
  sceneIndex = 0;
  loadScene(0);
});

loadScene(0);

/* =========================================================================
   6. EVALUACIÓN FINAL (SOBRE 10 + ENVÍO POR CORREO)
   ========================================================================= */
const quizData = [
  {
    q: "1. ¿Qué es el bullying?",
    options: [
      "Un malentendido aislado de un solo día",
      "Acoso o maltrato intencional y repetitivo entre estudiantes",
      "Un juego pesado entre mejores amigos"
    ],
    answer: 1
  },
  {
    q: "2. ¿Cuál es un ejemplo de cyberbullying?",
    options: [
      "Compartir apuntes de Informática en el grupo",
      "Crear un perfil falso para burlarse de un compañero",
      "Hacer una videollamada para estudiar"
    ],
    answer: 1
  },
  {
    q: "3. ¿Qué debes hacer PRIMERO si recibes mensajes de acoso en redes?",
    options: [
      "Insultar más fuerte al agresor",
      "Guardar capturas de pantalla como evidencia y pedir ayuda",
      "Borrar tu cuenta sin decirle a nadie"
    ],
    answer: 1
  },
  {
    q: "4. ¿A qué área de la Unidad Educativa Dolores Sucre puedes acudir en caso de acoso?",
    options: [
      "Al DECE, docente tutor o autoridades del plantel",
      "Al grupo de rumores de redes sociales",
      "A nadie, es mejor quedarse callado"
    ],
    answer: 0
  },
  {
    q: "5. Si presencias bullying en un chat grupal, ¿cuál es la mejor actitud?",
    options: [
      "Compartir el meme para encajar",
      "Reírse en silencio y no hacer nada",
      "Defender con respeto a la víctima y reportar la situación"
    ],
    answer: 2
  }
];

const quizQuestions = document.getElementById("quizQuestions");
quizData.forEach((item, idx) => {
  const box = document.createElement("div");
  box.className = "question-box";
  box.innerHTML = `
    <h4>${item.q}</h4>
    ${item.options
      .map(
        (opt, i) => `
      <label class="option-label">
        <input type="radio" name="q${idx}" value="${i}" required />
        <span>${opt}</span>
      </label>`
      )
      .join("")}
  `;
  quizQuestions.appendChild(box);
});

const EMAILJS_CONFIG = {
  publicKey: "qsiC9VbtT7JVjgU7K",
  serviceId: "service_kiwdxga",
  templateId: "template_g7i755c"
};

document.getElementById("evalForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value.trim();
  const apellido = document.getElementById("apellido").value.trim();
  const correo = document.getElementById("correo").value.trim();

  let correctas = 0;
  quizData.forEach((item, idx) => {
    const selected = document.querySelector(`input[name="q${idx}"]:checked`);
    if (selected && Number(selected.value) === item.answer) correctas++;
  });

  const puntaje = ((correctas / quizData.length) * 10).toFixed(1);
  const resultDiv = document.getElementById("evalResult");
  resultDiv.classList.remove("hidden");

  let estadoEnvio = "";

  if (EMAILJS_CONFIG.publicKey && EMAILJS_CONFIG.serviceId && EMAILJS_CONFIG.templateId && window.emailjs) {
    try {
      emailjs.init(EMAILJS_CONFIG.publicKey);
      await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, {
        nombre,
        apellido,
        to_email: correo,
        puntaje: `${puntaje} / 10`,
        aciertos: `${correctas} de ${quizData.length}`
      });
      estadoEnvio = `<p style="color:#0f766e;"><strong>✅ ¡Puntaje enviado automáticamente a ${correo}!</strong></p>`;
    } catch (err) {
      estadoEnvio = `<p style="color:#b45309;">No se pudo enviar automáticamente. Usa el botón de abajo para abrir tu correo.</p>`;
    }
  } else {
    estadoEnvio = `<p style="color:#525573;">Usa el botón de abajo para enviarte el reporte a <strong>${correo}</strong> (o configura tus claves de EmailJS en <code>script.js</code> para envío automático).</p>`;
  }

  const subject = encodeURIComponent(`Resultado Evaluación Bullying y Cyberbullying - ${nombre} ${apellido}`);
  const body = encodeURIComponent(
    `Hola ${nombre} ${apellido},\n\n` +
    `Tu resultado en la evaluación de la Unidad Educativa Dolores Sucre (3ro Informática) fue:\n` +
    `Puntaje: ${puntaje} / 10\n` +
    `Respuestas correctas: ${correctas} de ${quizData.length}\n\n` +
    `¡Gracias por participar!`
  );

  resultDiv.innerHTML = `
    <h3>Resultado de ${nombre} ${apellido}</h3>
    <div class="score-badge">${puntaje} / 10</div>
    <p>Acertaste <strong>${correctas} de ${quizData.length}</strong> preguntas.</p>
    ${estadoEnvio}
    <div class="result-actions">
      <a class="btn btn-primary" href="mailto:${correo}?subject=${subject}&body=${body}">
        ✉️ Enviar a mi correo
      </a>
    </div>
  `;

  resultDiv.scrollIntoView({ behavior: "smooth", block: "center" });
});


/* =========================================================================
   7. GRÁFICOS DE PASTEL (ESTADÍSTICAS EN ECUADOR)
   ========================================================================= */
function renderPieChart(chartId, legendId, data) {
  const chart = document.getElementById(chartId);
  const legend = document.getElementById(legendId);
  if (!chart || !legend) return;

  const total = data.reduce((sum, item) => sum + item.value, 0);
  let currentPercent = 0;
  const segments = [];

  legend.innerHTML = "";
  data.forEach((item) => {
    const share = (item.value / total) * 100;
    const endPercent = currentPercent + share;
    segments.push(`${item.color} ${currentPercent.toFixed(2)}% ${endPercent.toFixed(2)}%`);
    currentPercent = endPercent;

    const li = document.createElement("li");
    li.innerHTML = `
      <span class="legend-dot" style="background:${item.color}"></span>
      <span><strong>${item.label}:</strong> ${item.display}</span>
    `;
    legend.appendChild(li);
  });

  chart.style.background = `conic-gradient(${segments.join(", ")})`;
}

// Datos de acoso escolar reiterado por región en Ecuador (UNICEF Ecuador)
renderPieChart("pieRegiones", "legendRegiones", [
  { label: "Amazonía", value: 27, display: "27%", color: "#ff6b9d" },
  { label: "Costa", value: 26, display: "26%", color: "#6c63ff" },
  { label: "Sierra", value: 20, display: "20%", color: "#2ec4b6" }
]);

// Datos de formas más comunes de violencia escolar en Ecuador (UNICEF Ecuador)
renderPieChart("pieTipos", "legendTipos", [
  { label: "Insultos / apodos", value: 38, display: "38%", color: "#6c63ff" },
  { label: "Rumores / secretos", value: 28, display: "28%", color: "#ff6b9d" },
  { label: "Robo de pertenencias", value: 27, display: "27%", color: "#ffb703" },
  { label: "Golpes", value: 11, display: "11%", color: "#fb8500" },
  { label: "Ciberacoso", value: 10, display: "10%", color: "#2ec4b6" }
]);
