const products = [
    {
        id: 1,
        name: "iPhone 14",
        price: 69999,
        category: "Electronics",
        description: "Apple iPhone 14 with A15 Bionic chip and dual camera system.",
        image: "https://imgs.search.brave.com/7VoXVGcI4MCw4UfySc4CiLnsmrtbeWNsNol4vO-B8jY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0cv/MzEvaW1nMjEvV2ly/ZWxlc3Mvc3NzZXJl/bmUvQXBwbGUvRmFt/aWx5U3RyaXBlL0FN/Wl9GYW1pbHlfU3Ry/aXBlX2lwaG9uZV8x/NF9wbHVzLl9DQjYw/OTM1NzY3OV8ucG5n"
    },
    {
        id: 2,
        name: "Samsung Galaxy S23",
        price: 64999,
        category: "Electronics",
        description: "Samsung flagship smartphone with powerful performance.",
        image: "https://imgs.search.brave.com/7oXa_3aDcfH_ymUf-30nLtfknphfKM181HuEUTygjd0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9paXMt/YWtha2NlLmFrYW1h/aXplZC5uZXQvcC54/P2h0dHBzOi8vZmZv/M2d2MWNmM2lyLm1l/cmxpbmNkbi5uZXQv/U2l0ZUFzc2V0cy9w/YXNhai9jcm9wL2Nn/LzAwU0JGMy8yMDI1/NDE2MTMzNC0wMFNC/RjMtMy5wbmc_czE3/NTgx"
    },
    {
        id: 3,
        name: "Dell Inspiron Laptop",
        price: 55999,
        category: "Electronics",
        description: "15-inch laptop suitable for students and professionals.",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
    },
    {
        id: 4,
        name: "Wireless Headphones",
        price: 2999,
        category: "Electronics",
        description: "Bluetooth headphones with noise cancellation.",
        image: "https://imgs.search.brave.com/JfG3jPZGGWaFDjMQ2KNHw17Go_Fi_ZiAz5uSbNQptUY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9ibGFjay13aXJl/bGVzcy1oZWFkcGhv/bmVzLWJsdWUtYmFj/a2dyb3VuZF8xNzY0/MDItNjE2Ni5qcGc_/c2VtdD1haXNfaHli/cmlkJnc9NzQwJnE9/ODA"
    },
    {
        id: 5,
        name: "Men Cotton T-Shirt",
        price: 899,
        category: "Fashion",
        description: "Comfortable cotton t-shirt for daily wear.",
        image: "https://imgs.search.brave.com/o9YZN2-1TV4Znt0XFRAwgUePGvi0RTIwY9zFY4H-TaY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMubWVlc2hvLmNv/bS9pbWFnZXMvcHJv/ZHVjdHMvNTM0MDM4/NTk4L2p4dGNmXzUx/Mi53ZWJwP3dpZHRo/PTM2MA"
    },
    {
        id: 6,
        name: "Women Denim Jacket",
        price: 3999,
        category: "Fashion",
        description: "Stylish denim jacket for women.",
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
    },
    {
        id: 7,
        name: "Running Shoes",
        price: 4999,
        category: "Fashion",
        description: "Lightweight running shoes for everyday use.",
        image: "https://imgs.search.brave.com/Z54SaPsXlRitNR3qL7CP9bgm8NecYTXkMjt2bvFgRpY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudW5zcGxhc2gu/Y29tL3Bob3RvLTE3/MDkyNTgyMjgxMzct/MTlhOGMxOTNiZTM5/P2ZtPWpwZyZxPTYw/Jnc9MzAwMCZpeGxp/Yj1yYi00LjEuMCZp/eGlkPU0zd3hNakEz/ZkRCOE1IeHpaV0Z5/WTJoOE1UaDhmSEox/Ym01cGJtY2xNakJ6/YUc5bGMzeGxibnd3/Zkh3d2ZIeDhNQT09"
    },
    {
        id: 8,
        name: "JavaScript Programming Book",
        price: 499,
        category: "Books",
        description: "Beginner friendly JavaScript programming guide.",
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794"
    },
    {
        id: 9,
        name: "React.js Guide Book",
        price: 699,
        category: "Books",
        description: "Complete guide to learn React.js step by step.",
        image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
    },
    {
        id: 10,
        name: "Cooking Recipe Book",
        price: 399,
        category: "Books",
        description: "Healthy and tasty recipes for daily cooking.",
        image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66"
    },
    {
        id: 11,
        name: "Wooden Study Table",
        price: 7499,
        category: "Home",
        description: "Strong wooden study table for home and office.",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7"
    },
    {
        id: 12,
        name: "Office Chair",
        price: 5999,
        category: "Home",
        description: "Ergonomic office chair for comfortable sitting.",
        image: "https://imgs.search.brave.com/ojPgql15LrYpgeCcChZTKrX7lpOOpv5s2rqWWDX7tVg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ydWtt/aW5pbTIuZmxpeGNh/cnQuY29tL2ltYWdl/LzYxMi82MTIveGlm/MHEvb2ZmaWNlLXN0/dWR5LWNoYWlyL2Iv/Zi91LzEtd3JvdWdo/dC1pcm9uLTY0LWlm/YS1kaWVnby1ibGFj/ay1tYi1pYWZhLTEw/OS1vcmlnaW5hbC1p/bWFoamY2emdqOHo2/enlyLmpwZWc_cT03/MA"
    },
    {
        id: 13,
        name: "LED Table Lamp",
        price: 1299,
        category: "Home",
        description: "Energy efficient LED lamp for study and work.",
        image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36"
    },
    {
        id: 14,
        name: "Wall Clock",
        price: 999,
        category: "Home",
        description: "Modern design wall clock for home decor.",
        image: "https://imgs.search.brave.com/6W5NTf8FEfZ9kKtdPkNa8IGm5CGxCKsOkksXCX9IIRA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/aG9tZWRlY29yY29t/cGFueS5pbi9jZG4v/c2hvcC9maWxlcy93/d3cuaG9tZWRlY29y/Y29tcGFueS5pbi0y/MDI1LTA2LTE3VDE1/MDY0NS4zMDAucG5n/P3Y9MTc1MDU4NzUz/MCZ3aWR0aD01MzM"
    },
    {
        id: 15,
        name: "Smart Watch",
        price: 8999,
        category: "Electronics",
        description: "Smart watch with fitness and health tracking.",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
    },
    {
        id: 16,
        name: "Bluetooth Speaker",
        price: 3499,
        category: "Electronics",
        description: "Portable Bluetooth speaker with deep bass.",
        image: "https://imgs.search.brave.com/7JvL4tqnsBiQYAaqG1pZ1O9T2G-4Hun7NfJYYAS_o6A/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zaG9w/LnplYnJvbmljcy5j/b20vY2RuL3Nob3Av/ZmlsZXMvWmViLVNv/bmljLVBvZC0yMC1i/bHVlLXBpYzFfNGI2/ZjlkN2UtZTRlZS00/YmNkLWFmY2YtZjc0/YTFkZThlN2RjLmpw/Zz92PTE3NTY1NTU1/NDYmd2lkdGg9MjAw/MA"
    },
    {
        id: 17,
        name: "Backpack Bag",
        price: 1799,
        category: "Fashion",
        description: "Water resistant backpack for college students.",
        image: "https://imgs.search.brave.com/EhHjiMDci0J72fkZIYTDbOhCeWBSKe8O3s0RStf8bvs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ydWtt/aW5pbTIuZmxpeGNh/cnQuY29tL2ltYWdl/LzMwMC8zMDAveGlm/MHEvYmFja3BhY2sv/OC9sL2kvMjQtdHJh/dmVsLXJ1Y2tzYWNr/LXNwb3J0cy1iYWNr/cGFjay10cmF2ZWwt/YmFnLWZvci1tZW4t/d29tZW4tb3JpZ2lu/YWwtaW1haDl5Ym1l/ZnFmYWFubi5qcGVn/P3E9OTA"
    },
    {
        id: 18,
        name: "Sunglasses",
        price: 1299,
        category: "Fashion",
        description: "UV protected stylish sunglasses.",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083"
    },
    {
        id: 19,
        name: "Bedside Table",
        price: 4499,
        category: "Home",
        description: "Compact bedside table with storage drawer.",
        image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92"
    },
    {
        id: 20,
        name: "Notebook Set",
        price: 299,
        category: "Stationery",
        description: "Set of notebooks for school and office use.",
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba"
    }
];


