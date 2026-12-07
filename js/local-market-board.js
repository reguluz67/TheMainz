/* =====================================================
   THE MAINZ
   LIVE LOCAL FX SPLIT-FLAP BOARD
   ===================================================== */


/* =====================================================
   DOM
   ===================================================== */

const mainzLocalFxBoard =
  document.getElementById(
    "localMarketBoard"
  );

const mainzLocalFxCountry =
  document.getElementById(
    "localMarketCountry"
  );

const mainzLocalFxStocks =
  document.getElementById(
    "localMarketStocks"
  );

const mainzLocalFxReducedMotion =
  window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );


/* =====================================================
   SETTINGS
   ===================================================== */

/*
  If Cloudflare assigned a different address
  to mainz-fx, change only this one line.
*/

const mainzLocalFxEndpoint =
  "https://mainz-fx.mab-official.workers.dev";


/*
  The provider refreshes the source data
  around every 60 seconds.

  Refresh slightly after that interval.
*/

const mainzLocalFxRefreshInterval =
  65000;


/*
  Random mechanical flip timing.
*/

const mainzLocalFxMinFlipDelay =
  1200;

const mainzLocalFxMaxFlipDelay =
  3500;


/* =====================================================
   STATE
   ===================================================== */

let mainzLocalFxPayload =
  null;

let mainzLocalFxQuotes =
  [];

let mainzLocalFxVisibleCount =
  0;

let mainzLocalFxSlotIndexes =
  [];

let mainzLocalFxNextQuoteIndex =
  0;

let mainzLocalFxLastFlippedSlot =
  -1;

let mainzLocalFxFlipTimer =
  null;

let mainzLocalFxRefreshTimer =
  null;


/* =====================================================
   RESPONSIVE SLOT COUNT
   ===================================================== */

function getMainzLocalFxVisibleCount() {

  const width =
    window.innerWidth;


  if (width <= 700) {
    return 3;
  }


  if (width <= 1000) {
    return 5;
  }


  return 7;

}


/* =====================================================
   SAFE TEXT
   ===================================================== */

function setMainzLocalFxText(
  element,
  value
) {

  if (!element) {
    return;
  }


  element.textContent =
    value == null
      ? ""
      : String(value);

}


/* =====================================================
   FLAG
   ===================================================== */

function getMainzCountryFlag(
  countryCode
) {

  if (
    typeof countryCode !== "string" ||
    countryCode.length !== 2
  ) {

    return "🌐";

  }


  return countryCode
    .toUpperCase()
    .replace(
      /./g,
      function (character) {

        return String
          .fromCodePoint(
            127397 +
            character.charCodeAt()
          );

      }
    );

}


/* =====================================================
   RATE FORMAT
   ===================================================== */

function formatMainzFxRate(
  quote
) {

  const rate =
    Number(quote?.rate);


  if (
    !Number.isFinite(rate)
  ) {

    return "Unavailable";

  }


  /*
    Very small cross-rates such as JPY/PHP
    need more decimal places.
  */

  if (Math.abs(rate) < 1) {

    return rate.toLocaleString(
      "en-US",
      {
        minimumFractionDigits: 4,
        maximumFractionDigits: 6
      }
    );

  }


  if (Math.abs(rate) < 10) {

    return rate.toLocaleString(
      "en-US",
      {
        minimumFractionDigits: 3,
        maximumFractionDigits: 5
      }
    );

  }


  return rate.toLocaleString(
    "en-US",
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 4
    }
  );

}


/* =====================================================
   BUILD ONE FACE
   ===================================================== */

