/* ==================================================
   ELEMENTOS
================================================== */

const audio =
    document.getElementById("audio");

const app =
    document.getElementById("app");

const playBtn =
    document.getElementById("playBtn");

const playIcon =
    document.getElementById("playIcon");

const progress =
    document.getElementById("progress");

const currentTime =
    document.getElementById("currentTime");

const duration =
    document.getElementById("duration");

const lyrics =
    document.getElementById("lyrics");


/* ==================================================
   FORMATO DEL TIEMPO
================================================== */

function formatTime(time) {

    if (
        !Number.isFinite(time) ||
        time < 0
    ) {

        return "0:00";

    }


    const minutes =
        Math.floor(time / 60);


    const seconds =
        Math.floor(time % 60);


    return (
        `${minutes}:${seconds
            .toString()
            .padStart(2, "0")}`
    );

}


/* ==================================================
   LETRA
================================================== */

const frases = [

    {
        inicio: 0,
        fin: 3.0,
        texto:
            "Sin ti mis días son largos"
    },

    {
        inicio: 3.1,
        fin: 4.0,
        texto:
            "y se sienten tan amargos"
    },

    {
        inicio: 4.1,
        fin: 6.0,
        texto:
            "me ahogo en un lago"
    },

    {
        inicio: 6.1,
        fin: 8.0,
        texto:
            "de mis lágrimas qué hago"
    },

    {
        inicio: 8.1,
        fin: 10,
        texto:
            "Can't look forward to my future"
    },

    {
        inicio: 10.1,
        fin: 11,
        texto:
            "if it ain't including you"
    },

    {
        inicio: 12.1,
        fin: 14,
        texto:
            "promise that I'm gonna love you"
    },

    {
        inicio: 14.1,
        fin: 16,
        texto:
            "it's about the time you knew"
    },

    {
        inicio: 16.1,
        fin: 18,
        texto:
            "I swear I don't see nothing better"
    },

    {
        inicio: 18.1,
        fin: 19,
        texto:
            "than to lay here with you"
    },

    {
        inicio: 19.1,
        fin: 21,
        texto:
            "and I hope you know I miss you"
    },

    {
        inicio: 21.1,
        fin: 23,
        texto:
            "from my head I can't dismiss you"
    },

    {
        inicio: 23.1,
        fin: 25,
        texto:
            "eres lo que yo anhelaba"
    },

    {
        inicio: 25.1,
        fin: 27,
        texto:
            "en esta vida que me falta"
    },

    {
        inicio: 27,
        fin: 28,
        texto:
            "lo que siento is surreal"
    },

    {
        inicio: 28.1,
        fin: 30,
        texto:
            "I can't lie to you for real"
    }

];


let fraseAnterior =
    -1;

    function animarKaraoke(
    elemento,
    frase
) {

    const palabras =
        elemento.querySelectorAll(
            ".word"
        );

    if (!palabras.length)
        return;

    const duracion =
        (frase.fin - frase.inicio) * 1000;

    const tiempoPorPalabra =
        duracion /
        palabras.length;

    palabras.forEach(
        (palabra, i) => {

            setTimeout(() => {

                palabra.classList.add(
                    "active-word"
                );

            }, i * tiempoPorPalabra);

        }
    );

}


/* ==================================================
   ACTUALIZAR LETRA
================================================== */

function actualizarLetra(tiempo) {

    const indice =
        frases.findIndex(
            frase =>
                tiempo >= frase.inicio &&
                tiempo < frase.fin
        );


    if (indice === -1) {

        return;

    }


    if (
        indice === fraseAnterior
    ) {

        return;

    }


    fraseAnterior =
        indice;


    lyrics.innerHTML =
        "";


    /*
       Mostramos:

       frase anterior
       frase actual
       frase siguiente
    */

    const posiciones = [

        indice - 1,

        indice,

        indice + 1

    ];


    posiciones.forEach(
        posicion => {

            if (
                posicion < 0 ||
                posicion >= frases.length
            ) {

                return;

            }


            const elemento =
                document.createElement(
                    "div"
                );


            elemento.classList.add(
                "lyric"
            );


            if (
                posicion === indice
            ) {

                elemento.classList.add(
                    "active"
                );

            }


            else if (
                posicion === indice - 1
            ) {

                elemento.classList.add(
                    "previous"
                );

            }


            else if (
                posicion === indice + 1
            ) {

                elemento.classList.add(
                    "next"
                );

            }


            if (posicion === indice) {

    const palabras =
        frases[posicion]
        .texto
        .split(" ");

    elemento.innerHTML =
        palabras
            .map(
                palabra =>
                    `<span class="word">${palabra}</span>`
            )
            .join(" ");

    animarKaraoke(
        elemento,
        frases[posicion]
    );

} else {

    elemento.textContent =
        frases[posicion].texto;

}


            lyrics.appendChild(
                elemento
            );

        }
    );


    lyrics.classList.add(
        "show"
    );

}


/* ==================================================
   METADATA DEL AUDIO
================================================== */

audio.addEventListener(
    "loadedmetadata",
    () => {

        if (
            Number.isFinite(
                audio.duration
            )
        ) {

            duration.textContent =
                formatTime(
                    audio.duration
                );


            progress.max =
                audio.duration;


            progress.value =
                0;

        }

    }
);


/* ==================================================
   AUDIO LISTO
================================================== */

audio.addEventListener(
    "canplay",
    () => {

        if (
            Number.isFinite(
                audio.duration
            )
        ) {

            duration.textContent =
                formatTime(
                    audio.duration
                );


            progress.max =
                audio.duration;

        }

    }
);


/* ==================================================
   PLAY / PAUSA
================================================== */

playBtn.addEventListener(
    "click",
    async () => {

        if (
            audio.paused
        ) {

            try {

                await audio.play();


                playIcon.textContent =
                    "❚❚";


                app.classList.add(
                    "playing"
                );


                lyrics.classList.add(
                    "show"
                );


                actualizarLetra(
                    audio.currentTime
                );

            }

            catch (error) {

                console.error(
                    "Error al reproducir:",
                    error
                );

            }

        }

        else {

            audio.pause();


            playIcon.textContent =
                "▶";

        }

    }
);


/* ==================================================
   PAUSA
================================================== */

audio.addEventListener(
    "pause",
    () => {

        if (
            !audio.ended
        ) {

            playIcon.textContent =
                "▶";

        }

    }
);


/* ==================================================
   ACTUALIZAR TIEMPO
================================================== */

audio.addEventListener(
    "timeupdate",
    () => {

        const tiempo =
            audio.currentTime;


        currentTime.textContent =
            formatTime(
                tiempo
            );


        progress.value =
            tiempo;


        actualizarLetra(
            tiempo
        );

    }
);


/* ==================================================
   BARRA DE PROGRESO
================================================== */

progress.addEventListener(
    "input",
    () => {

        audio.currentTime =
            Number(
                progress.value
            );


        fraseAnterior =
            -1;


        actualizarLetra(
            audio.currentTime
        );

    }
);


/* ==================================================
   FINAL
================================================== */

audio.addEventListener(
    "ended",
    () => {

        playIcon.textContent =
            "▶";


        progress.value =
            0;


        currentTime.textContent =
            "0:00";


        lyrics.innerHTML =
            "";


        lyrics.classList.remove(
            "show"
        );


        fraseAnterior =
            -1;


        app.classList.remove(
            "playing"
        );

    }
);


/* ==================================================
   ERROR DEL AUDIO
================================================== */

audio.addEventListener(
    "error",
    () => {

        console.error(
            "No se pudo cargar cancion.mp3"
        );

    }
);