export default async function decorate(block) {
  const response = await fetch("/products.json");
  const json = await response.json();

  const products = json.data;

  const ITEMS_PER_PAGE = 2;
  let currentPage = 1;

  const container = document.createElement("div");
  const list = document.createElement("div");
  const controls = document.createElement("div");

  container.append(list, controls);

  function renderPage(page) {
    list.innerHTML = "";

    const start = (page - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;

    const pageItems = products.slice(start, end);

    pageItems.forEach((item) => {
      const card = document.createElement("div");

      card.className = "product-card";

      card.innerHTML = `
        <h3>${item.Name}</h3>
        <p>Price: ₹${item.Price}</p>
        <p>Category: ${item.Category}</p>
      `;

      list.appendChild(card);
    });
  }

  const prevBtn = document.createElement("button");
  prevBtn.textContent = "Previous";

  const nextBtn = document.createElement("button");
  nextBtn.textContent = "Next";

  prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      renderPage(currentPage);
    }
  });

  nextBtn.addEventListener("click", () => {
    const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);

    if (currentPage < totalPages) {
      currentPage++;
      renderPage(currentPage);
    }
  });

  controls.append(prevBtn, nextBtn);

  renderPage(currentPage);

  block.append(container);
}