function createMainzLocalFxFace(
  quote
) {

  const face =
    document.createElement(
      "div"
    );


  face.className =
    "local-stock-face";


  /*
    Reuse the existing three-column CSS.

    The third column shows a genuine LIVE
    indicator rather than a fabricated
    percentage change.
  */

  const symbol =
    document.createElement(
      "span"
    );


  symbol.className =
    "local-stock-symbol";


  setMainzLocalFxText(
    symbol,
    quote?.pair || "FX"
  );


  const price =
    document.createElement(
      "span"
    );


  price.className =
    "local-stock-price";


  setMainzLocalFxText(
    price,
    formatMainzFxRate(
      quote
    )
  );


  const status =
    document.createElement(
      "span"
    );


  status.className =
    "local-stock-change is-flat";


  setMainzLocalFxText(
    status,
    "LIVE"
  );


  face.appendChild(
    symbol
  );


  face.appendChild(
    price
  );


  face.appendChild(
    status
  );


  return face;

}


/* =====================================================
   BUILD ONE SLOT
   ===================================================== */

function createMainzLocalFxCell(
  quote,
  quoteIndex
) {

  const cell =
    document.createElement(
      "div"
    );


  cell.className =
    "local-stock";


  cell.dataset.quoteIndex =
    String(quoteIndex);


  const windowElement =
    document.createElement(
      "div"
    );


  windowElement.className =
    "local-stock-window";


  windowElement.appendChild(
    createMainzLocalFxFace(
      quote
    )
  );


  cell.appendChild(
    windowElement
  );


  return cell;

}


/* =====================================================
   FETCH LIVE FX
   ===================================================== */

async function fetchMainzLocalFxData() {

  const response =
    await fetch(
      mainzLocalFxEndpoint,
      {
        method: "GET",
        cache: "no-store"
      }
    );


  if (!response.ok) {

    throw new Error(
      `FX service returned ${response.status}`
    );

  }


  const payload =
    await response.json();


  if (
    !payload ||
    !Array.isArray(
      payload.quotes
    ) ||
    payload.quotes.length === 0
  ) {

    throw new Error(
      "FX response contains no quotes."
    );

  }


  const validQuotes =
    payload.quotes.filter(
      function (quote) {

        return (
          quote &&
          typeof quote.pair ===
            "string" &&
          Number.isFinite(
            Number(quote.rate)
          )
        );

      }
    );


  if (
    validQuotes.length === 0
  ) {

    throw new Error(
      "FX response contains no valid rates."
    );

  }


  return {

    ...payload,

    quotes:
      validQuotes

  };

}


/* =====================================================
   COUNTRY LABEL
   ===================================================== */

function updateMainzLocalFxLabel() {

  if (
    !mainzLocalFxCountry ||
    !mainzLocalFxPayload
  ) {

    return;

  }


  const country =
    mainzLocalFxPayload.country ||
    "";


  const currency =
    mainzLocalFxPayload.currency ||
    "FX";


  const flag =
    getMainzCountryFlag(
      country
    );


  setMainzLocalFxText(
    mainzLocalFxCountry,
    `${flag} ${currency} FX`
  );

}


/* =====================================================
   INITIAL SLOT ASSIGNMENTS
   ===================================================== */

function resetMainzLocalFxAssignments() {

  mainzLocalFxSlotIndexes =
    [];


  for (
    let slot = 0;
    slot < mainzLocalFxVisibleCount;
    slot += 1
  ) {

    mainzLocalFxSlotIndexes.push(
      slot %
      mainzLocalFxQuotes.length
    );

  }


  mainzLocalFxNextQuoteIndex =
    mainzLocalFxVisibleCount %
    mainzLocalFxQuotes.length;

}


/* =====================================================
   RENDER BOARD
   ===================================================== */

function renderMainzLocalFxBoard() {

  if (
    !mainzLocalFxStocks ||
    mainzLocalFxQuotes.length === 0
  ) {

    return;

  }


  mainzLocalFxStocks.innerHTML =
    "";


  mainzLocalFxStocks.style
    .setProperty(
      "--local-stock-count",
      mainzLocalFxVisibleCount
    );


  resetMainzLocalFxAssignments();


  mainzLocalFxSlotIndexes
    .forEach(
      function (
        quoteIndex
      ) {

        mainzLocalFxStocks
          .appendChild(

            createMainzLocalFxCell(

              mainzLocalFxQuotes[
                quoteIndex
              ],

              quoteIndex

            )

          );

      }
    );

}


