const menuSections = [
  {
    category: "biryani",
    title: "Biryanis & Rice Specials",
    note: "Zomato public menu",
    items: [
      ["Veg Biryani", "Rs. 250"],
      ["Paneer Biryani", "Rs. 310"],
      ["Special Veg Biryani", "Rs. 300"],
      ["Mushroom Biryani", "Rs. 310"],
      ["Hyderabadi Chicken Dum Biryani", "Ask Staff"],
      ["Chicken Fried Bit Biryani", "Ask Staff"],
      ["Chicken Joint Biryani", "Ask Staff"],
      ["Chicken Semi Gravy Biryani", "Ask Staff"],
      ["Special Chicken Biryani", "Rs. 390"],
      ["Mughlai Biryani", "Rs. 300"],
      ["Mutton Fried Bit Biryani", "Ask Staff"],
      ["Prawns Biryani", "Ask Staff"],
    ],
  },
  {
    category: "tandoori",
    title: "Tandoori Specials",
    note: "Zomato public menu",
    items: [
      ["Tandoori Chicken", "Rs. 360"],
      ["Tangdi Kebab", "Rs. 250"],
      ["Chicken Garlic Kebab", "Rs. 350"],
      ["Chicken Tikka", "Ask Staff"],
      ["Paneer Tikka", "Ask Staff"],
      ["Hara Bara Kebab", "Ask Staff"],
      ["Veg Sheek Kebab", "Ask Staff"],
    ],
  },
  {
    category: "curries",
    title: "Veg Curries",
    note: "Menu photo prices",
    items: [
      ["Mix. Veg. Curry", "Rs. 210"],
      ["Veg. Jaipuri", "Rs. 210"],
      ["Alu Palak", "Rs. 220"],
      ["Plain Palak", "Rs. 210"],
      ["Kadai Veg.", "Rs. 230"],
      ["Methi Chaman", "Rs. 260"],
      ["Veg. Malai Kofta", "Rs. 260"],
      ["Tomato Cashew Curry", "Rs. 260"],
      ["Paneer Butter Masala", "Rs. 260"],
      ["Palak Paneer", "Rs. 260"],
      ["Paneer Shahi Kurma", "Rs. 260"],
      ["Shahi Paneer", "Rs. 260"],
      ["Veg. Chow Chow", "Rs. 260"],
      ["Kadai Paneer", "Rs. 260"],
      ["Mushroom Masala", "Rs. 260"],
      ["Babycorn Masala", "Rs. 260"],
      ["Paneer Pasinda", "Rs. 260"],
      ["Laccha Paneer", "Rs. 260"],
      ["Cashew Paneer", "Rs. 280"],
    ],
  },
  {
    category: "curries",
    title: "Non Veg Curries",
    note: "Menu photo prices",
    items: [
      ["Butter Chicken", "Rs. 280"],
      ["Kadai Chicken", "Rs. 280"],
      ["Andhra Chicken", "Rs. 280"],
      ["Punjabi Chicken", "Rs. 280"],
      ["Chicken Curry", "Rs. 280"],
      ["Chicken Kolhapuri", "Rs. 280"],
      ["Chicken Jaipuri", "Rs. 280"],
      ["Chicken Tikka Masala", "Rs. 300"],
      ["Chicken Kandari", "Rs. 270"],
      ["Chicken Cashew Curry", "Rs. 300"],
      ["Chicken Chettinadu", "Rs. 280"],
      ["Chicken Moghalai", "Rs. 280"],
      ["Methi Chicken", "Rs. 280"],
      ["Chicken Fry", "Rs. 270"],
      ["Chicken Rampuri", "Rs. 280"],
      ["Chicken Makhani", "Rs. 280"],
      ["Chicken Shahi Korma", "Rs. 280"],
      ["Chicken Pasinda", "Rs. 280"],
      ["Chicken Patiyala", "Rs. 280"],
      ["Chicken Basanthi", "Rs. 280"],
      ["Chicken Nizam Handi", "Rs. 280"],
      ["Chicken Hawai", "Rs. 280"],
      ["Mutton Fry", "Rs. 320"],
      ["Mutton Punjabi", "Rs. 320"],
      ["Mutton Maharani", "Rs. 310"],
      ["Mutton Gongura", "Rs. 310"],
      ["Mutton Shahi Kurma", "Rs. 310"],
      ["Mutton Curry", "Rs. 310"],
      ["Mutton Mogalai", "Rs. 310"],
      ["Mutton Keema Curry", "Rs. 330"],
      ["Mutton Musallam", "Rs. 310"],
      ["Methi Mutton", "Rs. 310"],
      ["Mutton Akbar Nawabi", "Rs. 310"],
      ["Egg Burji", "Rs. 170"],
      ["Egg Curry", "Rs. 180"],
      ["Chilli Egg", "Rs. 240"],
      ["Egg Omlet", "Rs. 70"],
    ],
  },
  {
    category: "chinese",
    title: "Chinese & Non Veg Starters",
    note: "Zomato and menu photo aligned",
    items: [
      ["Chicken Winglets", "Rs. 290"],
      ["Chicken Fried Wings", "Rs. 290"],
      ["Chicken Joint Roast", "Rs. 290"],
      ["Chesmi Chicken", "Rs. 290"],
      ["Dry Pop Heaven Chicken", "Rs. 290"],
      ["Pahadi Chicken", "Rs. 290"],
      ["Sovare Chicken", "Rs. 290"],
      ["Chicken Kalimerchi", "Rs. 290"],
      ["Crispy Honey Chilly Chicken", "Rs. 290"],
      ["Chicken RR", "Rs. 290"],
      ["Chicken 99", "Rs. 290"],
      ["Chicken Hogai", "Rs. 290"],
      ["Dragon Chicken", "Rs. 290"],
      ["Chicken Mogalai", "Rs. 290"],
      ["Hongkong Chicken", "Rs. 290"],
      ["Apollo Chicken", "Rs. 290"],
      ["Chicken Shajan", "Rs. 290"],
      ["Achar Chicken", "Rs. 290"],
      ["Bhutani Chicken", "Rs. 290"],
      ["Pudina Chicken", "Rs. 290"],
      ["Chicken Saagwala", "Rs. 290"],
      ["Chicken Shashlic", "Rs. 290"],
      ["Dinner Chicken", "Rs. 290"],
      ["Brown Chicken", "Rs. 290"],
      ["Mutton Pepper Salt", "Rs. 310"],
      ["Mutton Millenium", "Rs. 310"],
      ["Garlic Mutton", "Rs. 310"],
      ["Mutton Roast", "Rs. 310"],
    ],
  },
  {
    category: "rice",
    title: "Fried Rice",
    note: "Menu photo prices",
    items: [
      ["Fried Rice", "Rs. 210"],
      ["Spl. Fried Rice", "Rs. 260"],
      ["Jeera Fried Rice", "Rs. 210"],
      ["Paneer Fried Rice", "Rs. 280"],
      ["Mushroom Fried Rice", "Rs. 280"],
      ["Garlic Fried Rice", "Rs. 250"],
      ["Schezwan Fried Rice", "Rs. 230"],
      ["Curd Rice", "Rs. 110"],
      ["Sambar Rice", "Rs. 130"],
      ["Plain Rice", "Rs. 90"],
      ["Egg Fried Rice", "Rs. 230"],
      ["Chicken Fried Rice", "Rs. 290"],
      ["Spl. Chicken Fried Rice", "Rs. 310"],
      ["Schezwan Chicken Fried Rice", "Rs. 300"],
      ["Mutton Fried Rice", "Rs. 330"],
      ["Prawns Fried Rice", "Rs. 330"],
      ["Mixed Fried Rice", "Rs. 370"],
      ["Chicken Sambar Rice", "Rs. 250"],
    ],
  },
  {
    category: "rice",
    title: "Chops & Spring Rolls",
    note: "Menu photo prices",
    items: [
      ["American Chops", "Rs. 310"],
      ["Chainese Chops", "Rs. 260"],
      ["Veg. Spring Roll", "Rs. 230"],
      ["Veg. Shangai Roll", "Rs. 230"],
      ["Egg Spring Roll", "Rs. 250"],
      ["Chicken Spring Roll", "Rs. 280"],
      ["Mutton Spring Roll", "Rs. 310"],
      ["Mixed Spring Roll", "Rs. 330"],
    ],
  },
  {
    category: "breads",
    title: "Roti, Naans & Kulcha",
    note: "Menu photo prices",
    items: [
      ["Tandoori Roti", "Rs. 70"],
      ["Butter Roti", "Rs. 70"],
      ["Rumali Roti", "Rs. 80"],
      ["Butter Naan", "Rs. 70"],
      ["Plain Naan", "Rs. 60"],
      ["Baby Naan", "Rs. 60"],
      ["Punjabi Naan", "Rs. 80"],
      ["Moghalai Naan", "Rs. 80"],
      ["Garlic Naan", "Rs. 80"],
      ["Pulka", "Rs. 30"],
      ["Masala Kulcha", "Rs. 130"],
      ["Onion Kulcha", "Rs. 70"],
      ["Stuffed Kulcha", "Rs. 70"],
    ],
  },
  {
    category: "seafood",
    title: "Sea Food",
    note: "Menu photo prices",
    items: [
      ["Soya Fish", "Rs. 310"],
      ["Finger Fish", "Rs. 310"],
      ["Spicy Fried Fish", "Rs. 310"],
      ["Fish Munchuria", "Rs. 310"],
      ["Garlic Fish", "Rs. 310"],
      ["Golden Fish", "Rs. 310"],
      ["Fish 65", "Rs. 310"],
      ["Fish Curry / Masala", "Rs. 310"],
      ["Fish Pulusu (Ambica Spl.)", "Rs. 310"],
      ["Fish Roast", "Rs. 310"],
      ["Fish Fry W.B / B.L", "Rs. 310"],
      ["Apollo Fish", "Rs. 310"],
      ["Fish Garlic Kabab", "Rs. 310"],
      ["Chilly Fish", "Rs. 310"],
      ["Fish Manchuria", "Rs. 310"],
      ["Soya Prawns", "Rs. 310"],
      ["Prawns Curry", "Rs. 310"],
      ["Prawns Masala", "Rs. 310"],
      ["Butter Prawns", "Rs. 310"],
      ["Loose Prawns", "Rs. 310"],
      ["Chilly Prawns", "Rs. 310"],
      ["Prawns Manchuria", "Rs. 310"],
      ["Ginger Prawns", "Rs. 310"],
      ["Prawns Roast", "Rs. 310"],
      ["Golden Prawns", "Rs. 310"],
      ["Garlic Prawns", "Rs. 310"],
    ],
  },
  {
    category: "dessert",
    title: "Shakes, Juices, Desserts & Beverages",
    note: "Menu photo prices",
    items: [
      ["Vanilla Shake", "Rs. 110"],
      ["Strawberry Shake", "Rs. 110"],
      ["Butter Scotch Shake", "Rs. 110"],
      ["Chocolate Shake", "Rs. 130"],
      ["Fruit Punch", "Rs. 130"],
      ["Grape Juice", "Rs. 130"],
      ["Pineapple Juice", "Rs. 130"],
      ["Watermelon Juice", "Rs. 130"],
      ["Papaya Juice", "Rs. 130"],
      ["Orange Juice", "Rs. 130"],
      ["Vanilla Ice Cream", "Rs. 110"],
      ["Butter Scotch Ice Cream", "Rs. 130"],
      ["Chocolate Ice Cream", "Rs. 130"],
      ["Fruit Overload", "Rs. 150"],
      ["Cashew Kismis", "Rs. 160"],
      ["Pineapple Chikko", "Rs. 150"],
      ["Honeymoon Delite", "Rs. 150"],
      ["Strawberry", "Rs. 130"],
      ["Black Current", "Rs. 150"],
      ["Dryfruit Temptation", "Rs. 160"],
      ["Fruit Ninja", "Rs. 150"],
      ["Soft Drinks", "Rs. 40"],
      ["Mineral Water", "Rs. 40"],
      ["Lassi (Sweet/Salt)", "Rs. 60"],
      ["Butter Milk", "Rs. 50"],
      ["Fresh Lime Soda (Sweet/Salt)", "Rs. 70"],
    ],
  },
];