const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const categoryInputs = document.querySelectorAll(".category");
const priceInputs = document.querySelectorAll("input[name='price']");

/* Render Products */
function renderProducts(items) {
    productList.innerHTML = "";
    if (items.length === 0) {
        productList.innerHTML = "<p>No products found</p>";
        return;
    }

    items.forEach(product => {
        productList.innerHTML += `
      <div class="product-card">
        <img src="${product.image}" alt="${product.name}">
        <h4>${product.name}</h4>
        <p>${product.description}</p>
        <div class="price">₹${product.price}</div>
      </div>
    `;
    });
}

/* Filters */
function filterProducts() {
    let filtered = [...products];

    // Search
    const searchText = searchInput.value.toLowerCase();
    filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchText)
    );

    // Category
    const selectedCategories = [...categoryInputs]
        .filter(c => c.checked)
        .map(c => c.value);

    if (selectedCategories.length) {
        filtered = filtered.filter(p =>
            selectedCategories.includes(p.category)
        );
    }

    // Price
    const priceValue = [...priceInputs].find(p => p.checked)?.value;
    if (priceValue === "low") filtered = filtered.filter(p => p.price < 1000);
    if (priceValue === "mid") filtered = filtered.filter(p => p.price >= 1000 && p.price <= 5000);
    if (priceValue === "high") filtered = filtered.filter(p => p.price > 5000);

    renderProducts(filtered);
}

/* Events */
searchInput.addEventListener("input", filterProducts);
categoryInputs.forEach(c => c.addEventListener("change", filterProducts));
priceInputs.forEach(p => p.addEventListener("change", filterProducts));

/* Initial Load */
renderProducts(products);