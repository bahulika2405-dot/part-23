(() => {
  // ------------------ DATA ------------------
  const recipes = [
    {
      id: 1,
      title: "Pasta Alfredo",
      ingredients: ["pasta", "cream", "garlic"],
      description: "Creamy white sauce pasta"
    },
    {
      id: 2,
      title: "Veg Fried Rice",
      ingredients: ["rice", "vegetables", "soy sauce"],
      description: "Quick Indo-Chinese style rice"
    },
    {
      id: 3,
      title: "Chocolate Cake",
      ingredients: ["flour", "cocoa", "sugar"],
      description: "Soft and moist chocolate cake"
    },
    {
      id: 4,
      title: "Fruit Salad",
      ingredients: ["apple", "banana", "orange"],
      description: "Healthy mixed fruit bowl"
    }
  ];

  // ------------------ STATE ------------------
  let searchQuery = "";
  let currentFilter = "all";
  let favorites = JSON.parse(localStorage.getItem("recipeFavorites")) || [];
  let debounceTimer;

  // ------------------ DOM ------------------
  const recipeContainer = document.getElementById("recipe-container");
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search");
  const counter = document.getElementById("recipe-counter");

  // ------------------ CREATE CARD ------------------
  const createRecipeCard = (recipe) => {
    const isFav = favorites.includes(recipe.id);
    return `
      <div class="recipe-card">
        <span class="favorite-btn ${isFav ? "favorite" : ""}" 
              data-id="${recipe.id}">❤️</span>
        <h3>${recipe.title}</h3>
        <p>${recipe.description}</p>
        <small>Ingredients: ${recipe.ingredients.join(", ")}</small>
      </div>
    `;
  };

  // ------------------ SEARCH FILTER ------------------
  const searchFilter = (recipe) => {
    const query = searchQuery.toLowerCase();
    const titleMatch = recipe.title.toLowerCase().includes(query);
    const ingredientMatch = recipe.ingredients.some(ing =>
      ing.toLowerCase().includes(query)
    );
    const descriptionMatch = recipe.description.toLowerCase().includes(query);
    return titleMatch || ingredientMatch || descriptionMatch;
  };

  // ------------------ FAVORITES FILTER ------------------
  const favoritesFilter = (recipe) => {
    if (currentFilter === "favorites") {
      return favorites.includes(recipe.id);
    }
    return true;
  };

  // ------------------ UPDATE DISPLAY ------------------
  const updateDisplay = () => {
    let filtered = recipes.filter(searchFilter).filter(favoritesFilter);

    counter.textContent = `Showing ${filtered.length} of ${recipes.length} recipes`;

    recipeContainer.innerHTML = filtered.map(createRecipeCard).join("");
  };

  // ------------------ TOGGLE FAVORITE ------------------
  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      favorites = favorites.filter(f => f !== id);
    } else {
      favorites.push(id);
    }
    localStorage.setItem("recipeFavorites", JSON.stringify(favorites));
    updateDisplay();
  };

  // ------------------ EVENTS ------------------
  searchInput.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      searchQuery = searchInput.value.trim();
      clearSearchBtn.style.display = searchQuery ? "inline" : "none";
      updateDisplay();
    }, 300);
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    clearSearchBtn.style.display = "none";
    updateDisplay();
  });

  document.querySelector(".controls").addEventListener("click", (e) => {
    if (e.target.dataset.filter) {
      currentFilter = e.target.dataset.filter;
      updateDisplay();
    }
  });

  recipeContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("favorite-btn")) {
      const id = Number(e.target.dataset.id);
      toggleFavorite(id);
    }
  });

  // ------------------ INIT ------------------
  updateDisplay();
})();