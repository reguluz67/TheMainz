/* =====================================================
   THE MAINZ
   Cinematic Hero Intro
   ===================================================== */

const hero =
  document.querySelector(".hero");

const heroEyebrow =
  document.querySelector(".eyebrow");

const heroTitle =
  document.querySelector(".hero h1");

const heroEarth =
  document.querySelector(".earth-photo");

const heroSubtitle =
  document.querySelector(".hero-subtitle");

const heroCopy =
  document.querySelector(".hero-copy");

const heroNav =
  document.querySelector(".hero-glass-nav");

const heroReducedMotion =
  window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );


const heroTypeText =
  "Interesting things worth knowing.";


/* =====================================================
   REDUCED MOTION
   ===================================================== */

function showHeroImmediately() {

  if (hero) {
    hero.classList.add(
      "hero-intro-ready"
    );
  }

  if (heroEyebrow) {
    heroEyebrow.classList.add(
      "hero-intro-visible"
    );
  }

  if (heroTitle) {
    heroTitle.classList.add(
      "hero-title-visible"
    );
  }

  if (heroEarth) {
    heroEarth.classList.add(
      "hero-earth-visible"
    );
  }

  if (heroSubtitle) {

    heroSubtitle.textContent =
      heroTypeText;

    heroSubtitle.classList.add(
      "hero-subtitle-active"
    );

  }

  if (heroCopy) {
    heroCopy.classList.add(
      "hero-copy-visible"
    );
  }

  if (heroNav) {
    heroNav.classList.add(
      "hero-nav-visible"
    );
  }

}


/* =====================================================
   TYPEWRITER
   ===================================================== */

function startHeroTyping() {

  if (!heroSubtitle) {
    return;
  }


  /*
    Only now does the subtitle become visible.
  */

  heroSubtitle.textContent = "";

  heroSubtitle.classList.add(
    "hero-subtitle-active"
  );

  heroSubtitle.classList.add(
    "hero-typing"
  );


  let characterIndex = 0;


  function typeNextCharacter() {

    if (
      characterIndex <
      heroTypeText.length
    ) {

      heroSubtitle.textContent +=
        heroTypeText.charAt(
          characterIndex
        );

      characterIndex += 1;

      setTimeout(
        typeNextCharacter,
        52
      );

      return;

    }


    /*
      Typing finished.
    */

    heroSubtitle.classList.remove(
      "hero-typing"
    );


    /*
      Paragraph begins only after the
      final period has been typed.
    */

    setTimeout(
      function () {

        if (heroCopy) {

          heroCopy.classList.add(
            "hero-copy-visible"
          );

        }

      },
      850
    );


    /*
      Glass navigation comes last.
    */

    setTimeout(
      function () {

        if (heroNav) {

          heroNav.classList.add(
            "hero-nav-visible"
          );

        }

      },
      1550
    );

  }


  typeNextCharacter();

}


/* =====================================================
   CINEMATIC SEQUENCE
   ===================================================== */

function startHeroIntro() {

  if (heroReducedMotion.matches) {

    showHeroImmediately();

    return;

  }


  if (hero) {

    hero.classList.add(
      "hero-intro-ready"
    );

  }


  /*
    01
    Curated for the curious.
  */

  setTimeout(
    function () {

      if (heroEyebrow) {

        heroEyebrow.classList.add(
          "hero-intro-visible"
        );

      }

    },
    180
  );


  /*
    02
    THE MAINZ and Earth begin together.
  */

  setTimeout(
    function () {

      if (heroEarth) {

        heroEarth.classList.add(
          "hero-earth-visible"
        );

      }


      if (heroTitle) {

        heroTitle.classList.add(
          "hero-title-visible"
        );

      }

    },
    420
  );


  /*
    03
    IMPORTANT:

    Wait for the title + Earth reveal
    to fully settle before typing begins.
  */

  setTimeout(
    function () {

      startHeroTyping();

    },
    2350
  );

}


/* =====================================================
   START
   ===================================================== */

startHeroIntro();