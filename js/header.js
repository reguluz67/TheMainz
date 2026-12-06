/* =====================================================
   THE MAINZ
   Header + Mobile Navigation
   ===================================================== */

const siteHeader =
  document.getElementById("siteHeader");

const menuButton =
  document.getElementById("menuButton");

const mobileMenu =
  document.getElementById("mobileMenu");


/* =====================================================
   MOBILE MENU
   ===================================================== */

function closeMobileMenu() {

  if (!mobileMenu || !menuButton) {
    return;
  }

  mobileMenu.classList.remove("open");

  menuButton.textContent = "☰";

  menuButton.setAttribute(
    "aria-label",
    "Open menu"
  );

  menuButton.setAttribute(
    "aria-expanded",
    "false"
  );
}


if (menuButton && mobileMenu) {

  menuButton.addEventListener(
    "click",
    function () {

      const isOpen =
        mobileMenu.classList.toggle("open");

      if (isOpen) {

        menuButton.textContent = "×";

        menuButton.setAttribute(
          "aria-label",
          "Close menu"
        );

        menuButton.setAttribute(
          "aria-expanded",
          "true"
        );

      } else {

        closeMobileMenu();

      }
    }
  );


  mobileMenu
    .querySelectorAll("a")
    .forEach(function (link) {

      link.addEventListener(
        "click",
        closeMobileMenu
      );

    });

}


/* =====================================================
   HEADER SCROLL FADE
   ===================================================== */

let lastScrollPosition = 0;

let scrollTicking = false;


function handleHeaderScroll() {

  if (!siteHeader) {
    return;
  }

  const currentScrollPosition =
    window.scrollY;


  /*
    Always show the header when the
    visitor is near the top of the page.
  */

  if (currentScrollPosition < 30) {

    siteHeader.classList.remove(
      "header-hidden"
    );

  }


  /*
    Scrolling DOWN:

    gradually hide the header.
  */

  else if (
    currentScrollPosition >
    lastScrollPosition + 2
  ) {

    siteHeader.classList.add(
      "header-hidden"
    );

    closeMobileMenu();

  }


  /*
    Scrolling UP:

    bring the header back.
  */

  else if (
    currentScrollPosition <
    lastScrollPosition - 2
  ) {

    siteHeader.classList.remove(
      "header-hidden"
    );

  }


  lastScrollPosition =
    Math.max(
      currentScrollPosition,
      0
    );


  scrollTicking = false;
}


window.addEventListener(
  "scroll",

  function () {

    if (!scrollTicking) {

      window.requestAnimationFrame(
        handleHeaderScroll
      );

      scrollTicking = true;

    }

  },

  {
    passive: true
  }
);


/* =====================================================
   RESIZE CLEANUP
   ===================================================== */

window.addEventListener(
  "resize",

  function () {

    /*
      If the user rotates a phone or
      returns to desktop width while the
      mobile menu is open, close it.
    */

    if (window.innerWidth > 760) {

      closeMobileMenu();

    }

  }
);