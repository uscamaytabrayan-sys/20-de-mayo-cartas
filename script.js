// 12 CARTAS COMPLETAS
const cartas = [
    {
        id: "01", titulo: "La Terquedad del Destino",
        carta_amor: `<p>Mi amada,</p><p>Escribo esto a sabiendas de que la lógica me dice que me detenga. Pero cuando la noche cae, tu recuerdo es la única compañía que busco. He intentado sacarte de mis pensamientos, pero es como intentar borrar el sol tapándolo con las manos.</p><p>Te escribo para dejar constancia de que lo que siento no obedece al tiempo. Es un sentimiento terco y absoluto.</p>`,
        poema: `Dicen que es necedad quererte así,\nque los mapas no entienden de distancias.\nPero este corazón, artesano y severo,\nescribe tu nombre en mis madrugadas.`
    },
    {
        id: "02", titulo: "El Oro en tus Ojos",
        carta_amor: `<p>Luz de mis ojos,</p><p>Hoy desperté recordando la luz dorada cayendo sobre tu rostro. Guardo esa imagen como un tesoro personal, mi propio oro escondido del mundo.</p><p>La distancia hace que los días sean largos, pero esta carta es un intento torpe de cruzar ese puente invisible que nos separa.</p>`,
        poema: `Guardo en el pecho una guitarra muda\nque solo despierta cuando tú la miras.\nEres el compás que aleja toda duda,\nla única verdad por la que suspiras.`
    },
    {
        id: "03", titulo: "Firma de un Rey Caído",
        carta_amor: `<p>Dueña de todo,</p><p>Yo, que siempre quise tener el control, caí rendido ante una sola de tus miradas. Entregar el corazón a ciegas asusta, pero no cambiaría ni un segundo si el destino eres tú.</p><p>Aquí dejo mi orgullo, mi necedad y mi verdad absoluta escrita en tinta carmesí.</p>`,
        poema: `Me llaman necio por seguir tus huellas,\npor no cambiar el rumbo si la luz falla.\nPero prefiero la noche sin estrellas\na ganar un mundo donde tú te callas.`
    },
    {
        id: "04", titulo: "Pasión y Cumbia",
        carta_amor: `<p>Mi reina,</p><p>Ayer escuché a lo lejos los vientos y el güiro de una cumbia apasionada. Automáticamente cerré los ojos y estabas ahí. Nuestro amor tiene ese ritmo: es fuego, es movimiento, es algo que no puedes ignorar por más que te sientes a descansar.</p><p>Te extraño como la orquesta extraña los aplausos al final de la noche.</p>`,
        poema: `Si el amor se bailara en esta pista,\nyo te invitaría hasta el amanecer.\nPorque no hay ritmo, ni banda, ni artista,\nque me haga vibrar como tu ser.`
    },
    {
        id: "05", titulo: "El Reloj Detenido",
        carta_amor: `<p>Amor mío,</p><p>Siento que desde la última vez que nuestras manos se rozaron, los relojes de mi casa dejaron de avanzar. Me he quedado atrapado en ese instante exacto.</p><p>Espero que el tiempo también sea amable contigo, y que algún día, los engranajes vuelvan a girar a nuestro favor.</p>`,
        poema: `Maldito el tiempo que corre cobarde\ncuando te tengo abrazada a mi pecho.\nY maldito si avanza lento y hace alarde\ncuando me dejas solo en este lecho.`
    },
    {
        id: "06", titulo: "Lo que Callo (Tinta Invisible)",
        carta_amor: `<p>Para la que sabe leerme sin palabras,</p><p>Hay cosas que no me atrevo a decir en voz alta por miedo a romper la magia. A veces finjo que soy fuerte, que la distancia no me afecta. <span class="invisible-ink" title="Pasa el cursor para revelar">Pero la verdad es que me estoy muriendo por ir a buscarte ahora mismo.</span></p><p>Tú conoces mis secretos mejor que yo mismo.</p>`,
        poema: `Las palabras más fuertes no se gritan,\nse esconden en el blanco del papel.\nSon los silencios los que te invitan\na descubrir lo amargo de esta miel.`
    },
    {
        id: "07", titulo: "Silencios que Queman",
        carta_amor: `<p>Mi musa,</p><p>No hay sonido más ensordecedor que tu ausencia en esta habitación. Tu silencio quema más que el fuego en el invierno.</p><p>Escribo esto para calmar las llamas de mi propia mente, sabiendo que tú eres la única que puede apagarlas.</p>`,
        poema: `El silencio es un lobo hambriento\nque devora las horas sin piedad.\nY yo, un necio sin escudo ni aliento,\nque busca refugio en tu verdad.`
    },
    {
        id: "08", titulo: "La Distancia Exacta",
        carta_amor: `<p>Vida mía,</p><p>Me puse a medir la distancia entre nosotros. No en kilómetros, sino en canciones de Romeo Santos. Estás a exactamente diez bachatas de melancolía de distancia.</p><p>Suena a broma, pero es la única forma en que puedo medir este vacío.</p>`,
        poema: `Un mapa no entiende de latidos,\nni una brújula sabe de pasiones.\nSolo aquellos que están perdidos\nencuentran el rumbo en sus canciones.`
    },
    {
        id: "09", titulo: "Noches de Carbón",
        carta_amor: `<p>Preciosa,</p><p>La noche está oscura como carbón, pero en mi mente todo es claridad cuando pienso en ti. Eres el destello que necesito cuando el día ha sido demasiado difícil.</p><p>Nunca olvides la luz que llevas dentro.</p>`,
        poema: `La luna se esconde envidiosa\nal ver el brillo de tu mirar.\nNo hay estrella más hermosa\nque la que acabo de abrazar.`
    },
    {
        id: "10", titulo: "El Reflejo de tu Voz",
        carta_amor: `<p>Amor,</p><p>A veces hablo solo por la casa esperando que por algún milagro escuche el eco de tu voz respondiéndome. Me estoy volviendo loco, sí. Pero es la mejor locura que me ha pasado.</p><p>Guardo tus notas de voz como quien guarda agua en el desierto.</p>`,
        poema: `Tu voz es el eco en la montaña,\nel murmullo del río al despertar.\nUna dulce e invisible telaraña\ndonde mi alma se quiere enredar.`
    },
    {
        id: "11", titulo: "Geometría del Deseo",
        carta_amor: `<p>Mi otra mitad,</p><p>Nuestras vidas son como dos líneas paralelas que desafiaron la geometría y decidieron cruzarse. Fue un impacto perfecto.</p><p>No me importa si el mundo no lo entiende; nosotros creamos nuestras propias matemáticas.</p>`,
        poema: `Calculé los riesgos y caí rendido,\nmedí la caída y me lancé sin red.\nEn el ángulo exacto de Cupido,\ndescubrí que tú eres toda mi sed.`
    },
    {
        id: "12", titulo: "Hasta el 20 de Mayo",
        carta_amor: `<p>Mi destino,</p><p>Llegamos a la última carta. El 20 de mayo no es solo una fecha, es un juramento. No importa lo que pase, no importa a dónde nos lleve la vida, este necio te amará hasta que el sol deje de calentar.</p><p>Guarda este sobre. Es la prueba de que existimos.</p>`,
        poema: `El calendario marca la sentencia,\nveinte de mayo en el corazón.\nPrometo amarte sin clemencia,\ncon necedad y sin razón.`
    }
];

