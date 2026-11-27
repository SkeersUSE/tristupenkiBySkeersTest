const MENU = [
  {
    id: "dumplings",
    title: "Пельмени и вареники",
    items: [
      {
        name: 'Пельмени «Домашние»', price: 203,
        description: "Ручная лепка. Состав: пельменное тесто, говядина, свинина, репчатый лук, соль, специи"
      },
      {
        name: 'Пельмени «Куриные»', price: 203,
        description: "Ручная лепка. Состав: пельменное тесто, курица, репчатый лук, масло сливочное, соль, специи"
      },
      {
        name: 'Пельмени «Говяжьи»', price: 220,
        description: "Ручная лепка. Состав: пельменное тесто, говядина, репчатый лук, масло сливочное, соль, специи"
      },
      {
        name: 'Пельмени «Мясо-капустные»', price: 176,
        description: "Ручная лепка. Состав: пельменное тесто, свинина, капуста, репчатый лук, соль, специи"
      },
      {
        name: 'Пельмени «Щучьи»', price: 264,
        description: "Ручная лепка. Состав: пельменное тесто, щука, репчатый лук, масло сливочное, соль, специи"
      },
      {
        name: "Вареники с картофелем", price: 143,
        description: "Ручная лепка. Состав: тесто для вареников, картофель, лук репчатый, масло сливочное, соль, специи"
      }
    ]
  },
  {
    id: "soups",
    title: "Супы",
    items: [
      { name: "Солянка", price: 205 },
      { name: "Борщ", price: 180 },
      { name: "Уха финская", price: 190 },
      { name: "Щи", price: 180 },
      { name: "Гороховый", price: 194 },
      { name: "Суп лапша на кур. бульоне", price: 145 },
      { name: "Рассольник", price: 180 }
    ]
  },
  {
    id: "second",
    title: "Вторые блюда",
    items: [
      { name: "Поджарка из свинины", price: 215 },
      { name: "Окорочок куриный", price: 215 },
      { name: "Горбуша под овощами с сыром", price: 215 },
      { name: 'Мясо «Смак» (свинина)', price: 215 },
      { name: "Печень по-строгановски", price: 215 },
      { name: "Пангасиус под овощами", price: 215 },
      { name: "Куриная отбивная", price: 215 },
      { name: "Курица в белом соусе", price: 215 }
    ]
  },
  {
    id: "salads",
    title: "Салаты",
    items: [
      { name: "Свежесть", price: 105 },
      { name: "Оливье", price: 125 },
      { name: "Веснушка", price: 125 },
      { name: "Нямка", price: 125 },
      { name: "Восторг", price: 135 },
      { name: "Огурцы малосольные", price: 105 },
      { name: "Яйцо под майонезом", price: 95 },
      { name: "Крабовый", price: 125 },
      { name: "Загадка", price: 125 },
      { name: "Витаминный", price: 105 },
      { name: "Сытный", price: 125 },
      { name: "Рыжик", price: 105 },
      { name: "Свекла с сыром", price: 105 }
    ]
  },
  {
    id: "drinks",
    title: "Напитки",
    items: [
      { name: "Глинтвейн б/а", price: 160 },
      { name: "Компот ягодный", price: 60 },
      { name: "Компот из сухофруктов", price: 50 }
    ]
  },
  {
    id: "cutlets",
    title: "Котлеты",
    items: [
      { name: "Котлета куриная", price: 187 },
      { name: "Домашняя", price: 187 },
      { name: "Биточек куриный", price: 187 },
      { name: "Ёжик мясной", price: 209 }
    ]
  },
  {
    id: "sides",
    title: "Гарниры",
    items: [
      { name: "Булгур", price: 45 },
      { name: "Картофельное пюре", price: 60 },
      { name: "Гречка", price: 45 },
      { name: "Макароны", price: 45 },
      { name: "Перловка", price: 45 },
      { name: "Капуста тушёная", price: 45 }
    ]
  },
  {
    id: "frozen",
    title: "Полуфабрикаты",
    items: [
      {
        name: 'Пельмени «Домашние», 500 г', price: 465,
        description: "Состав: пельменное тесто, говядина, свинина, репчатый лук, соль, специи"
      },
      {
        name: 'Пельмени «Куриные», 500 г', price: 465,
        description: "Состав: пельменное тесто, курица, репчатый лук, масло сливочное, соль, специи"
      },
      {
        name: 'Пельмени «Говяжьи», 500 г', price: 550,
        description: "Ручная лепка. Состав: пельменное тесто, говядина, репчатый лук, масло сливочное, соль, специи"
      },
      {
        name: 'Пельмени «Щучьи», 500 г', price: 595,
        description: "Состав: пельменное тесто, щука, репчатый лук, масло сливочное, соль, специи"
      },
      {
        name: "Пельмени из горбуши, 500 г", price: 700,
        description: "Ручная лепка. Состав: пельменное тесто, горбуша, репчатый лук, масло сливочное, соль, специи"
      },
      {
        name: "Пельмени мясо-капустные, 500 г", price: 415,
        description: "Ручная лепка. Состав: пельменное тесто, свинина, капуста, репчатый лук, соль, специи"
      },
      {
        name: "Вареники с картофелем, 500 г", price: 210,
        description: "Ручная лепка. Состав: тесто для вареников, картофель, лук репчатый, масло сливочное, соль, специи"
      },
      { name: "Тесто пельменное, 1 кг", price: 150 },
      { name: "Тесто сдобное дрожжевое, 1 кг", price: 220 }
    ]
  }
];

