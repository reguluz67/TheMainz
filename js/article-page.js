/* =====================================================
   THE MAINZ
   Reusable Article Page Renderer
   ===================================================== */

const articleReader =
  document.getElementById("articleReader");

const articles =
  window.mainzArticles;

const reduceArticleMotion =
  window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );


/* =====================================================
   GET ARTICLE ID FROM URL
   ===================================================== */

const articleParams =
  new URLSearchParams(
    window.location.search
  );

const articleId =
  articleParams.get("id");


/* =====================================================
   FIND ARTICLE
   ===================================================== */

const article =
  articleId && articles
    ? articles[articleId]
    : null;


/* =====================================================
   ESCAPE TEXT
   ===================================================== */

function escapeArticleText(value) {

  const element =
    document.createElement("div");

  element.textContent =
    value || "";

  return element.innerHTML;

}


/* =====================================================
   RENDER NOT FOUND
   ===================================================== */

function renderArticleNotFound() {

  if (!articleReader) {
    return;
  }


  articleReader.innerHTML = `

    <div class="article-not-found">

      <h1>
        Story not found
      </h1>

      <p>
        This story could not be found in
        The Mainz article library.
      </p>

      <a href="index.html#featured">
        ← Back to Featured
      </a>

    </div>

  `;

}


/* =====================================================
   BUILD ARTICLE BODY
   ===================================================== */

function buildArticleSections(
  sections
) {

  if (!Array.isArray(sections)) {
    return "";
  }


  return sections
    .map(function (section) {

      if (
        section.type ===
        "pause"
      ) {

        return `
          <div
            class="article-pause"
            aria-hidden="true"
          ></div>
        `;

      }


      if (
        section.type ===
        "paragraph"
      ) {

        return `

          <p class="article-paragraph">
            ${escapeArticleText(
              section.text
            )}
          </p>

        `;

      }


      return "";

    })
    .join("");

}


/* =====================================================
   RENDER ARTICLE
   ===================================================== */

function renderArticle() {

  if (
    !articleReader ||
    !article
  ) {

    renderArticleNotFound();

    return;

  }


  /*
    Update browser title.
  */

  document.title =
    `${article.title} | The Mainz`;


  const articleImage =
    article.image
      ? `

        <div class="article-image">

          <img
            src="${escapeArticleText(
              article.image
            )}"
            alt=""
          >

        </div>

      `
      : "";


  const bodyContent =
    buildArticleSections(
      article.sections
    );


  articleReader.innerHTML = `

    <article
      class="article-paper article-paper-hidden"
    >

      ${articleImage}


      <header class="article-header">

        <div class="article-kicker">

          ${escapeArticleText(
            article.type
          )}

          ·

          ${escapeArticleText(
            article.category
          )}

        </div>


        <h1 class="article-title">

          ${escapeArticleText(
            article.title
          )}

        </h1>


        <p class="article-deck">

          ${escapeArticleText(
            article.deck
          )}

        </p>


        <div class="article-meta">

          <span>

            ${escapeArticleText(
              article.publication
            )}

          </span>

          <span
            class="article-meta-dot"
            aria-hidden="true"
          ></span>

          <span>

            ${escapeArticleText(
              article.type
            )}

          </span>

        </div>

      </header>


      <div class="article-divider">
        <span></span>
      </div>


      <div class="article-body">

        ${bodyContent}


        <div
          class="article-closing"
        >

          <p>

            ${escapeArticleText(
              article.closing
            )}

          </p>

        </div>


        <div class="article-end">

          The Mainz ·
          ${escapeArticleText(
            article.type
          )}

        </div>

      </div>

    </article>

  `;


  startArticleAnimation();

}


/* =====================================================
   ARTICLE ENTRANCE
   ===================================================== */

function startArticleAnimation() {

  const paper =
    document.querySelector(
      ".article-paper"
    );


  if (!paper) {
    return;
  }


  if (
    reduceArticleMotion.matches
  ) {

    paper.classList.remove(
      "article-paper-hidden"
    );

    paper.classList.add(
      "article-paper-visible"
    );


    document
      .querySelectorAll(
        ".article-paragraph, .article-closing"
      )
      .forEach(function (element) {

        element.classList.add(
          "article-reveal-visible"
        );

      });


    return;

  }


  /*
    Paper settles into place.
  */

  requestAnimationFrame(
    function () {

      requestAnimationFrame(
        function () {

          paper.classList.remove(
            "article-paper-hidden"
          );

          paper.classList.add(
            "article-paper-visible"
          );

        }
      );

    }
  );


  setupParagraphReveal();

}


/* =====================================================
   SCROLL PARAGRAPH REVEAL
   ===================================================== */

function setupParagraphReveal() {

  const revealElements =
    document.querySelectorAll(
      ".article-paragraph, .article-closing"
    );


  const observer =
    new IntersectionObserver(

      function (entries) {

        entries.forEach(
          function (entry) {

            const element =
              entry.target;


            if (
              entry.isIntersecting
            ) {

              element.classList.remove(
                "article-reveal-hidden"
              );

              element.classList.add(
                "article-reveal-visible"
              );

            } else {

              /*
                Reset when completely out
                of view so the reveal can
                replay when scrolling back.
              */

              element.classList.remove(
                "article-reveal-visible"
              );

              element.classList.add(
                "article-reveal-hidden"
              );

            }

          }
        );

      },

      {
        threshold: 0.10,

        rootMargin:
          "0px 0px -6% 0px"
      }

    );


  revealElements.forEach(
    function (element) {

      element.classList.add(
        "article-reveal-hidden"
      );

      observer.observe(
        element
      );

    }
  );

}


/* =====================================================
   INITIAL RENDER
   ===================================================== */

renderArticle();