const featured = [
  {
    category: "biryani",
    imageClass: "photo-biryani",
    label: "Signature Biryanis",
    title: "Special Chicken Biryani",
    text: "Layered rice, rich masala, tender chicken, and the celebratory Ambica-style finish.",
    price: "Rs. 390",
  },
  {
    category: "biryani",
    imageClass: "photo-paneer",
    label: "Vegetarian",
    title: "Paneer Biryani",
    text: "Soft paneer, aromatic rice, fried onions, and a mellow spice profile.",
    price: "Rs. 310",
  },
  {
    category: "curries",
    imageClass: "photo-curry",
    label: "Curries",
    title: "Butter Chicken",
    text: "Velvety tomato gravy, tender chicken, butter, and warm spices.",
    price: "Rs. 280",
  },
  {
    category: "tandoori",
    imageClass: "photo-tandoori",
    label: "Tandoori Specials",
    title: "Tandoori Chicken",
    text: "Smoky, charred, juicy chicken with classic tandoori masala.",
    price: "Rs. 360",
  },
  {
    category: "chinese",
    imageClass: "photo-starter",
    label: "Chinese Starters",
    title: "Apollo Chicken",
    text: "A creamy-spicy restaurant starter built for sharing.",
    price: "Rs. 290",
  },
  {
    category: "dessert",
    imageClass: "photo-dessert",
    label: "Desserts",
    title: "Fruit Overload Ice Cream",
    text: "Creamy scoops, fruit, crunch, and a refreshing finish after spice.",
    price: "Rs. 150",
  },
];

