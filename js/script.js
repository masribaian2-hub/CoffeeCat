document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const squareCards = document.querySelectorAll(".squares .square");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
     
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

     
      const selectedCategory = button.getAttribute("data-category");

    
      squareCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");

        if (selectedCategory === "all" || cardCategory === selectedCategory) {
          card.style.display = ""; 
        } else {
          card.style.display = "none";
        }
      });
    });
  });
});