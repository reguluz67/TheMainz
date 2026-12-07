/* =====================================================
   THE MAINZ
   Featured Continuous Carousel
   ===================================================== */

const featuredWindow =
  document.getElementById("featuredWindow");

const featuredMarquee =
  document.getElementById("featuredMarquee");

const featuredSetOriginal =
  document.getElementById("featuredSetOriginal");

const featuredSetDuplicate =
  document.getElementById("featuredSetDuplicate");

const featuredPrevious =
  document.getElementById("featuredPrevious");

const featuredNext =
  document.getElementById("featuredNext");


/* =====================================================
   SAFETY CHECK
   ===================================================== */

if (
  featuredWindow &&
  featuredMarquee &&
  featuredSetOriginal &&
  featuredSetDuplicate
) {

  /* ===================================================
     DUPLICATE THE 7 STORIES FOR SEAMLESS LOOPING
     =================================================== */

  featuredSetDuplicate.innerHTML =
    featuredSetOriginal.innerHTML;


  /* ===================================================
     MOTION SETTINGS
     =================================================== */

  const reduceMotion =
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );


  let featuredOffset = 0;

  let lastFrameTime = null;

  let featuredPaused = false;

  let manualPauseUntil = 0;


  /*
    Very slow automatic movement.

    IMPORTANT:
    Hovering does NOT pause the carousel.
  */

  const featuredSpeed = 64;


  /* ===================================================
     MEASURE ONE COMPLETE SET
     =================================================== */

  function getOriginalSetWidth() {

    return (
      featuredSetOriginal
        .getBoundingClientRect()
        .width
    );

  }


  /* ===================================================
     DRAW POSITION
     =================================================== */

  function drawFeatured() {

    featuredMarquee.style.transform =
      `translate3d(${-featuredOffset}px, 0, 0)`;

  }


  /* ===================================================
     CONTINUOUS AUTO MOVEMENT
     =================================================== */

  function animateFeatured(time) {

    if (lastFrameTime === null) {

      lastFrameTime = time;

    }


    const deltaSeconds =
      Math.min(
        (time - lastFrameTime) / 1000,
        0.05
      );


    lastFrameTime = time;


    const originalWidth =
      getOriginalSetWidth();


    const currentlyPaused =
      featuredPaused ||
      Date.now() < manualPauseUntil ||
      reduceMotion.matches;


    if (
      !currentlyPaused &&
      originalWidth > 0
    ) {

      featuredOffset +=
        featuredSpeed *
        deltaSeconds;


      /*
        Seamlessly wrap after one
        complete seven-story set.
      */

      if (
        featuredOffset >=
        originalWidth
      ) {

        featuredOffset -=
          originalWidth;

      }


      drawFeatured();

    }


    window.requestAnimationFrame(
      animateFeatured
    );

  }


  window.requestAnimationFrame(
    animateFeatured
  );


  /* ===================================================
     HOVER BEHAVIOR
     =================================================== */

  /*
    Intentionally empty.

    Hovering over Featured must NOT
    pause or alter automatic scrolling.
  */


  /* ===================================================
     TOUCH
     =================================================== */

  function startTouchInteraction() {

    featuredPaused = true;

  }


  function finishTouchInteraction() {

    featuredPaused = false;


    /*
      Small delay after actual touch interaction.
    */

    manualPauseUntil =
      Date.now() + 1200;

  }


  featuredWindow.addEventListener(
    "touchstart",
    startTouchInteraction,
    {
      passive: true
    }
  );


  featuredWindow.addEventListener(
    "touchend",
    finishTouchInteraction,
    {
      passive: true
    }
  );


  featuredWindow.addEventListener(
    "touchcancel",
    finishTouchInteraction,
    {
      passive: true
    }
  );


  /* ===================================================
     CARD DISTANCE
     =================================================== */

  function getOneCardDistance() {

    const firstCard =
      featuredSetOriginal
        .querySelector(
          ".featured-card"
        );


    if (!firstCard) {

      return 300;

    }


    const setStyle =
      window.getComputedStyle(
        featuredSetOriginal
      );


    const gap =
      parseFloat(
        setStyle.gap
      ) || 16;


    return (
      firstCard
        .getBoundingClientRect()
        .width +
      gap
    );

  }


  /* ===================================================
     MANUAL POSITION CHANGE
     =================================================== */

  function moveFeaturedBy(distance) {

    const originalWidth =
      getOriginalSetWidth();


    if (originalWidth <= 0) {

      return;

    }


    featuredOffset +=
      distance;


    /*
      Wrap backward.
    */

    while (
      featuredOffset < 0
    ) {

      featuredOffset +=
        originalWidth;

    }


    /*
      Wrap forward.
    */

    while (
      featuredOffset >=
      originalWidth
    ) {

      featuredOffset -=
        originalWidth;

    }


    /*
      Brief pause only because the user
      deliberately changed the position.

      Hovering does not trigger this.
    */

    manualPauseUntil =
      Date.now() + 1200;


    drawFeatured();

  }


  /* ===================================================
     PREVIOUS ARROW
     =================================================== */

  if (featuredPrevious) {

    featuredPrevious.addEventListener(
      "click",

      function () {

        moveFeaturedBy(
          -getOneCardDistance()
        );

      }
    );

  }


  /* ===================================================
     NEXT ARROW
     =================================================== */

  if (featuredNext) {

    featuredNext.addEventListener(
      "click",

      function () {

        moveFeaturedBy(
          getOneCardDistance()
        );

      }
    );

  }


  /* ===================================================
     TRACKPAD / SHIFT + WHEEL
     =================================================== */

  featuredWindow.addEventListener(
    "wheel",

    function (event) {

      const horizontalGesture =
        Math.abs(event.deltaX) >
        Math.abs(event.deltaY);


      if (
        horizontalGesture ||
        event.shiftKey
      ) {

        event.preventDefault();


        const delta =
          event.shiftKey
            ? event.deltaY
            : event.deltaX;


        moveFeaturedBy(delta);

      }

    },

    {
      passive: false
    }
  );


  /* ===================================================
     POINTER / MOUSE DRAG
     =================================================== */

  let pointerActive = false;

