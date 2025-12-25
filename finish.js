// 🔹 CONTAINER
const productsContainer = document.getElementById("productsContainer");

// 🔹 RENDER
const renderProducts = (list) => {
  productsContainer.innerHTML = "";

  list.map((product) => {
    const productDiv = document.createElement("div");
    const productName = document.createElement("h2");
    const productYear = document.createElement("p");
    const productCategory = document.createElement("p");

    productDiv.className =
      "shadow-2xl bg-gradient-to-br from-stone-900 to-olive-900 p-5 m-4 rounded-xl text-center w-[300px] h-[260px] flex flex-col justify-center hover:scale-105 duration-300 border border-lime-900/40";
    productName.className = "text-lime-200 text-xl font-bold mb-3";
    productYear.className = "text-lime-400 mb-2";
    productCategory.className = "text-stone-300";

    // 🔹 API GA MOS FIELDLAR
    productName.textContent = product.title;
    productYear.textContent = `Post ID: ${product.id}`;
    productCategory.textContent = `User ID: ${product.userId}`;

    productDiv.appendChild(productName);
    productDiv.appendChild(productYear);
    productDiv.appendChild(productCategory);

    productsContainer.appendChild(productDiv);
  });
};

// 🔹 FETCH
const getTodos = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const data = await response.json();
  renderProducts(data);
};

getTodos();
