/* =====================================================
   THE MAINZ
   Featured Data Renderer
   ===================================================== */

const featuredData =
  window.featuredStories;

const featuredOriginal =
  document.getElementById(
    "featuredSetOriginal"
  );

const featuredRendererWindow =
  document.getElementById(
    "featuredRendererWindow"
  );


/* =====================================================
   CREATE ONE FEATURED CARD
   ===================================================== */

function createFeaturedCard(story) {

  const card =
    document.createElement("article");


  card.className =
    "featured-card";


  card.dataset.storyId =
    story.id;


  /*
    Store the destination directly in
    the HTML so the duplicated carousel
    card receives it too.
  */

  if (story.articleUrl) {

    card.classList.add(
      "featured-card-clickable"
    );


    card.dataset.articleUrl =
      story.articleUrl;


    card.setAttribute(
      "role",
      "link"
    );


    card.setAttribute(
      "tabindex",
      "0"
    );


    card.setAttribute(
      "aria-label",
      `Read ${story.title}`
    );

  }


  /* ===================================================
     THUMBNAIL
     =================================================== */

  const thumbnail =
    document.createElement("div");


  thumbnail.className =
    "featured-thumbnail";


  thumbnail.setAttribute(
    "aria-hidden",
    "true"
  );


  if (story.thumbnailClass) {

    thumbnail.classList.add(
      story.thumbnailClass
    );

  }


  if (story.image) {

    thumbnail.style.backgroundImage =
      `linear-gradient(
        to top,
        rgba(5, 7, 10, 0.58),
        rgba(5, 7, 10, 0.08) 52%,
        transparent 76%
      ),
      url("${story.image}")`;


    thumbnail.style.backgroundSize =
      "cover";


    thumbnail.style.backgroundPosition =
      "center";


    thumbnail.style.backgroundRepeat =
      "no-repeat";

  }


  /* ===================================================
     CARD BODY
     =================================================== */

  const body =
    document.createElement("div");


  body.className =
    "featured-card-body";


  body.innerHTML = `

    <div class="featured-category">
      ${story.category}
    </div>

    <h3>
      ${story.title}
    </h3>

    <p>
      ${story.summary}
    </p>

    <div class="featured-meta">

      <span>
        The Mainz
      </span>

      <span>
        ${story.meta}
      </span>

    </div>

  `;


  card.appendChild(
    thumbnail
  );


  card.appendChild(
    body
  );


  return card;

}


/* =====================================================
   RENDER FEATURED STORIES
   ===================================================== */

function renderFeaturedStories() {

  if (
    !featuredOriginal ||
    !Array.isArray(featuredData)
  ) {
    return;
  }


  featuredOriginal.innerHTML =
    "";


  featuredData.forEach(
    function (story) {

      featuredOriginal.appendChild(
        createFeaturedCard(story)
      );

    }
  );

}


/* =====================================================
   OPEN STORY
   Works for original and duplicated cards
   ===================================================== */

function openFeaturedStory(card) {

  const articleUrl =
    card.dataset.articleUrl;


  if (!articleUrl) {
    return;
  }


  window.location.href =
    articleUrl;

}


/* =====================================================
   DELEGATED CLICK HANDLER
   ===================================================== */

if (featuredRendererWindow) {

  featuredRendererWindow.addEventListener(
    "click",

    function (event) {

      const card =
        event.target.closest(
          ".featured-card-clickable"
        );


      if (
        !card ||
        !featuredRendererWindow.contains(card)
      ) {
        return;
      }


      openFeaturedStory(card);

    }
  );


  featuredRendererWindow.addEventListener(
    "keydown",

    function (event) {

      if (
        event.key !== "Enter" &&
        event.key !== " "
      ) {
        return;
      }


      const card =
        event.target.closest(
          ".featured-card-clickable"
        );


      if (
        !card ||
        !featuredRendererWindow.contains(card)
      ) {
        return;
      }


      event.preventDefault();

      openFeaturedStory(card);

    }
  );

}


/* =====================================================
   INITIAL RENDER
   ===================================================== */

renderFeaturedStories();