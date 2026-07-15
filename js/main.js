
const meals = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Intermediate",
    cuisine: "Italian",
    rating: 4.9,
    reviews: 512,
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=80",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    prepTime: 90,
    cookTime: 12,
    servings: 2,
    ingredients: [
      { name: "Pizza dough", amount: "300g" },
      { name: "Crushed tomatoes", amount: "200g" },
      { name: "Fresh mozzarella", amount: "250g" },
      { name: "Fresh basil leaves", amount: "" },
      { name: "Olive oil", amount: "2 tablespoons" },
      { name: "Garlic, minced", amount: "2 cloves" },
      { name: "Salt and pepper", amount: "to taste" },
      { name: "Parmesan cheese for topping", amount: "" }
    ],
    instructions: [
      "Let the dough rest at room temperature for 30 minutes.",
      "Preheat the oven to its highest setting with a pizza stone inside.",
      "Spread the crushed tomatoes evenly over the dough.",
      "Add torn mozzarella pieces and drizzle with olive oil.",
      "Bake for 10-12 minutes until the crust is golden and blistered.",
      "Top with fresh basil leaves and parmesan before serving."
    ],
    nutrition: { calories: 720, protein: 32, carbs: 85, fat: 26 },
    tips: [
      "Use '00' flour for an authentic Neapolitan-style crust.",
      "Don't overload the toppings, or the base will turn soggy.",
      "A pizza stone gives a much crispier base than a regular tray."
    ]
  },
  {
    id: 2,
    name: "Chicken Tikka Masala",
    category: "Intermediate",
    cuisine: "Asian",
    rating: 4.7,
    reviews: 389,
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1200&q=80",
    description: "Rich and creamy Indian curry with tender chicken pieces",
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    ingredients: [
      { name: "Chicken breast, cubed", amount: "600g" },
      { name: "Plain yogurt", amount: "1 cup" },
      { name: "Tikka masala paste", amount: "2 tablespoons" },
      { name: "Coconut cream", amount: "400ml" },
      { name: "Onion, diced", amount: "1" },
      { name: "Garlic, minced", amount: "4 cloves" },
      { name: "Ginger, grated", amount: "2 tablespoons" },
      { name: "Canned tomatoes", amount: "400g" },
      { name: "Fresh cilantro for garnish", amount: "" }
    ],
    instructions: [
      "Marinate the chicken in yogurt and half the tikka paste for at least 1 hour.",
      "Sear the marinated chicken in a hot pan until browned; set aside.",
      "Sauté the onion, garlic, and ginger until soft and fragrant.",
      "Stir in the remaining tikka paste, tomatoes, and coconut cream.",
      "Simmer for 15 minutes, then return the chicken to the sauce.",
      "Cook until the chicken is fully done and the sauce has thickened.",
      "Garnish with fresh cilantro and serve with rice or naan."
    ],
    nutrition: { calories: 540, protein: 41, carbs: 18, fat: 33 },
    tips: [
      "Marinating overnight gives much more tender chicken.",
      "Toast the spices briefly for a deeper flavor.",
      "Balance the acidity of the tomatoes with a touch of sugar if needed."
    ]
  },
  {
    id: 3,
    name: "Vegetable Coconut Curry",
    category: "Easy",
    cuisine: "Asian",
    rating: 4.6,
    reviews: 289,
    image:
      "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=1200&q=80",
    description: "Hearty vegetarian curry with coconut milk",
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    ingredients: [
      { name: "Potatoes, cubed", amount: "2" },
      { name: "Cauliflower, florets", amount: "1" },
      { name: "Carrots, sliced", amount: "2" },
      { name: "Chickpeas", amount: "1 can" },
      { name: "Coconut milk", amount: "400ml" },
      { name: "Curry powder", amount: "3 tablespoons" },
      { name: "Onion, diced", amount: "1" },
      { name: "Garlic, minced", amount: "3 cloves" },
      { name: "Fresh spinach", amount: "" }
    ],
    instructions: [
      "Sauté the onion and garlic until translucent.",
      "Add the curry powder and cook for 1 minute until fragrant.",
      "Add the potatoes, cauliflower, and carrots, stirring to coat.",
      "Pour in the coconut milk and simmer until vegetables are tender.",
      "Stir in the chickpeas and spinach, cooking until wilted.",
      "Season to taste and serve with rice or flatbread."
    ],
    nutrition: { calories: 410, protein: 12, carbs: 52, fat: 18 },
    tips: [
      "Roast the vegetables first for extra depth of flavor.",
      "Full-fat coconut milk gives the creamiest result.",
      "This curry tastes even better the next day."
    ]
  },
  {
    id: 4,
    name: "Classic Beef Burger",
    category: "Easy",
    cuisine: "American",
    rating: 4.6,
    reviews: 421,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
    description: "Juicy homemade burger with all the fixings",
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      { name: "Ground beef (80/20)", amount: "500g" },
      { name: "Burger buns", amount: "4" },
      { name: "Cheddar cheese slices", amount: "4" },
      { name: "Lettuce leaves", amount: "" },
      { name: "Tomato slices", amount: "" },
      { name: "Red onion, sliced", amount: "" },
      { name: "Pickles", amount: "" },
      { name: "Burger sauce or condiments", amount: "" }
    ],
    instructions: [
      "Divide the beef into 4 equal patties and season generously.",
      "Heat a skillet or grill over high heat.",
      "Cook the patties for 3-4 minutes per side for medium doneness.",
      "Add a cheese slice on top during the last minute of cooking.",
      "Toast the buns lightly on the cut side.",
      "Assemble the burger with sauce, lettuce, tomato, onion, and pickles."
    ],
    nutrition: { calories: 650, protein: 38, carbs: 35, fat: 40 },
    tips: [
      "Don't press down on the patties while cooking, it squeezes out the juices.",
      "Let the meat rest for a couple of minutes before assembling.",
      "A pinch of ice-cold water mixed into the meat keeps it extra juicy."
    ]
  },
  {
    id: 5,
    name: "Moussaka",
    category: "Intermediate",
    cuisine: "Mediterranean",
    rating: 4.8,
    reviews: 234,
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?auto=format&fit=crop&w=1200&q=80",
    description: "Traditional layered eggplant casserole with lamb",
    prepTime: 30,
    cookTime: 60,
    servings: 4,
    ingredients: [
      { name: "Eggplants, sliced", amount: "3 large" },
      { name: "Ground lamb", amount: "500g" },
      { name: "Canned tomatoes", amount: "400g" },
      { name: "Onion, diced", amount: "1" },
      { name: "Garlic, minced", amount: "3 cloves" },
      { name: "Béchamel sauce", amount: "500ml" },
      { name: "Parmesan cheese", amount: "100g" },
      { name: "Cinnamon and oregano", amount: "" },
      { name: "Olive oil", amount: "" }
    ],
    instructions: [
      "Salt the eggplant slices and let them sit for 20 minutes, then pat dry.",
      "Fry or bake the eggplant slices until golden on both sides.",
      "Brown the lamb with onion and garlic, then add tomatoes, cinnamon, and oregano.",
      "Simmer the meat sauce for 20 minutes until thickened.",
      "Layer eggplant and meat sauce in a baking dish, finishing with a layer of eggplant.",
      "Top with béchamel sauce and parmesan, then bake until golden on top.",
      "Rest for 10 minutes before slicing and serving."
    ],
    nutrition: { calories: 590, protein: 29, carbs: 24, fat: 41 },
    tips: [
      "Salting the eggplant removes bitterness and excess moisture.",
      "Letting the moussaka rest before slicing keeps the layers intact.",
      "A pinch of nutmeg in the béchamel adds a nice warmth."
    ]
  },
  {
    id: 6,
    name: "Chicken Stir-Fry",
    category: "Easy",
    cuisine: "Asian",
    rating: 4.5,
    reviews: 324,
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1200&q=80",
    description: "Quick and healthy stir-fry with colorful vegetables",
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    ingredients: [
      { name: "Chicken breast, sliced", amount: "500g" },
      { name: "Bell peppers, sliced", amount: "2" },
      { name: "Broccoli, florets", amount: "1 head" },
      { name: "Carrots, julienned", amount: "2" },
      { name: "Soy sauce", amount: "3 tablespoons" },
      { name: "Oyster sauce", amount: "2 tablespoons" },
      { name: "Sesame oil", amount: "1 tablespoon" },
      { name: "Garlic, minced", amount: "2 cloves" },
      { name: "Ginger, grated", amount: "1 tablespoon" }
    ],
    instructions: [
      "Heat sesame oil in a wok over high heat.",
      "Stir-fry the chicken until golden and cooked through, then set aside.",
      "Stir-fry the garlic and ginger for 30 seconds until fragrant.",
      "Add the vegetables and stir-fry until crisp-tender.",
      "Return the chicken to the wok and add soy sauce and oyster sauce.",
      "Toss everything together for 2 minutes and serve immediately."
    ],
    nutrition: { calories: 380, protein: 35, carbs: 20, fat: 17 },
    tips: [
      "High heat and constant tossing is the secret to a good stir-fry.",
      "Cut all vegetables to a similar size for even cooking.",
      "Prep every ingredient before you start; stir-frying moves fast."
    ]
  }
];

