/* =====================================================
   THE MAINZ
   REGIONAL MARKET DATA
   ===================================================== */

/*
  This file contains market presets only.

  market-ticker.js will later:
  1. Detect the visitor's country.
  2. Select the matching preset.
  3. Render the appropriate market ticker.

  No location information is stored here.
*/


/* =====================================================
   GLOBAL ANCHORS

   These appear for visitors regardless
   of location.
   ===================================================== */

window.mainzGlobalMarkets = [

  {
    symbol: "FOREXCOM:SPXUSD",
    label: "S&P 500"
  },

  {
    symbol: "BITSTAMP:BTCUSD",
    label: "Bitcoin"
  },

  {
    symbol: "TVC:GOLD",
    label: "Gold"
  }

];


/* =====================================================
   REGIONAL PRESETS
   ===================================================== */

window.mainzMarketRegions = {


  /* ===================================================
     PHILIPPINES
     =================================================== */

  PH: {

  label:
    "Philippines",

  flag:
    "🇵🇭",

  markets: [

    {
      symbol: "FX_IDC:USDPHP",
      label: "USD/PHP"
    }

  ]

},


  /* ===================================================
     UNITED STATES
     =================================================== */

  US: {

    label:
      "United States",

    flag:
      "🇺🇸",

    markets: [

      {
        symbol: "FOREXCOM:SPXUSD",
        label: "S&P 500"
      },

      {
        symbol: "FOREXCOM:NSXUSD",
        label: "Nasdaq"
      },

      {
        symbol: "FOREXCOM:DJI",
        label: "Dow"
      }

    ]

  },


  /* ===================================================
     UNITED KINGDOM
     =================================================== */

  GB: {

    label:
      "United Kingdom",

    flag:
      "🇬🇧",

    markets: [

      {
        symbol: "TVC:UKX",
        label: "FTSE 100"
      },

      {
        symbol: "FX_IDC:GBPUSD",
        label: "GBP/USD"
      }

    ]

  },


  /* ===================================================
     JAPAN
     =================================================== */

  JP: {

    label:
      "Japan",

    flag:
      "🇯🇵",

    markets: [

      {
        symbol: "TVC:NI225",
        label: "Nikkei 225"
      },

      {
        symbol: "FX_IDC:USDJPY",
        label: "USD/JPY"
      }

    ]

  },


  /* ===================================================
     GERMANY
     =================================================== */

  DE: {

    label:
      "Germany",

    flag:
      "🇩🇪",

    markets: [

      {
        symbol: "XETR:DAX",
        label: "DAX"
      },

      {
        symbol: "FX_IDC:EURUSD",
        label: "EUR/USD"
      }

    ]

  },


  /* ===================================================
     CANADA
     =================================================== */

  CA: {

    label:
      "Canada",

    flag:
      "🇨🇦",

    markets: [

      {
        symbol: "TSX:TSX",
        label: "TSX"
      },

      {
        symbol: "FX_IDC:USDCAD",
        label: "USD/CAD"
      }

    ]

  },


  /* ===================================================
     AUSTRALIA
     =================================================== */

  AU: {

    label:
      "Australia",

    flag:
      "🇦🇺",

    markets: [

      {
        symbol: "ASX:XJO",
        label: "ASX 200"
      },

      {
        symbol: "FX_IDC:AUDUSD",
        label: "AUD/USD"
      }

    ]

  },


  /* ===================================================
     SINGAPORE
     =================================================== */

  SG: {

    label:
      "Singapore",

    flag:
      "🇸🇬",

    markets: [

      {
        symbol: "SGX:STI",
        label: "STI"
      },

      {
        symbol: "FX_IDC:USDSGD",
        label: "USD/SGD"
      }

    ]

  }

};


/* =====================================================
   DEFAULT / FALLBACK
   ===================================================== */

window.mainzDefaultMarketRegion = {

  label:
    "Global Markets",

  flag:
    "🌐",

  markets: [

    {
      symbol: "FOREXCOM:SPXUSD",
      label: "S&P 500"
    },

    {
      symbol: "FOREXCOM:NSXUSD",
      label: "Nasdaq"
    },

    {
      symbol: "FOREXCOM:DJI",
      label: "Dow"
    }

  ]

};