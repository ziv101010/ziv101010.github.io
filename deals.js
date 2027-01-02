/**
 * Escape Mode – easy-to-edit deals data
 * Add a new object to ACTIVE_DEALS (or replace the current one) when a destination goes live.
 * Only include affiliate URLs that already exist in Travelpayouts (tpk.lu). Never invent links.
 * Leave `price` empty / null if the price was not verified this session.
 *
 * Featured: Bratislava 21–24.1.2027, Wizz direct, ₪1,265 for two incl. trolley each
 * (rechecked 2/1/2027 via Kiwi; flight link is a Kiwi booking link, not affiliate).
 * Seats extra.
 * Budapest weekend 25–27.2.2027, ₪1,510 for two incl. trolley each, zero vacation
 * days (verified 2/1/2027 via Kiwi; Wizz out, El Al back, Kiwi combines airlines).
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
    price: "1,265 ₪ לזוג עם טרולי",
    datesLabel: "21–24.1.2027",
    image: "images/bratislava-card.jpg",
    imageAlt: "טירת ברטיסלבה מעל הדנובה בחורף",
    links: [
      {
        id: "flight",
        label: "✈️ טיסה מתל אביב · Kiwi, נבדק 2/1",
        className: "btn-flight",
        url: "https://kiwi.com/u/dxxdc67p9j"
      },
      {
        id: "esim",
        label: "📶 eSIM לחו״ל · Yesim",
        className: "btn-tool",
        url: "https://yesim.tpk.lu/jKSTo7V6"
      }
    ]
  },

  more: [
    {
      id: "budapest-weekend-2027",
      flag: "🇭🇺",
      badge: "סופ״ש · אפס ימי חופש",
      title: "בודפשט · הונגריה",
      meta: "ישיר · הלוך חמישי 19:30 Wizz · חזרה שבת 20:35 אל על · אפס ימי חופש · מושבים בתוספת",
      price: "1,510 ₪ לזוג עם טרולי",
      datesLabel: "25–27.2.2027",
      image: "images/budapest-card.jpg",
      imageAlt: "בניין הפרלמנט בבודפשט והדנובה בחורף",
      links: [
        {
          id: "flight",
          label: "✈️ טיסה מתל אביב · Kiwi, נבדק 2/1",
          className: "btn-flight",
          url: "https://kiwi.com/u/8x2ydg2vdp"
        }
      ]
    },
    {
      id: "larnaca-pesach-2027",
      flag: "🇨🇾",
      badge: "פסח · יום חופש אחד",
      title: "לרנקה · קפריסין",
      meta: "Wizz ישיר · הלוך רביעי 16:25 · חזרה שבת 06:00 · חופש חמישי 29/4 · מושבים בתוספת",
      price: "1,635 ₪ לזוג עם טרולי",
      datesLabel: "28.4–1.5.2027",
      image: "images/larnaca-pesach-card.jpg",
      imageAlt: "טיילת לרנקה וים תיכון",
      links: [
        {
          id: "flight",
          label: "✈️ טיסה מתל אביב · Kiwi, נבדק 30/12",
          className: "btn-flight",
          url: "https://kiwi.com/u/hr53ywtgm5"
        }
      ]
    },
    {
      id: "paphos-atzmaut-2027",
      flag: "🇨🇾",
      badge: "עצמאות · יום חופש אחד",
      title: "פאפוס · קפריסין",
      meta: "ישיר · הלוך רביעי 21:15 El Al · חזרה שבת 17:55 Israir · חופש חמישי 13/5 · מושבים בתוספת",
      price: "1,971 ₪ לזוג עם טרולי",
      datesLabel: "12–15.5.2027",
      image: "images/paphos-atzmaut-card.jpg",
      imageAlt: "נמל פאפוס והמצודה",
      links: [
        {
          id: "flight",
          label: "✈️ טיסה מתל אביב · Kiwi, נבדק 30/12",
          className: "btn-flight",
          url: "https://kiwi.com/u/9gmvy2mvjd"
        }
      ]
    },
    {
      id: "thessaloniki-roshhashana-2027",
      flag: "🇬🇷",
      badge: "ראש השנה · יום חופש אחד",
      title: "סלוניקי · יוון",
      meta: "Wizz ישיר · הלוך שישי 08:00 · חזרה שני 14:15 · חופש שני 4/10 · מושבים בתוספת",
      price: "2,296 ₪ לזוג עם טרולי",
      datesLabel: "1–4.10.2027",
      image: "images/thessaloniki-roshhashana-card.jpg",
      imageAlt: "המגדל הלבן בסלוניקי",
      links: [
        {
          id: "flight",
          label: "✈️ טיסה מתל אביב · Kiwi, נבדק 30/12",
          className: "btn-flight",
          url: "https://kiwi.com/u/2jktr5nxgs"
        }
      ]
    }
  ]
};