function getRandomIndex(arrayLength) {
  return Math.floor(Math.random() * arrayLength);
}


function getRandomMeal(excludeId = null) {
  if (meals.length === 1) return meals[0];

  let randomMeal;
  do {
    const index = getRandomIndex(meals.length);
    randomMeal = meals[index];
  } while (randomMeal.id === excludeId);

  return randomMeal;
}


function createIngredientItem(ingredient, index) {
  const li = document.createElement("li");
  li.className = "ingredient-item";
  li.innerHTML = `
    <span class="ingredient-number">${index + 1}</span>
    <span class="ingredient-text">
      ${ingredient.amount ? `${ingredient.amount} ` : ""}${ingredient.name}
    </span>
  `;
  return li;
}

function createInstructionItem(step, index) {
  const li = document.createElement("li");
  li.className = "instruction-item";
  li.innerHTML = `
    <span class="instruction-number">${index + 1}</span>
    <span class="instruction-text">${step}</span>
  `;
  return li;
}


function createTipItem(tip) {
  const li = document.createElement("li");
  li.className = "tip-item";
  li.innerHTML = `
    <i class="bi bi-lightbulb-fill tip-icon"></i>
    <span>${tip}</span>
  `;
  return li;
}


function renderMeal(meal) {
 
  document.getElementById("mealImage").src = meal.image;
  document.getElementById("mealImage").alt = meal.name;
  document.getElementById("mealRating").textContent = meal.rating.toFixed(1);
  document.getElementById("mealReviews").textContent = `(${meal.reviews} reviews)`;

  
  document.getElementById("mealCategory").textContent = meal.category;
  document.getElementById("mealCuisine").textContent = meal.cuisine;
  document.getElementById("mealName").textContent = meal.name;
  document.getElementById("mealDescription").textContent = meal.description;

  
  const totalTime = meal.prepTime + meal.cookTime;
  const warningBox = document.getElementById("prepWarning");
  warningBox.style.display = totalTime > 45 ? "flex" : "none";

  
  document.getElementById("prepTime").textContent = `${meal.prepTime} min`;
  document.getElementById("cookTime").textContent = `${meal.cookTime} min`;
  document.getElementById("servings").textContent = `${meal.servings} people`;

  
  const ingredientsList = document.getElementById("ingredientsList");
  ingredientsList.innerHTML = "";
  meal.ingredients.forEach((ingredient, index) => {
    ingredientsList.appendChild(createIngredientItem(ingredient, index));
  });

 
  const instructionsList = document.getElementById("instructionsList");
  instructionsList.innerHTML = "";
  meal.instructions.forEach((step, index) => {
    instructionsList.appendChild(createInstructionItem(step, index));
  });

  
  document.getElementById("calories").textContent = meal.nutrition.calories;
  document.getElementById("protein").textContent = `${meal.nutrition.protein}g`;
  document.getElementById("carbs").textContent = `${meal.nutrition.carbs}g`;
  document.getElementById("fat").textContent = `${meal.nutrition.fat}g`;

 
  const tipsList = document.getElementById("tipsList");
  tipsList.innerHTML = "";
  meal.tips.forEach((tip) => {
    tipsList.appendChild(createTipItem(tip));
  });


  const bookmarkBtn = document.getElementById("bookmarkBtn");
  bookmarkBtn.classList.remove("active");
  bookmarkBtn.querySelector("i").className = "bi bi-bookmark";
}


