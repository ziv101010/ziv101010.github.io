/**
 * Escape Mode – easy-to-edit deals data
 * Add a new object to ACTIVE_DEALS (or replace the current one) when a destination goes live.
 * Only include affiliate URLs that already exist in Travelpayouts (tpk.lu). Never invent links.
 * Leave `price` empty / null if the price was not verified this session.
 *
 * Featured: Larnaca 11–14.2.2027, El Al direct, ₪1,030 for two incl. trolley each
 * (verified 22/12/2026 via Kiwi; flight link is a Kiwi booking link, not affiliate).
 * Affiliate shortlinks carried over from the previous Larnaca card.
 */
window.ESCAPE_MODE_DEALS = {
  /* tools shown under "כלים שאני משתמש בהם" – omit any without a real affiliate URL */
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

  /* The currently promoted destination (first / featured). */
  active: {
    id: "larnaca-february-2027",
    flag: "🇨🇾",
    badge: "הדיל הפעיל",
    title: "לרנקה · קפריסין",
    meta: "אל על ישיר · חמישי 20:00 · חזרה ראשון 09:10 · יום חופש אחד",
    price: "1,030 ₪ לזוג עם טרולי",
    datesLabel: "11–14.2.2027",
    image: "images/larnaca-card.jpg",
    imageAlt: "טיילת לרנקה",
    links: [
      {
        id: "flight",
        label: "✈️ טיסה מתל אביב · Kiwi, נבדק 22/12",
        className: "btn-flight",
        url: "https://kiwi.com/u/4hg9k3k9ru"
      },
      {
        id: "car",
        label: "🚗 השכרת רכב בלרנקה",
        className: "btn-car",
        url: "https://localrent.tpk.lu/LOFhsXU6"
      },
      {
        id: "tour",
        label: "🚶 סיור בעיר העתיקה",
        className: "btn-tour",
        url: "https://wegotrip.tpk.lu/rvUvUHxw"
      },
      {
        id: "esim",
        label: "📶 eSIM לקפריסין · Yesim",
        className: "btn-tool",
        url: "https://yesim.tpk.lu/jKSTo7V6"
      }
    ]
  },

  /* Older / secondary deals kept on the page under the featured card. */
  more: []
};
