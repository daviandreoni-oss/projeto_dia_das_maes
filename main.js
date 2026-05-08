/* FRASES */

const FRASES = [
  "Mãe: a primeira palavra que aprendemos a dizer",
  "O amor de mãe não tem distância nem tempo",
  "Mãe é lar, é paz, é começo de tudo",
  "Você é minha força e meu porto seguro",
  "Obrigada por cada colo e cada lágrima enxugada",
  "Feliz Dia das Mães 💖"
];

/* PÉTALAS */

function spawnPetals() {

  const bg = document.getElementById("petalsBg");

  for(let i = 0; i < 20; i++){

    const petal = document.createElement("div");

    petal.className = "petal";

    petal.style.left = Math.random() * 100 + "%";

    petal.style.animationDuration =
      (5 + Math.random() * 8) + "s";

    bg.appendChild(petal);
  }
}

/* FRASES */

function buildFrasesBelt(){

  const belt = document.getElementById("frasesBelt");

  [...FRASES, ...FRASES].forEach(texto => {

    const card = document.createElement("div");

    card.className = "frase-card";

    card.textContent = texto;

    belt.appendChild(card);

  });

}

/* CARROSSEL */

function initCarousel(){

  const wrapper = document.getElementById("slidesWrapper");

  const dotsEl = document.getElementById("dots");

  const numEl = document.getElementById("slideNum");

  const total = IMAGES.length;

  let current = 0;

  IMAGES.forEach((src, i) => {

    /* slide */

    const slide = document.createElement("div");

    slide.className =
      "carousel-slide" + (i === 0 ? " active" : "");

    const img = document.createElement("img");

    img.src = src;

    const overlay = document.createElement("div");

    overlay.className = "slide-overlay";

    const cap = document.createElement("p");

    cap.className = "slide-caption";

    cap.textContent = CAPTIONS[i] || "";

    overlay.appendChild(cap);

    slide.appendChild(img);

    slide.appendChild(overlay);

    wrapper.appendChild(slide);

    /* dots */

    const dot = document.createElement("button");

    dot.className =
      "dot" + (i === 0 ? " active" : "");

    dot.addEventListener("click", () => {

      goTo(i);

    });

    dotsEl.appendChild(dot);

  });

  const slides =
    document.querySelectorAll(".carousel-slide");

  const dots =
    document.querySelectorAll(".dot");

  function updateUI(){

    slides.forEach((slide, i) => {

      slide.classList.toggle(
        "active",
        i === current
      );

    });

    dots.forEach((dot, i) => {

      dot.classList.toggle(
        "active",
        i === current
      );

    });

    numEl.textContent =
      `${current + 1} / ${total}`;

  }

  function goTo(index){

    current = index;

    updateUI();

    /* MOSTRA CARTINHA */

    if(current === total - 1){

      setTimeout(() => {

        const cartinha =
          document.getElementById("cartinha");

        cartinha.style.display = "block";

        cartinha.scrollIntoView({
          behavior: "smooth"
        });

      }, 1000);

    }

  }

  function next(){

    if(current < total - 1){

      current++;

      updateUI();

      if(current === total - 1){

        setTimeout(() => {

          const cartinha =
            document.getElementById("cartinha");

          cartinha.style.display = "block";

          cartinha.scrollIntoView({
            behavior: "smooth"
          });

        }, 1000);

      }

    }

  }

  document
    .getElementById("carousel")
    .addEventListener("click", next);

}

/* BOTÃO */

const startScreen =
  document.getElementById("startScreen");

const mainContent =
  document.getElementById("mainContent");

const openGiftBtn =
  document.getElementById("openGiftBtn");

openGiftBtn.addEventListener("click", () => {

  startScreen.style.display = "none";

  mainContent.style.display = "block";

});

/* ===== ÁLBUM ===== */

const btnAlbum =
  document.getElementById("btnAlbum");

const btnVoltar =
  document.getElementById("btnVoltar");

const albumSection =
  document.getElementById("albumSection");

const albumContent =
  document.getElementById("albumContent");

/* CARREGAR FOTOS */

function carregarAlbum() {

  albumContent.innerHTML = "";

  IMAGES.forEach((src, i) => {

    const foto =
      document.createElement("img");

    foto.src = src;

    foto.alt =
      CAPTIONS[i] || "Foto do álbum";

    foto.loading = "lazy";

    albumContent.appendChild(foto);

  });

}

/* ABRIR ÁLBUM */

btnAlbum.addEventListener("click", () => {

  carregarAlbum();

  albumSection.style.display = "block";

  albumSection.scrollIntoView({
    behavior: "smooth"
  });

});

/* FECHAR ÁLBUM */

btnVoltar.addEventListener("click", () => {

  albumSection.style.display = "none";

});

/* INIT */

document.addEventListener("DOMContentLoaded", () => {

  spawnPetals();

  buildFrasesBelt();

  initCarousel();

});