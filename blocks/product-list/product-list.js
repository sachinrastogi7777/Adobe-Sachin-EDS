export default async function decorate(block) {
  const response = await fetch("/products.json");
  const json = await response.json();

  const ul = document.createElement("ul");

  json.data.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${item.Name}</strong><br>
      Price: ₹${item.Price}<br>
      Category: ${item.Category}
    `;
    ul.append(li);
  });
  block.append(ul);
}