const renderMenu = () => {
  const featuredMenu = document.querySelector("#featuredMenu");
  const fullMenu = document.querySelector("#fullMenu");

  if (featuredMenu) {
    featuredMenu.innerHTML = featured
      .map(
        (item, index) => `
          <article class="food-card ${index === 0 ? "featured" : ""}" data-category="${item.category}">
            <div class="food-photo ${item.imageClass}" role="img" aria-label="${item.title}"></div>
            <div>
              <span class="tag">${item.label}</span>
              <h3>${item.title}</h3>
              <p>${item.text}</p>
              <strong>${item.price}</strong>
            </div>
          </article>
        `
      )
      .join("");
  }

  if (fullMenu) {
    fullMenu.innerHTML = menuSections
      .map(
        (section) => `
          <article class="menu-panel" data-category="${section.category}">
            <div class="menu-panel-head">
              <span class="tag">${section.note}</span>
              <h3>${section.title}</h3>
            </div>
            <div class="menu-list">
              ${section.items
                .map(
                  ([name, price]) => `
                    <div class="menu-row">
                      <span>${name}</span>
                      <b>${price}</b>
                    </div>
                  `
                )
                .join("")}
            </div>
          </article>
        `
      )
      .join("");
  }
};

const ready = () => {
  renderMenu();

  if (window.lucide) {
    window.lucide.createIcons();
  }

  document.querySelectorAll(".food-card img").forEach((image) => {
    image.addEventListener("error", () => {
      image.style.display = "none";
      image.closest(".food-card")?.classList.add("image-fallback");
    });
  });

  const buttons = document.querySelectorAll(".menu-tabs button");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      buttons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");

      document.querySelectorAll(".food-card, .menu-panel").forEach((item) => {
        const shouldShow = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => observer.observe(item));
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", ready);
} else {
  ready();
}