/* =====================================================
   FLIP ONE SLOT
   ===================================================== */

function flipMainzLocalFxSlot(
  cell,
  quote,
  quoteIndex
) {

  const windowElement =
    cell.querySelector(
      ".local-stock-window"
    );


  const oldFace =
    windowElement?.querySelector(
      ".local-stock-face"
    );


  if (
    !windowElement ||
    !oldFace
  ) {

    return;

  }


  cell.dataset.quoteIndex =
    String(quoteIndex);


  if (
    mainzLocalFxReducedMotion
      .matches
  ) {

    windowElement.innerHTML =
      "";


    windowElement.appendChild(
      createMainzLocalFxFace(
        quote
      )
    );


    return;

  }


  oldFace.classList.add(
    "is-flipping-out"
  );


  setTimeout(
    function () {

      const newFace =
        createMainzLocalFxFace(
          quote
        );


      newFace.classList.add(
        "is-flipping-in"
      );


      windowElement.innerHTML =
        "";


      windowElement.appendChild(
        newFace
      );


      setTimeout(
        function () {

          newFace.classList.remove(
            "is-flipping-in"
          );

        },
        360
      );

    },
    230
  );

}


/* =====================================================
   PICK RANDOM SLOT
   ===================================================== */

function getMainzRandomFxSlot(
  cellCount
) {

  let slot =
    Math.floor(
      Math.random() *
      cellCount
    );


  if (
    cellCount > 1 &&
    slot ===
      mainzLocalFxLastFlippedSlot
  ) {

    slot =
      (
        slot +
        1 +
        Math.floor(
          Math.random() *
          (cellCount - 1)
        )
      ) %
      cellCount;

  }


  mainzLocalFxLastFlippedSlot =
    slot;


  return slot;

}


/* =====================================================
   RANDOM SINGLE-SLOT FLIP
   ===================================================== */

function flipRandomMainzLocalFxSlot() {

  if (
    !mainzLocalFxStocks ||
    mainzLocalFxQuotes.length === 0
  ) {

    return;

  }


  const cells =
    Array.from(
      mainzLocalFxStocks
        .querySelectorAll(
          ".local-stock"
        )
    );


  if (cells.length === 0) {
    return;
  }


  const slot =
    getMainzRandomFxSlot(
      cells.length
    );


  let quoteIndex =
    mainzLocalFxNextQuoteIndex %
    mainzLocalFxQuotes.length;


  /*
    On seven-slot desktop, all seven pairs
    are already visible.

    In that case, refresh the chosen cell
    with its latest live value instead of
    introducing duplicate pairs.
  */

  if (
    cells.length >=
    mainzLocalFxQuotes.length
  ) {

    quoteIndex =
      Number(
        cells[slot]
          .dataset.quoteIndex
      );


    if (
      !Number.isInteger(
        quoteIndex
      )
    ) {

      quoteIndex =
        slot %
        mainzLocalFxQuotes.length;

    }

  } else {

    /*
      Tablet/mobile have fewer slots than
      available pairs, so cycle a new pair
      into the randomly chosen position.
    */

    mainzLocalFxNextQuoteIndex =
      (
        mainzLocalFxNextQuoteIndex +
        1
      ) %
      mainzLocalFxQuotes.length;

  }


  mainzLocalFxSlotIndexes[
    slot
  ] =
    quoteIndex;


  flipMainzLocalFxSlot(

    cells[slot],

    mainzLocalFxQuotes[
      quoteIndex
    ],

    quoteIndex

  );

}


/* =====================================================
   RANDOM FLIP SCHEDULER
   ===================================================== */