// Nodos DOM
const container = document.getElementById('envelopes-container');
const overlay = document.getElementById('letter-overlay');
const paperScroll = document.getElementById('paper-scroll');
const progressBar = document.getElementById('progress-bar');
const petalsContainer = document.getElementById('petals-container');
const audio = document.getElementById('bg-music');
const rainAudio = document.getElementById('rain-audio');

let typingInterval;

// 1. Mensaje de Cabecera Dinámico según la hora
function actualizarRelojYMensaje() {
    const greetingEl = document.getElementById('dynamic-greeting');
    const hour = new Date().getHours();
    let mensaje = "";
    if (hour >= 23 || hour < 5) mensaje = "La madrugada es nuestra. El mundo duerme y solo queda esta necedad, tinta y bachata.";
    else if (hour >= 5 && hour < 12) mensaje = "Abre un sobre y deja que la luz de la mañana revele lo que escribí pensando en ti.";
    else if (hour >= 12 && hour < 19) mensaje = "Una tarde perfecta para leer correspondencia prohibida y escuchar ecos de guitarra.";
    else mensaje = "La noche cae y las letras cobran vida. Lee con calma, mi necio corazón te espera.";

    greetingEl.style.opacity = 0;
    setTimeout(() => { greetingEl.textContent = mensaje; greetingEl.style.opacity = 1; }, 500);
}

// 2. Crear Pétalos
function crearPetalos() {
    for (let i = 0; i < 30; i++) {
        let p = document.createElement('div'); p.classList.add('petal');
        p.style.left = Math.random() * 100 + 'vw'; p.style.width = (Math.random() * 10 + 10) + 'px'; p.style.height = (Math.random() * 10 + 15) + 'px';
        p.style.animationDuration = (Math.random() * 5 + 8) + 's'; p.style.animationDelay = Math.random() * 5 + 's';
        petalsContainer.appendChild(p);
    }
}

