(() => {
  const initCatalogSearch = () => {
    const input = document.getElementById('catalog-search-input');
    const grid = document.getElementById('product-grid');
    if (!input || !grid) return;

    const items = Array.from(grid.querySelectorAll(':scope > li'));
    const searchEmpty = document.getElementById('catalog-search-empty');
    const categoryEmpty = document.getElementById('category-empty');

    const update = () => {
      const query = input.value.trim().toLocaleLowerCase();
      let visible = 0;

      items.forEach((item) => {
        const categoryHidden = item.dataset.categoryHidden === 'true';
        const matches = !query || (item.dataset.productSearch || '').includes(query);
        const hidden = categoryHidden || !matches;
        item.hidden = hidden;
        if (!hidden) visible += 1;
      });

      if (searchEmpty) searchEmpty.hidden = !(query && visible === 0);
      if (categoryEmpty) categoryEmpty.hidden = !(visible === 0 && !query);
    };

    input.addEventListener('input', update);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCatalogSearch, { once: true });
  } else {
    initCatalogSearch();
  }
})();
