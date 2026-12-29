/**
 * Escape Mode – easy-to-edit deals data
 * Add a new object to ACTIVE_DEALS (or replace the current one) when a destination goes live.
 * Only include affiliate URLs that already exist in Travelpayouts (tpk.lu). Never invent links.
 * Leave `price` empty / null if the price was not verified this session.
 *
 * Featured: Bratislava 21–24.1.2027, Wizz direct, ₪1,285 for two incl. trolley each
 * (verified 29/12/2026 via Kiwi; flight link is a Kiwi booking link, not affiliate).
 * Seats extra. Baku flight was cheaper (₪1,240, 28–31/1) but visa is separate
 * and arrival is 04:55, so Bratislava won on real total.
 */
window.ESCAPE_MODE_DEALS = {
  tools: [
    {
      id: "yesim",
      label: "eSIM לחו״ל · Yesim",
      url: "https://yesim.tpk.lu/jKSTo7V6",
      note: "post1_esim_yesim / affiliate_links_out.csv (Cyprus default)"
    },
    {
      id: "airhelp",
      label: "פיצוי על עיכוב טיסה · AirHelp",
      url: "https://airhelp.tpk.lu/eHiF6Xx3",
      note: "all_airhelp / affiliate_links_out.csv"
    }
  ],

  instagram: "https://www.instagram.com/escape.mode.go/",
  ctaLabel: "עוד דילים באינסטגרם · @escape.mode.go",

  active: {
    id: "bratislava-january-2027",
    flag: "🇸🇰",
    badge: "הדיל הפעיל",
    title: "ברטיסלבה · סלובקיה",
    meta: "Wizz ישיר · חמישי 22:30 · חזרה ראשון 17:05 · יום חופש אחד · מושבים בתוספת",
    price: "1,285 ₪ לזוג עם טרולי",
    datesLabel: "21–24.1.2027",
    image: "images/bratislava-card.jpg",
    imageAlt: "טירת ברטיסלבה מעל הדנובה בחורף",
    links: [
      {
        id: "flight",
        label: "✈️ טיסה מתל אביב · Kiwi, נבדק 29/12",
        className: "btn-flight",
        url: "https://kiwi.com/u/x6s4znfsvs"
      },
      {
        id: "esim",
        label: "📶 eSIM לחו״ל · Yesim",
        className: "btn-tool",
        url: "https://yesim.tpk.lu/jKSTo7V6"
      }
    ]
  },

  more: []
};