function scheduleMainzLocalFxFlip() {

  if (
    mainzLocalFxFlipTimer
  ) {

    clearTimeout(
      mainzLocalFxFlipTimer
    );

  }


  const delayRange =
    mainzLocalFxMaxFlipDelay -
    mainzLocalFxMinFlipDelay;


  const delay =
    mainzLocalFxMinFlipDelay +
    Math.floor(
      Math.random() *
      delayRange
    );


  mainzLocalFxFlipTimer =
    setTimeout(
      function () {

        flipRandomMainzLocalFxSlot();

        scheduleMainzLocalFxFlip();

      },
      delay
    );

}


/* =====================================================
   REFRESH LIVE DATA
   ===================================================== */

async function refreshMainzLocalFxData() {

  try {

    const payload =
      await fetchMainzLocalFxData();


    mainzLocalFxPayload =
      payload;


    mainzLocalFxQuotes =
      payload.quotes;


    updateMainzLocalFxLabel();


    /*
      Preserve current slot assignments and
      update their values from fresh quotes.
    */

    const cells =
      Array.from(
        mainzLocalFxStocks
          ?.querySelectorAll(
            ".local-stock"
          ) || []
      );


    cells.forEach(
      function (
        cell,
        slot
      ) {

        let quoteIndex =
          Number(
            cell.dataset.quoteIndex
          );


        if (
          !Number.isInteger(
            quoteIndex
          ) ||
          !mainzLocalFxQuotes[
            quoteIndex
          ]
        ) {

          quoteIndex =
            slot %
            mainzLocalFxQuotes.length;

        }


        flipMainzLocalFxSlot(

          cell,

          mainzLocalFxQuotes[
            quoteIndex
          ],

          quoteIndex

        );

      }
    );


  } catch (error) {

    /*
      Keep the last successfully loaded
      rates on screen if a refresh fails.
    */

    console.warn(
      "The Mainz FX refresh failed.",
      error
    );

  }

}


/* =====================================================
   PERIODIC REFRESH
   ===================================================== */

function startMainzLocalFxRefresh() {

  if (
    mainzLocalFxRefreshTimer
  ) {

    clearInterval(
      mainzLocalFxRefreshTimer
    );

  }


  mainzLocalFxRefreshTimer =
    setInterval(
      refreshMainzLocalFxData,
      mainzLocalFxRefreshInterval
    );

}


/* =====================================================
   RESPONSIVE REBUILD
   ===================================================== */

function rebuildMainzLocalFxBoard() {

  if (
    mainzLocalFxQuotes.length === 0
  ) {

    return;

  }


  const nextVisibleCount =
    getMainzLocalFxVisibleCount();


  if (
    nextVisibleCount ===
    mainzLocalFxVisibleCount
  ) {

    return;

  }


  mainzLocalFxVisibleCount =
    nextVisibleCount;


  renderMainzLocalFxBoard();

}


/* =====================================================
   INITIALIZE
   ===================================================== */

async function initializeMainzLocalFxBoard() {

  if (
    !mainzLocalFxBoard ||
    !mainzLocalFxStocks
  ) {

    return;

  }


  try {

    mainzLocalFxPayload =
      await fetchMainzLocalFxData();


    mainzLocalFxQuotes =
      mainzLocalFxPayload.quotes;


    mainzLocalFxVisibleCount =
      getMainzLocalFxVisibleCount();


    updateMainzLocalFxLabel();


    renderMainzLocalFxBoard();


    mainzLocalFxBoard
      .classList
      .add(
        "local-market-board-ready"
      );


    scheduleMainzLocalFxFlip();


    startMainzLocalFxRefresh();


  } catch (error) {

    /*
      Do not leave an empty 31px strip
      if the service fails initially.
    */

    mainzLocalFxBoard.hidden =
      true;


    console.warn(
      "The Mainz live FX board could not start.",
      error
    );

  }

}


/* =====================================================
   RESIZE
   ===================================================== */

window.addEventListener(
  "resize",
  rebuildMainzLocalFxBoard
);


/* =====================================================
   START
   ===================================================== */

initializeMainzLocalFxBoard();