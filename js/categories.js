/* =====================================================
   THE MAINZ
   Explore Category Animation
   ===================================================== */

const exploreSection =
  document.getElementById("categories");

const exploreRows =
  document.querySelectorAll(".explore-row");

const reduceExploreMotion =
  window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );


/* =====================================================
   INDIVIDUAL ROW OBSERVER
   ===================================================== */

/*
  Each Explore row reveals independently.

  When a row begins entering the viewport:
  - it slides from left to right
  - it fades in

  When that row completely leaves the viewport:
  - it resets
  - scrolling back to it replays the animation
*/

if (
  exploreRows.length > 0 &&
  !reduceExploreMotion.matches
) {

  const exploreObserver =
    new IntersectionObserver(

      function (entries) {

        entries.forEach(
          function (entry) {

            const row =
              entry.target;


            if (entry.isIntersecting) {

              row.classList.remove(
                "explore-hidden"
              );

              row.classList.add(
                "explore-visible"
              );

            } else {

              row.classList.remove(
                "explore-visible"
              );

              row.classList.add(
                "explore-hidden"
              );

            }

          }
        );

      },

      {
        threshold: 0.08,

        rootMargin:
          "0px 0px -4% 0px"
      }

    );


  exploreRows.forEach(
    function (row, index) {

      /*
        Slight sequential stagger.
      */

      row.style.setProperty(
        "--explore-delay",
        `${index * 65}ms`
      );


      /*
        Start every row hidden.
      */

      row.classList.add(
        "explore-hidden"
      );


      exploreObserver.observe(row);

    }
  );

}


/* =====================================================
   REDUCED MOTION
   ===================================================== */

else {

  exploreRows.forEach(
    function (row) {

      row.classList.remove(
        "explore-hidden"
      );

      row.classList.add(
        "explore-visible"
      );

    }
  );

}


/* =====================================================
   EXPLORE → LATEST CATEGORY CONNECTION
   ===================================================== */

/*
  Clicking an Explore category:

  1. Finds the corresponding Latest pill.
  2. Clicks that pill so the correct seven
     stories are loaded.
  3. The existing #latest href scrolls the
     visitor to Latest.

  No duplicate Latest rendering logic is
  needed here.
*/

exploreRows.forEach(
  function (row) {

    row.addEventListener(
      "click",

      function () {

        const category =
          row.dataset.explore;


        if (!category) {
          return;
        }


        const latestButton =
          document.querySelector(
            `.latest-filter[data-category="${category}"]`
          );


        if (latestButton) {

          latestButton.click();

        }

      }
    );

  }
);