let pointerStartX = 0;

let pointerStartOffset = 0;

let pointerMoved = false;

let pointerStartCard = null;


  featuredWindow.addEventListener(
  "pointerdown",

  function (event) {

    pointerActive = true;

    pointerMoved = false;

    pointerStartX =
      event.clientX;

    pointerStartOffset =
      featuredOffset;


    /*
      Remember whether the pointer began
      on a real clickable Featured story.

      This survives pointer capture.
    */

    pointerStartCard =
      event.target.closest(
        ".featured-card-clickable"
      );


    featuredPaused = true;


    featuredWindow.setPointerCapture(
      event.pointerId
    );

  }
);


  featuredWindow.addEventListener(
  "pointermove",

  function (event) {

    if (!pointerActive) {
      return;
    }


    const movement =
      event.clientX -
      pointerStartX;


    /*
      A small amount of pointer movement
      is normal during a click.

      Only treat the interaction as dragging
      after the pointer moves more than 6px.
    */

    if (
      Math.abs(movement) > 6
    ) {

      pointerMoved = true;

    }


    if (!pointerMoved) {
      return;
    }


    featuredOffset =
      pointerStartOffset -
      movement;


    const originalWidth =
      getOriginalSetWidth();


    if (originalWidth > 0) {

      while (
        featuredOffset < 0
      ) {

        featuredOffset +=
          originalWidth;

      }


      while (
        featuredOffset >=
        originalWidth
      ) {

        featuredOffset -=
          originalWidth;

      }

    }


    drawFeatured();

  }
);


  function finishFeaturedDrag() {

  if (!pointerActive) {
    return;
  }


  const clickedCard =
    pointerStartCard;


  const wasDrag =
    pointerMoved;


  pointerActive = false;

  pointerMoved = false;

  pointerStartCard = null;

  featuredPaused = false;


  /*
    If the pointer started on a real story
    and did not move enough to count as a
    drag, open the article.

    The carousel continues moving normally.
  */

  if (
    !wasDrag &&
    clickedCard
  ) {

    const articleUrl =
      clickedCard.dataset.articleUrl;


    if (articleUrl) {

      window.location.href =
        articleUrl;

      return;

    }

  }


  /*
    Pause briefly only after an actual drag.
  */

  if (wasDrag) {

    manualPauseUntil =
      Date.now() + 1200;

  }

}


  featuredWindow.addEventListener(
  "pointerup",
  finishFeaturedDrag
);

featuredWindow.addEventListener(
  "pointercancel",
  finishFeaturedDrag
);


  /* ===================================================
     WINDOW RESIZE
     =================================================== */

  window.addEventListener(
    "resize",

    function () {

      const originalWidth =
        getOriginalSetWidth();


      if (
        originalWidth > 0 &&
        featuredOffset >=
          originalWidth
      ) {

        featuredOffset =
          featuredOffset %
          originalWidth;


        drawFeatured();

      }

    }
  );

}