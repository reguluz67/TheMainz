/* =====================================================
   THE MAINZ
   GLOBAL PAGE FADE TRANSITION
   ===================================================== */

const pageTransitionDuration = 650;

const reducePageMotion =
  window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );


/* =====================================================
   FADE PAGE IN
   ===================================================== */

function showCurrentPage() {

  document.body.classList.remove(
    "page-leaving"
  );


  requestAnimationFrame(
    function () {

      document.body.classList.add(
        "page-ready"
      );

    }
  );

}


/* =====================================================
   INITIAL PAGE ARRIVAL
   ===================================================== */

if (
  document.readyState === "loading"
) {

  document.addEventListener(
    "DOMContentLoaded",
    showCurrentPage,
    {
      once: true
    }
  );

} else {

  showCurrentPage();

}


/* =====================================================
   BACK / FORWARD NAVIGATION
   ===================================================== */

window.addEventListener(
  "pageshow",

  function () {

    document.body.classList.remove(
      "page-leaving"
    );

    document.body.classList.add(
      "page-ready"
    );

  }
);


/* =====================================================
   PAGE LINK TRANSITION
   ===================================================== */

document.addEventListener(
  "click",

  function (event) {

    const link =
      event.target.closest("a[href]");


    if (!link) {
      return;
    }


    /*
      Leave special clicks alone.
    */

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.metaKey ||
      link.target === "_blank" ||
      link.hasAttribute("download")
    ) {

      return;

    }


    const destination =
      new URL(
        link.href,
        window.location.href
      );


    /*
      External links behave normally.
    */

    if (
      destination.origin !==
      window.location.origin
    ) {

      return;

    }


    /*
      Do not interfere with section navigation
      such as:

      #featured
      #latest
      #categories
    */

    const samePage =
      destination.pathname ===
        window.location.pathname &&
      destination.search ===
        window.location.search;


    if (
      samePage &&
      destination.hash
    ) {

      return;

    }


    /*
      Respect reduced-motion preference.
    */

    if (
      reducePageMotion.matches
    ) {

      return;

    }


    /*
      Fade current page out.
    */

    event.preventDefault();


    document.body.classList.remove(
      "page-ready"
    );


    document.body.classList.add(
      "page-leaving"
    );


    /*
      Navigate only after fade-out finishes.
    */

    setTimeout(
      function () {

        window.location.href =
          destination.href;

      },
      pageTransitionDuration
    );

  }
);