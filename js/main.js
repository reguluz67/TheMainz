/* =====================================================
   THE MAINZ
   Latest Category Switching + Repeating Blind Animation
   ===================================================== */

const latestList =
  document.getElementById("latestList");

const latestFilters =
  document.querySelectorAll(".latest-filter");

const latestStories =
  window.latestStories;

const reduceMotion =
  window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );


/* =====================================================
   CATEGORY DISPLAY NAMES
   ===================================================== */

const latestCategoryNames = {
  tech: "Tech",
  world: "World",
  business: "Business",
  environment: "Environment",
  travel: "Travel",
  people: "People",
  life: "Life"
};


/* =====================================================
   FIND ARTICLE CATEGORY
   Used by the mixed ALL view.
   ===================================================== */

function getArticleCategory(article) {

  if (article.thumbnail === "latest-tech") {
    return "tech";
  }

  if (article.thumbnail === "latest-world") {
    return "world";
  }

  if (article.thumbnail === "latest-business") {
    return "business";
  }

  if (article.thumbnail === "latest-environment") {
    return "environment";
  }

  if (article.thumbnail === "latest-travel") {
    return "travel";
  }

  if (article.thumbnail === "latest-people") {
    return "people";
  }

  if (article.thumbnail === "latest-life") {
    return "life";
  }

  return "tech";
}


/* =====================================================
   CREATE ONE ARTICLE ROW
   ===================================================== */

function createLatestRow(
  article,
  category,
  index
) {

  const row =
    document.createElement("article");


  /*
    Every new row starts as a closed blind.
  */

  row.className =
    "latest-row latest-entering";


  row.dataset.category =
    category;


  /*
    Category clicks still get the
    sequential 1 → 7 opening effect.
  */

  row.style.setProperty(
    "--latest-delay",
    `${index * 80}ms`
  );


  const categoryName =
    latestCategoryNames[category] ||
    category;


  row.innerHTML = `

    <div
      class="latest-thumbnail ${article.thumbnail}"
      aria-hidden="true"
    ></div>

    <div class="latest-content">

      <div class="latest-meta">

        <span
          class="latest-category ${category}"
        >
          ${categoryName}
        </span>

        <span class="latest-time">
          ${article.time}
        </span>

      </div>

      <h3>
        ${article.title}
      </h3>

      <p>
        ${article.description}
      </p>

    </div>

  `;


  return row;
}


/* =====================================================
   ARTICLE VISIBILITY OBSERVER
   ===================================================== */

const rowObserver =
  reduceMotion.matches
    ? null
    : new IntersectionObserver(

        function (entries) {

          entries.forEach(
            function (entry) {

              const row =
                entry.target;


              /*
                ROW ENTERS SCREEN

                Open that individual blind.
              */

              if (entry.isIntersecting) {

                row.classList.remove(
                  "latest-entering"
                );

                row.classList.add(
                  "latest-open"
                );

              }


              /*
                ROW COMPLETELY LEAVES SCREEN

                Close/reset it again.

                When the visitor scrolls back,
                the animation will replay.
              */

              else {

                row.classList.remove(
                  "latest-open"
                );

                row.classList.add(
                  "latest-entering"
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


/* =====================================================
   OBSERVE CURRENT SEVEN ROWS
   ===================================================== */

function observeLatestRows() {

  if (!latestList) {
    return;
  }


  const rows =
    latestList.querySelectorAll(
      ".latest-row"
    );


  rows.forEach(
    function (row) {

      if (reduceMotion.matches) {

        row.classList.remove(
          "latest-entering"
        );

        row.classList.add(
          "latest-open"
        );

        return;
      }


      /*
        Remove category-click delay for
        future scroll-triggered appearances.

        The initial load can still stagger.
      */

      rowObserver.observe(row);

    }
  );

}


/* =====================================================
   INITIAL CATEGORY BLIND OPENING
   ===================================================== */

function openNewCategoryRows() {

  if (!latestList) {
    return;
  }


  const rows =
    latestList.querySelectorAll(
      ".latest-row"
    );


  if (reduceMotion.matches) {

    rows.forEach(
      function (row) {

        row.classList.remove(
          "latest-entering"
        );

        row.classList.add(
          "latest-open"
        );

      }
    );

    return;
  }


  requestAnimationFrame(

    function () {

      requestAnimationFrame(

        function () {

          rows.forEach(
            function (row) {

              /*
                Only open rows already inside
                the viewport.

                Rows farther down remain closed
                until scrolling reaches them.
              */

              const rect =
                row.getBoundingClientRect();


              const onScreen =
                rect.top < window.innerHeight &&
                rect.bottom > 0;


              if (onScreen) {

                row.classList.remove(
                  "latest-entering"
                );

                row.classList.add(
                  "latest-open"
                );

              }

            }
          );

        }

      );

    }

  );

}


/* =====================================================
   RENDER EXACTLY SEVEN STORIES
   ===================================================== */

function renderLatest(category) {

  if (
    !latestList ||
    !latestStories
  ) {
    return;
  }


  const articles =
    latestStories[category];


  if (!Array.isArray(articles)) {
    return;
  }


  /*
    Stop observing old rows before
    removing them.
  */

  if (rowObserver) {

    latestList
      .querySelectorAll(".latest-row")
      .forEach(
        function (row) {

          rowObserver.unobserve(row);

        }
      );

  }


  latestList.innerHTML = "";


  /*
    Create seven closed blinds.
  */

  articles
    .slice(0, 7)
    .forEach(
      function (article, index) {

        let articleCategory =
          category;


        if (category === "all") {

          articleCategory =
            getArticleCategory(article);

        }


        latestList.appendChild(
          createLatestRow(
            article,
            articleCategory,
            index
          )
        );

      }
    );


  /*
    Watch every new row.
  */

  observeLatestRows();


  /*
    Open whichever new rows are already
    visible when the category is clicked.
  */

  openNewCategoryRows();

}


/* =====================================================
   CATEGORY BUTTONS
   ===================================================== */

latestFilters.forEach(
  function (button) {

    button.addEventListener(
      "click",

      function () {

        const category =
          button.dataset.category;


        /*
          Update selected BTC-orange pill.
        */

        latestFilters.forEach(
          function (filterButton) {

            filterButton
              .classList
              .remove("active");

          }
        );


        button.classList.add(
          "active"
        );


        /*
          Load and animate seven stories.
        */

        renderLatest(category);

      }
    );

  }
);


/* =====================================================
   INITIAL PAGE LOAD
   ===================================================== */

renderLatest("all");