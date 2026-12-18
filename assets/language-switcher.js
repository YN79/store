(function () {
  const translations = {
    en: {
      nav_home:"Home",nav_shop:"Shop",nav_orders:"My Orders",nav_discord:"Discord Support",
      hero_eyebrow:"THE DIGITAL DESTINATION",hero_heading:"YOUR PREMIUM DIGITAL MARKETPLACE.",hero_text:"Browse our full catalog.",curated:"CURATED DIGITAL PRODUCTS",established:"EST. LUST SHOP",
      explore:"EXPLORE THE SHOP",collection:"THE COLLECTION",explore_shop:"Explore the shop",filter:"FILTER",
      footer_tagline:"Premium digital goods. A sharper way to shop.",support:"SUPPORT",join_discord:"Join our Discord",
      email_support:"Email support",information:"INFORMATION",terms:"Terms of Service",refund:"Refund Policy",
      privacy:"Privacy Policy",account:"ACCOUNT",signature:"BUILT DIFFERENT.",
      discord_button:"DISCORD SUPPORT",payment_title:"Want to pay with BLIK or PayPal?",
      payment_text:"Open a ticket in our Discord server and our team will help you complete your order there.",
      payment_button:"OPEN A DISCORD TICKET ↗",product_discover:"DISCOVER",view_product:"VIEW PRODUCT",
      starting_from:"Starting from",description:"Description",buy_now:"Buy Now",add_cart:"Add to Cart",variants:"Variants",unavailable_combination:"Not available in this combination",orders_heading:"My Orders",order_detail_heading:"Order details",login_heading:"Sign in to your account",not_found:"Page not found",not_found_message:"This page does not exist.",checkout_cancelled:"Checkout cancelled",no_charges:"No charges were made.",try_again:"Try again",
      no_products:"No products are available in this collection yet.",all_categories:"All categories"
    },
    pl: {
      nav_home:"Strona główna",nav_shop:"Sklep",nav_orders:"Moje zamówienia",nav_discord:"Wsparcie Discord",
      hero_eyebrow:"CYFROWE CENTRUM ZAKUPÓW",hero_heading:"TWÓJ SKLEP Z PRODUKTAMI CYFROWYMI.",hero_text:"Przeglądaj nasz katalog.",curated:"STARANNIE WYBRANE PRODUKTY CYFROWE",established:"OD LUST SHOP",
      explore:"ODKRYJ SKLEP",collection:"NASZA KOLEKCJA",explore_shop:"Odkryj sklep",filter:"KATEGORIA",
      footer_tagline:"Najlepsze produkty cyfrowe. Nowy wymiar zakupów.",support:"WSPARCIE",join_discord:"Dołącz do Discorda",
      email_support:"Wsparcie e-mail",information:"INFORMACJE",terms:"Regulamin",refund:"Polityka zwrotów",
      privacy:"Polityka prywatności",account:"KONTO",signature:"ZAWSZE KROK DALEJ.",
      discord_button:"WSPARCIE DISCORD",payment_title:"Chcesz zapłacić przez BLIK lub PayPal?",
      payment_text:"Otwórz zgłoszenie na naszym serwerze Discord, a nasz zespół pomoże Ci dokończyć zamówienie.",
      payment_button:"OTWÓRZ ZGŁOSZENIE NA DISCORDZIE ↗",product_discover:"ZOBACZ",view_product:"ZOBACZ PRODUKT",
      starting_from:"Cena od",description:"Opis",buy_now:"Kup teraz",add_cart:"Dodaj do koszyka",variants:"Warianty",unavailable_combination:"Ta kombinacja jest niedostępna",orders_heading:"Moje zamówienia",order_detail_heading:"Szczegóły zamówienia",login_heading:"Zaloguj się na swoje konto",not_found:"Nie znaleziono strony",not_found_message:"Ta strona nie istnieje.",checkout_cancelled:"Anulowano zamówienie",no_charges:"Nie pobrano żadnej opłaty.",try_again:"Spróbuj ponownie",
      no_products:"W tej kolekcji nie ma jeszcze produktów.",all_categories:"Wszystkie kategorie"
    }
  };

  const platformText = {
    en: {
      "My Orders":"My Orders","Return to Store":"Return to Store","Orders":"Orders",
      "Subscriptions":"Subscriptions","Sign out":"Sign out","You haven't placed any orders yet":"You haven't placed any orders yet",
      "When you place an order it will show up here.":"When you place an order it will show up here.",
      "Continue shopping":"Continue shopping","Your cart":"Your cart","Your cart is empty":"Your cart is empty",
      "Add something and it’ll show up here.":"Add something and it’ll show up here.",
      "Add something and it'll show up here.":"Add something and it'll show up here."
    },
    pl: {
      "My Orders":"Moje zamówienia","Return to Store":"Wróć do sklepu","Orders":"Zamówienia",
      "Subscriptions":"Subskrypcje","Sign out":"Wyloguj się","You haven't placed any orders yet":"Nie masz jeszcze żadnych zamówień",
      "When you place an order it will show up here.":"Złożone zamówienia pojawią się tutaj.",
      "Continue shopping":"Kontynuuj zakupy","Your cart":"Twój koszyk","Your cart is empty":"Twój koszyk jest pusty",
      "Add something and it’ll show up here.":"Dodaj coś do koszyka, a pojawi się tutaj.",
      "Add something and it'll show up here.":"Dodaj coś do koszyka, a pojawi się tutaj."
    }
  };
  function translatePlatformTree(root, lang) {
    if (!root) return;
    const map = platformText[lang];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const original = node.nodeValue.trim();
      if (map[original]) node.nodeValue = node.nodeValue.replace(original, map[original]);
    });
    const elements = root.querySelectorAll ? root.querySelectorAll("*") : [];
    elements.forEach(el => {
      if (el.shadowRoot) translatePlatformTree(el.shadowRoot, lang);
      ["placeholder","aria-label","title"].forEach(attr => {
        const value = el.getAttribute(attr);
        if (value && map[value]) el.setAttribute(attr, map[value]);
      });
    });
  }
  function translateAllPlatformContent(lang) {
    translatePlatformTree(document, lang);
    document.querySelectorAll("*").forEach(el => {
      if (el.shadowRoot) translatePlatformTree(el.shadowRoot, lang);
    });
  }
  let platformObserver;
  function observePlatformContent() {
    if (platformObserver) platformObserver.disconnect();
    platformObserver = new MutationObserver(() => {
      if (document.documentElement.dataset.language) translateAllPlatformContent(document.documentElement.dataset.language);
    });
    platformObserver.observe(document.body, {subtree:true, childList:true, characterData:true});
  }
  function applyLanguage(lang) {
    const chosen = translations[lang] ? lang : "en";
    document.documentElement.lang = chosen;
    document.documentElement.dataset.language = chosen;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (translations[chosen][key]) el.textContent = translations[chosen][key];
    });
    document.querySelectorAll("[data-i18n-error-title]").forEach(el => { const key=el.dataset.i18nErrorTitle; el.setAttribute("error-title", translations[chosen][key] || el.getAttribute("error-title")); });
    document.querySelectorAll("[data-i18n-error-message]").forEach(el => { const key=el.dataset.i18nErrorMessage; el.setAttribute("message", translations[chosen][key] || el.getAttribute("message")); });
    document.querySelectorAll("[data-i18n-error-action]").forEach(el => { const key=el.dataset.i18nErrorAction; el.setAttribute("action-label", translations[chosen][key] || el.getAttribute("action-label")); });
    document.querySelectorAll("[data-language]").forEach(btn => {
      const active = btn.dataset.language === chosen;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    document.querySelectorAll(".discord-floating-support > span:nth-child(2)").forEach(el => el.textContent = translations[chosen].discord_button);
    document.querySelectorAll(".lust-payment-help p strong").forEach(el => el.textContent = translations[chosen].payment_title);
    document.querySelectorAll(".lust-payment-help p").forEach(el => {
      const strong = el.querySelector("strong");
      if (strong) {
        const rest = document.createTextNode(" " + translations[chosen].payment_text);
        el.replaceChildren(strong, rest);
      }
    });
    document.querySelectorAll(".lust-payment-help a").forEach(el => el.textContent = translations[chosen].payment_button);
    document.querySelectorAll(".product-discover").forEach(el => el.textContent = translations[chosen].product_discover);
    document.querySelectorAll(".product-price").forEach(el => {
      if (el.textContent.trim() === "VIEW PRODUCT") el.textContent = translations[chosen].view_product;
    });
    document.querySelectorAll(".category-filter select option").forEach(el => {
      if (el.textContent.trim() === "All categories") el.textContent = translations[chosen].all_categories;
    });
    translateAllPlatformContent(chosen);
    try { localStorage.setItem("lustshop-language", chosen); } catch (e) {}
  }
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-language]");
    if (button) applyLanguage(button.dataset.language);
  });
  let initial = "en";
  try { initial = localStorage.getItem("lustshop-language") || "en"; } catch (e) {}
  applyLanguage(initial);
  observePlatformContent();
  window.addEventListener("storage", event => {
    if (event.key === "lustshop-language") applyLanguage(event.newValue || "en");
  });
})();
