window.APP_CONFIG = window.APP_CONFIG || {
  // Hagyd üresen, ha a frontend és a backend ugyanarról a domainről fut (teljes Netlify deploy).
  // Ha a frontend GitHub Pagesen vagy más statikus tárhelyen van, ide írd be a Netlify backend teljes URL-jét.
  API_BASE_URL: ''
};
