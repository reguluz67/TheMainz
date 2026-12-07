/* =====================================================
   THE MAINZ
   Modular Market Ticker
   ===================================================== */

const mainzMarketTicker =
  document.getElementById(
    "marketTicker"
  );

const mainzMarketTickerFeed =
  document.getElementById(
    "marketTickerFeed"
  );

const mainzMarketTickerRegion =
  document.getElementById(
    "marketTickerRegion"
  );


/* =====================================================
   SETTINGS
   ===================================================== */

/*
  Country detection remains disabled
  during the first stable ticker test.
*/

const mainzMarketLocationEnabled =
  true;


/* =====================================================
   SAFE DEFAULT REGION
   ===================================================== */

function getDefaultMarketRegion() {

  if (
    window.mainzDefaultMarketRegion
  ) {

    return (
      window.mainzDefaultMarketRegion
    );

  }


  return {

    label:
      "Global Markets",

    flag:
      "🌐",

    markets: [

      {
        symbol:
          "TVC:SPX",

        label:
          "S&P 500"
      },

      {
        symbol:
          "NASDAQ:IXIC",

        label:
          "Nasdaq"
      },

      {
        symbol:
          "BITSTAMP:BTCUSD",

        label:
          "Bitcoin"
      },

      {
        symbol:
          "TVC:GOLD",

        label:
          "Gold"
      }

    ]

  };

}


/* =====================================================
   REMOVE DUPLICATES
   ===================================================== */

function uniqueMarkets(markets) {

  const seen =
    new Set();


  return markets.filter(
    function (market) {

      if (
        !market ||
        !market.symbol ||
        seen.has(market.symbol)
      ) {

        return false;

      }


      seen.add(
        market.symbol
      );


      return true;

    }
  );

}


/* =====================================================
   BUILD FINAL MARKET LIST
   ===================================================== */

function buildMarketList(region) {

  const regionalMarkets =
    Array.isArray(region?.markets)
      ? region.markets
      : [];


  const globalMarkets =
    Array.isArray(
      window.mainzGlobalMarkets
    )
      ? window.mainzGlobalMarkets
      : [];


  return uniqueMarkets(
    [
      ...regionalMarkets,
      ...globalMarkets
    ]
  );

}


/* =====================================================
   REGION LABEL
   ===================================================== */

function updateMarketRegionLabel(
  region
) {

  if (
    !mainzMarketTickerRegion
  ) {
    return;
  }


  mainzMarketTickerRegion.textContent =
    `${region.flag || "🌐"} ${
      region.label ||
      "Global Markets"
    }`;

}


/* =====================================================
   RENDER TRADINGVIEW LEGACY TICKER
   ===================================================== */

function renderTradingViewTicker(
  region
) {

  if (
    !mainzMarketTickerFeed
  ) {
    return;
  }


  const markets =
    buildMarketList(
      region
    );


  if (
    markets.length === 0
  ) {

    mainzMarketTickerFeed
      .innerHTML =
      '<span class="market-ticker-unavailable">Market data unavailable.</span>';

    return;

  }


  /*
    TradingView legacy widget expects:

    {
      description: "Bitcoin",
      proName: "BITSTAMP:BTCUSD"
    }
  */

  const symbols =
    markets.map(
      function (market) {

        return {

          description:
            market.label || "",

          proName:
            market.symbol

        };

      }
    );


  /*
    Remove the loading placeholder.
  */

  mainzMarketTickerFeed
    .innerHTML =
    "";


  /*
    Widget container.
  */

  const widgetContainer =
    document.createElement(
      "div"
    );


  widgetContainer.className =
    "tradingview-widget-container";


  const widgetTarget =
    document.createElement(
      "div"
    );


  widgetTarget.className =
    "tradingview-widget-container__widget";


  widgetContainer.appendChild(
    widgetTarget
  );


  /*
    TradingView embed script.

    The JSON configuration must be placed
    inside the script element before it is
    appended to the page.
  */

  const widgetScript =
    document.createElement(
      "script"
    );


  widgetScript.type =
    "text/javascript";


  widgetScript.src =
    "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";


  widgetScript.async =
    true;


  widgetScript.textContent =
    JSON.stringify(
      {

        symbols:
          symbols,

        showSymbolLogo:
          true,

        colorTheme: 
          "dark",

        isTransparent:
          true,

        displayMode:
          "adaptive",

        locale:
          "en"

      }
    );


  widgetScript.addEventListener(
    "error",

    function () {

      mainzMarketTickerFeed
        .innerHTML =
        '<span class="market-ticker-unavailable">Market data temporarily unavailable.</span>';

    },

    {
      once: true
    }
  );


  widgetContainer.appendChild(
    widgetScript
  );


  mainzMarketTickerFeed
    .appendChild(
      widgetContainer
    );

}


/* =====================================================
   COUNTRY DETECTION PLACEHOLDER
   ===================================================== */

async function detectMarketCountry() {

  if (
    !mainzMarketLocationEnabled
  ) {

    return null;

  }


  const response =
    await fetch(
      "https://mainz-location.mab-official.workers.dev",
      {
        method: "GET",
        cache: "no-store"
      }
    );


  if (!response.ok) {

    throw new Error(
      "Location service unavailable."
    );

  }


  const data =
    await response.json();


  if (
    !data ||
    typeof data.country !== "string"
  ) {

    return null;

  }


  return data.country
    .trim()
    .toUpperCase();

}

/* =====================================================
   SELECT REGION
   ===================================================== */

function getMarketRegion(
  countryCode
) {

  if (
    countryCode &&
    window.mainzMarketRegions &&
    window.mainzMarketRegions[
      countryCode
    ]
  ) {

    return (
      window.mainzMarketRegions[
        countryCode
      ]
    );

  }


  return (
    getDefaultMarketRegion()
  );

}


/* =====================================================
   INITIALIZE
   ===================================================== */

async function initializeMarketTicker() {

  if (
    !mainzMarketTicker ||
    !mainzMarketTickerFeed
  ) {

    return;

  }


  let countryCode =
    null;


  try {

    countryCode =
      await detectMarketCountry();

  } catch (error) {

    countryCode =
      null;

  }

window.mainzDetectedCountry =
  countryCode;


  const region =
    getMarketRegion(
      countryCode
    );


  updateMarketRegionLabel(
    region
  );


  renderTradingViewTicker(
    region
  );


  mainzMarketTicker
    .classList
    .add(
      "market-ticker-ready"
    );

}


/* =====================================================
   START
   ===================================================== */

initializeMarketTicker();