// 3. Renderizar Sobres (Ahora 12)
function renderizarSobres() {
    container.innerHTML = cartas.map(c => `
        <div class="envelope-wrapper" id="env-${c.id}" onclick="abrirSobreConAnimacion('${c.id}')">
            <div class="envelope-inner">
                <div class="envelope-front">
                    <span class="envelope-number">// ${c.id}</span>
                    <h3 class="envelope-title">${c.titulo}</h3>
                </div>
                <div class="envelope-back">
                    <div class="envelope-flap"></div>
                    <div class="back-seal">👑</div>
                </div>
            </div>
        </div>
    `).join('');
}

// 4. Animación 3D de Apertura de Sobre
function abrirSobreConAnimacion(id) {
    const envelope = document.getElementById(`env-${id}`);
    if (envelope.classList.contains('opening')) return; // Evitar doble click

    envelope.classList.add('opening');
    // Esperar a que gire y se abra la solapa antes de mostrar el modal
    setTimeout(() => {
        abrirCartaModal(id);
        envelope.classList.remove('opening'); // Resetear para la próxima vez
    }, 1200);
}

function abrirCartaModal(id) {
    const c = cartas.find(x => x.id === id);
    document.getElementById('modal-title').textContent = c.titulo;
    document.getElementById('modal-letter').innerHTML = c.carta_amor;
    progressBar.style.width = '0%'; paperScroll.scrollTop = 0;

    // Resetear quemado
    paperScroll.classList.remove('burning');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    efectoEscritura(c.poema);
    if (audio.paused && !document.getElementById('audio-toggle').classList.contains('user-muted')) audio.play().catch(() => { });
}

function efectoEscritura(txt) {
    const p = document.getElementById('modal-poem'); p.textContent = "";
    overlay.classList.remove('typing-finished');
    let idx = 0; clearInterval(typingInterval);

    setTimeout(() => {
        typingInterval = setInterval(() => {
            if (idx < txt.length) {
                p.textContent += txt.charAt(idx); idx++;
                paperScroll.scrollTop = paperScroll.scrollHeight;
            } else { clearInterval(typingInterval); overlay.classList.add('typing-finished'); }
        }, 45);
    }, 1500);
}

// 5. Animación Quemar y Cerrar
document.getElementById('close-letter').addEventListener('click', () => {
    overlay.classList.add('closing');
    paperScroll.classList.add('burning'); // Dispara animación CSS
    clearInterval(typingInterval);

    setTimeout(() => {
        overlay.classList.remove('active');
        overlay.classList.remove('closing');
        document.body.style.overflow = '';
        paperScroll.classList.remove('burning'); // reset para la próxima
    }, 1200); // Mismo tiempo que dura la animación CSS burnOut
});

// 6. Controles de Audio y Lluvia
const audioBtn = document.getElementById('audio-toggle');
const rainBtn = document.getElementById('rain-toggle');

audioBtn.addEventListener('click', () => {
    if (audio.paused) { audioBtn.classList.remove('user-muted'); audio.play(); document.body.classList.add('is-playing'); }
    else { audioBtn.classList.add('user-muted'); audio.pause(); document.body.classList.remove('is-playing'); }
});

rainBtn.addEventListener('click', () => {
    rainBtn.classList.toggle('active');
    if (rainBtn.classList.contains('active')) rainAudio.play().catch(() => { });
    else rainAudio.pause();
});

document.getElementById('volume-slider').addEventListener('input', (e) => {
    audio.volume = e.target.value;
    rainAudio.volume = e.target.value * 0.8; // La lluvia un poco más suave
});

paperScroll.addEventListener('scroll', () => {
    const max = paperScroll.scrollHeight - paperScroll.clientHeight;
    progressBar.style.width = max > 0 ? (paperScroll.scrollTop / max) * 100 + '%' : '100%';
});

// 7. Easter Egg: Carta Secreta
let clicksCorona = 0;
document.getElementById('secret-trigger').addEventListener('click', () => {
    clicksCorona++;
    if (clicksCorona === 3) {
        clicksCorona = 0;
        const secret = {
            id: "13", titulo: "El Secreto Guardado",
            carta_amor: `<p>Me descubriste,</p><p>Sabía que tu curiosidad te traería hasta aquí. Esta es la carta que no planeaba enviar. La que escribí a las 4 de la mañana cuando la razón me abandonó por completo.</p><p>Solo quería decirte que no importa cuántos sobres abras, la verdad más grande es la que no cabe en el papel.</p>`,
            poema: `Un secreto entre la corona y el rey,\nun pacto firmado en la oscuridad.\nEres mi única y absoluta ley,\nmi más bella y dulce necedad.`
        };
        // Inyectamos temporalmente y abrimos
        cartas.push(secret);
        abrirCartaModal("13");
        cartas.pop(); // la quitamos después
    }
});

// Arranque
document.addEventListener('DOMContentLoaded', () => {
    actualizarRelojYMensaje();
    renderizarSobres();
    crearPetalos();
    audio.volume = 0.6; rainAudio.volume = 0.4;
});