let mealHistory = [];
function addToHistory(meal) {
  mealHistory.push(meal);
}

let currentMeal = null;

function showNewRandomMeal() {
  currentMeal = getRandomMeal(currentMeal ? currentMeal.id : null);
  renderMeal(currentMeal);
  addToHistory(currentMeal);
}

document.addEventListener("DOMContentLoaded", () => {
 
  showNewRandomMeal();

  
  document.getElementById("tryAnotherBtn").addEventListener("click", showNewRandomMeal);

  
  document.getElementById("bookmarkBtn").addEventListener("click", function () {
    this.classList.toggle("active");
    const icon = this.querySelector("i");
    icon.className = this.classList.contains("active")
      ? "bi bi-bookmark-fill"
      : "bi bi-bookmark";
  });

  
  document.getElementById("historyBtn").addEventListener("click", () => {
    alert(
      mealHistory.length <= 1
        ? "لسه معملتش Try Another Recipe كفاية عشان يبقى فيه history!"
        : `شوفت ${mealHistory.length} وجبة لحد دلوقتي:\n` +
          mealHistory.map((m, i) => `${i + 1}. ${m.name}`).join("\n")
    );
  });

 
  document.getElementById("shareBtn").addEventListener("click", () => {
    if (!currentMeal) return;
    const text = `${currentMeal.name} — ${currentMeal.description}`;
    navigator.clipboard?.writeText(text);
    alert("done ✅");
  });
});
