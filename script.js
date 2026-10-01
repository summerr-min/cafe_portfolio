const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");

hamburger.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("active");
  hamburger.setAttribute("aria-expanded", isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

const tabButtons = document.querySelectorAll(".tab-btn");
const menuItems = document.querySelectorAll(".menu-item");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((tabButton) => {
      tabButton.classList.remove("active");
    });

    button.classList.add("active");
    const selectedCategory = button.dataset.filter;

    menuItems.forEach((menuItem) => {
      const itemCategory = menuItem.dataset.category;

      if (selectedCategory === "all" || selectedCategory === itemCategory) {
        menuItem.style.display = "block";
      } else {
        menuItem.style.display = "none";
      }
    });
  });
});