const CONTACTS = [
  {
    label: "ВКонтакте",
    value: "Сообщество пельменной",
    href: "https://vk.com/tri_stupenki",
    type: "Социальная сеть"
  },
  {
    label: "Телефон",
    value: "+7 (3452) 54-80-40",
    href: "tel:+73452548040",
    type: "Позвонить нам"
  },
  {
    label: "MAX",
    value: "Написать в MAX",
    href: "https://max.ru/join/45pmG0n8MAD6cju6g_wcq-C1KMWqshODas8_Jo52NsQ",
    type: "Мессенджер"
  },
  {
    label: "Электронная почта",
    value: "s978023@mail.ru",
    href: "mailto:s978023@mail.ru",
    type: "Написать письмо"
  }
];

const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = [...document.querySelectorAll(".page-section")];
const revealElements = [...document.querySelectorAll(".reveal")];
const contactList = document.getElementById("contact-list");
const menuGrid = document.getElementById("menu-grid");
const menuFilters = document.getElementById("menu-filters");

function renderMenu(filter = "all") {
  if (!menuGrid) return;
  const categories = filter === "all" ? MENU : MENU.filter((category) => category.id === filter);
  menuGrid.replaceChildren();

  categories.forEach((category, categoryIndex) => {
    const card = document.createElement("section");
    card.className = "menu-category";
    card.style.setProperty("--card-index", categoryIndex);
    card.setAttribute("aria-label", category.title);

    const heading = document.createElement("div");
    heading.className = "menu-category-heading";

    const title = document.createElement("h3");
    title.className = "script-heading menu-category-title";
    title.textContent = category.title;

    const count = document.createElement("span");
    count.className = "menu-category-count";
    count.textContent = `${category.items.length} поз.`;
    heading.append(title, count);

    const dishes = document.createElement("div");
    dishes.className = "menu-dishes";

    category.items.forEach((item) => {
      const dish = document.createElement("article");
      dish.className = "menu-dish";

      const topLine = document.createElement("div");
      topLine.className = "dish-topline";

      const name = document.createElement("span");
      name.className = "dish-name";
      name.textContent = item.name;

      const price = document.createElement("span");
      price.className = "dish-price";
      price.textContent = `${item.price} ₽`;
      topLine.append(name, price);
      dish.append(topLine);

      if (item.description) {
        const description = document.createElement("p");
        description.className = "dish-description";
        description.textContent = item.description;
        dish.append(description);
      }

      dishes.append(dish);
    });

    card.append(heading, dishes);
    menuGrid.append(card);
  });
}

function renderContacts() {
  if (!contactList) return;
  contactList.replaceChildren();

  CONTACTS.forEach((contact) => {
    const link = document.createElement("a");
    link.className = "contact-row";
    link.href = contact.href;
    link.rel = "noopener noreferrer";
    if (contact.href.startsWith("https://")) link.target = "_blank";

    const labelWrap = document.createElement("span");
    labelWrap.className = "contact-row-label";

    const label = document.createElement("small");
    label.textContent = contact.label;

    const value = document.createElement("span");
    value.className = "contact-row-value";
    value.textContent = contact.value;
    labelWrap.append(label, value);

    const arrow = document.createElement("span");
    arrow.className = "contact-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";

    link.append(labelWrap, arrow);
    contactList.append(link);
  });
}

function setActiveSection(id) {
  navLinks.forEach((link) => {
    const active = link.dataset.section === id;
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function initScrollMotion() {
  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));

  const sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (visible) setActiveSection(visible.target.id);
  }, { rootMargin: "-25% 0px -45% 0px", threshold: [0, 0.15, 0.35, 0.6] });

  sections.forEach((section) => sectionObserver.observe(section));
}

menuFilters?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  menuFilters.querySelectorAll("[data-filter]").forEach((filterButton) => {
    const selected = filterButton === button;
    filterButton.classList.toggle("is-selected", selected);
    filterButton.setAttribute("aria-pressed", String(selected));
  });

  renderMenu(button.dataset.filter);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setActiveSection(link.dataset.section));
});

renderMenu();
renderContacts();
initScrollMotion();
