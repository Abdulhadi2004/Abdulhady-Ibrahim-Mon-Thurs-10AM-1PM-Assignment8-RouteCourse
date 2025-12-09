const recipes = [
  {
    title: "Classic Olivier Salad (Russian Potato Salad)",
    Img: "imgs/Creamy-salad-1-min.jpg",
    rating: 4.5,
    reviews: 150,
    prepTime: "30 min",
    cookTime: "20 min",
    servings: 6,
    level: "Easy",
    cuisine: "Eastern European",
    ingredients: [
      "3 boiled potatoes and 2 carrots, diced small",
      "3 hard-boiled eggs and 4 pickles, diced",
      "1 cup canned peas, drained",
      "1 cup creamy mayonnaise",
      "Fresh dill, salt, and pepper to taste",
    ],
    instruction: [
      "Boil potatoes, carrots, and eggs until tender, then cool.",
      "Dice all vegetables, eggs, and pickles into equal cubes.",
      "Combine all diced ingredients and peas in a large bowl.",
      "Add mayonnaise and mix until everything is evenly coated.",
      "Refrigerate for 1 hour and garnish with dill before serving.",
    ],
    nutrition: {
      calories: 320,
      protein: "8g",
      carbs: "25g",
      fat: "22g",
      fiber: "4g",
      sodium: "580mg",
    },
    chefTips: [
      "Dice all ingredients to the exact same size (pea-sized) for the perfect traditional texture.",
      "Pat the pickles and peas dry with paper towels before mixing; excess moisture can make the mayonnaise dressing watery.",
      "Season the boiling water for the vegetables generously with salt to infuse flavor from the inside out.",
      "For a sharper flavor profile, add a teaspoon of apple cider vinegar or a splash of pickle brine to the mayonnaise mixture.",
    ],
  },

  {
    title: "Spicy Seafood Stew with Sourdough",
    Img: "imgs/seafood-1.jpg",
    rating: 4.8,
    reviews: 320,
    prepTime: "25 min",
    cookTime: "30 min",
    servings: 2,
    level: "Intermediate",
    cuisine: "Mediterranean",
    ingredients: [
      "500g mixed seafood (shrimp, mussels, calamari)",
      "2 cups tomato-based seafood broth",
      "1/2 cup white wine",
      "3 garlic cloves and chili flakes",
      "2 thick slices of toasted sourdough bread",
    ],
    instruction: [
      "Sauté garlic and chili flakes in olive oil until fragrant.",
      "Add wine to deglaze, then pour in broth and simmer.",
      "Add calamari first, cooking for about 2 minutes.",
      "Add shrimp and mussels, covering until shells open.",
      "Serve hot in a deep bowl with the toasted bread.",
    ],
    nutrition: {
      calories: 450,
      protein: "38g",
      carbs: "42g",
      fat: "12g",
      fiber: "3g",
      sodium: "890mg",
    },
    chefTips: [
      "Add the seafood in stages; calamari takes longer than shrimp, so don't add them all at once.",
      "Rub a raw garlic clove over the toasted sourdough slices while they are still hot for an aromatic garlic bread side.",
      "If you have shrimp shells, simmer them in the broth for 10 minutes and strain before cooking to deepen the seafood flavor.",
      "Do not let the stew boil rapidly once the seafood is added; a gentle simmer prevents the proteins from becoming rubbery.",
    ],
  },

  {
    title: "Chicken Caesar Salad with Parmesan",
    Img: "imgs/Creamy-salad-3-min.jpg",
    rating: 4.6,
    reviews: 215,
    prepTime: "15 min",
    cookTime: "15 min",
    servings: 2,
    level: "Easy",
    cuisine: "Italian-American",
    ingredients: [
      "1 large head romaine lettuce, chopped",
      "2 grilled chicken breasts, sliced",
      "1/2 cup cherry tomatoes, halved",
      "1/3 cup parmesan shavings and croutons",
      "1/4 cup creamy Caesar dressing",
    ],
    instruction: [
      "Season and grill the chicken breasts, then slice thinly.",
      "Wash and chop the lettuce and halve the tomatoes.",
      "Place greens and tomatoes in a large mixing bowl.",
      "Toss well with Caesar dressing until leaves are coated.",
      "Top with chicken, croutons, and parmesan shavings to serve.",
    ],
    nutrition: {
      calories: 390,
      protein: "28g",
      carbs: "22g",
      fat: "20g",
      fiber: "5g",
      sodium: "610mg",
    },
    chefTips: [
      "Ensure lettuce is completely dry before tossing, otherwise the dressing will slide off the leaves.",
      "Let the grilled chicken rest for at least 5 minutes before slicing to keep the juices locked inside the meat.",
      "Rub the mixing bowl with a cut clove of garlic before adding the lettuce for a subtle, background garlic aroma.",
      "For the crunchiest croutons, toss stale bread cubes in olive oil and bake them fresh rather than using store-bought ones.",
    ],
  },

  {
    title: "One-Pan Chicken and Pepper Rice",
    Img: "imgs/Creamy-salad-2-min.jpg",
    rating: 4.4,
    reviews: 180,
    prepTime: "10 min",
    cookTime: "25 min",
    servings: 4,
    level: "Easy",
    cuisine: "International",
    ingredients: [
      "500g chicken pieces (chunks or thighs)",
      "1.5 cups long-grain rice",
      "2 bell peppers (red and yellow), sliced",
      "1 red onion, sliced thin",
      "3 cups broth mixed with turmeric and paprika",
    ],
    instruction: [
      "Sear seasoned chicken in a skillet until browned, then remove.",
      "Sauté onions and peppers in the same pan for 3 minutes.",
      "Stir in the rice to toast it slightly with the oil.",
      "Pour in the spiced broth and return chicken to pan.",
      "Cover and simmer for 20 minutes until rice is fluffy.",
    ],
    nutrition: {
      calories: 410,
      protein: "25g",
      carbs: "55g",
      fat: "9g",
      fiber: "3g",
      sodium: "720mg",
    },
    chefTips: [
      "Toast the uncooked rice in the pan with the vegetables for a minute before adding liquid for nuttier flavor.",
      "Use chicken thighs rather than breast meat; they remain juicy during the longer simmering time required for the rice.",
      "Avoid stirring the rice once the liquid is added and the lid is on, as this releases starch and makes the dish gummy.",
      "Let the dish rest off the heat with the lid on for 5 minutes after cooking to allow the rice grains to firm up individually.",
    ],
  },

  {
    title: "Grilled Chili Tiger Prawns",
    Img: "imgs/seafood-3.jpg",
    rating: 4.9,
    reviews: 410,
    prepTime: "15 min",
    cookTime: "10 min",
    servings: 2,
    level: "Easy",
    cuisine: "Asian Fusion",
    ingredients: [
      "6-8 large tiger prawns, shell-on",
      "1 large red chili, halved",
      "3 tbsp lime juice and fish sauce mix",
      "1 tsp garlic and brown sugar paste",
      "Fresh cilantro sprigs for garnish",
    ],
    instruction: [
      "Preheat your grill to high heat and oil the grates.",
      "Brush prawns with the garlic paste and place on grill.",
      "Grill prawns and chili for 3-4 minutes per side.",
      "Mix the lime, fish sauce, and sugar for dipping.",
      "Serve prawns hot with the charred chili and sauce.",
    ],
    nutrition: {
      calories: 180,
      protein: "22g",
      carbs: "8g",
      fat: "6g",
      fiber: "1g",
      sodium: "540mg",
    },
    chefTips: [
      "Grilling with the shell on keeps the prawns juicy and adds a deeper smoky flavor to the meat.",
      "Use kitchen scissors to snip down the back of the shell and devein the prawns without removing the shell completely.",
      "Soak bamboo skewers in water for 30 minutes before grilling to prevent them from burning over the high heat.",
      "Add the lime juice only at the very end or as a dipping sauce; adding citrus to the marinade too early can start 'cooking' the raw shrimp meat.",
    ],
  },
];

function randomRecipe() {
  var i = Math.floor(Math.random() * 4);
  document.getElementById(
    "allData"
  ).innerHTML = `      <div class="container py-5">
        <div class="card border-0 shadow-lg overflow-hidden rounded-4">
          <div class="row g-0">
            <div class="col-lg-5 position-relative" style="min-height: 450px">
              <img
                src="${recipes[i].Img}"
                alt="Salmon"
                class="w-100 h-100 object-fit-cover"
              />

              <div class="position-absolute top-0 start-0 m-4">
                <span
                  class="badge bg-white text-dark rounded-pill py-2 px-3 shadow-sm"
                >
                  <i class="fa-solid fa-star text-warning me-1"></i> ${recipes[i].rating}
                  <span class="text-muted fw-normal">(${recipes[i].reviews} reviews)</span>
                </span>
              </div>

              <div
                class="position-absolute bottom-0 start-50 translate-middle-x mb-4 w-75"
              >
                <div
                  class="bg-white rounded-4 p-3 shadow d-flex justify-content-around text-center"
                >
                  <div>
                    <i class="fa-regular fa-clock text-main mb-1"></i>
                    <div class="text-muted small-txt">Prep Time</div>
                    <div class="fw-bold text-dark">${recipes[i].prepTime}</div>
                  </div>
                  <div class="vr mx-1"></div>
                  <div>
                    <i class="fa-solid fa-fire text-main mb-1"></i>
                    <div class="text-muted small-txt">Cook Time</div>
                    <div class="fw-bold text-dark">${recipes[i].cookTime}</div>
                  </div>
                  <div class="vr mx-1"></div>
                  <div>
                    <i class="fa-solid fa-user-group text-primary mb-1"></i>
                    <div class="text-muted small-txt">Servings</div>
                    <div class="fw-bold text-dark">${recipes[i].servings} people</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="col-lg-7 bg-white p-4 p-md-5 d-flex flex-column h-100">
              <div
                class="d-flex justify-content-between align-items-start mb-3"
              >
                <div>
                  <span
                    class="badge bg-success-subtle text-success rounded-pill px-3"
                    >${recipes[i].level}</span // easy 
                  >
                  <span
                    class="badge bg-primary-subtle text-primary rounded-pill px-3"
                    >${recipes[i].cuisine}</span // type of food
                  >
                </div>
                <div class="d-flex gap-2">
                  <button
                    class="btn btn-light rounded-circle text-main shadow-sm btn-icon"
                  >
                    <i class="fa-regular fa-bookmark"></i>
                  </button>
                  <button
                    class="btn btn-light rounded-circle text-main shadow-sm btn-icon"
                  >
                    <i class="fa-solid fa-share-nodes"></i>
                  </button>
                </div>
              </div>

              <h1 class="fw-bold h2 mb-2">${recipes[i].title}</h1>

              <ul
                class="nav nav-pills mb-4 border-bottom pb-2 gap-3 gap-md-4"
                id="recipeTab"
                role="tablist"
              >
                <li class="nav-item">
                  <button
                    class="btn nav-link-custom active pb-2"
                    data-bs-toggle="pill"
                    data-bs-target="#ingredients"
                  >
                    Ingredients
                  </button>
                </li>
                <li class="nav-item">
                  <button
                    class="btn nav-link-custom pb-2 text-muted"
                    data-bs-toggle="pill"
                    data-bs-target="#instructions"
                  >
                    Instructions
                  </button>
                </li>
                <li class="nav-item">
                  <button
                    class="btn nav-link-custom pb-2 text-muted"
                    data-bs-toggle="pill"
                    data-bs-target="#nutrition"
                  >
                    Nutrition
                  </button>
                </li>
                <li class="nav-item">
                  <button
                    class="btn nav-link-custom pb-2 text-muted"
                    data-bs-toggle="pill"
                    data-bs-target="#tips"
                  >
                    Chef's Tips
                  </button>
                </li>
              </ul>

              <div
                class="tab-content flex-grow-1 custom-scrollbar pe-2"
                style="max-height: 400px; overflow-y: auto"
                id="recipeTabContent"
              >
                <div class="tab-pane fade show active" id="ingredients">
                  <div class="bg-light-cream rounded-4 p-4">
                    <div class="vstack gap-3">
                      <div class="d-flex align-items-center">
                        <span class="step-number me-3">1</span>
                        <span>${recipes[i].ingredients[0]}</span>
                      </div>
                      <div class="d-flex align-items-center">
                        <span class="step-number me-3">2</span>
                        <span>${recipes[i].ingredients[1]}</span>
                      </div>
                      <div class="d-flex align-items-center">
                        <span class="step-number me-3">3</span>
                        <span>${recipes[i].ingredients[2]}</span>
                      </div>
                      <div class="d-flex align-items-center">
                        <span class="step-number me-3">4</span>
                        <span>${recipes[i].ingredients[3]}</span>
                      </div>
                      <div class="d-flex align-items-center">
                        <span class="step-number me-3">5</span>
                        <span>${recipes[i].ingredients[4]}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="tab-pane fade" id="instructions">
                  <div class="vstack gap-4">
                    <div class="d-flex align-items-start">
                      <div class="instruction-num me-3">1</div>
                      <div class="pt-1">
                        <p class="text-muted mb-0">
                            ${recipes[i].instruction[0]}
                        </p>
                      </div>
                    </div>

                    <div class="d-flex align-items-start">
                      <div class="instruction-num me-3">2</div>
                      <div class="pt-1">
                        <p class="text-muted mb-0">
                            ${recipes[i].instruction[1]}
                        </p>
                      </div>
                    </div>

                    <div class="d-flex align-items-start">
                      <div class="instruction-num me-3">3</div>
                      <div class="pt-1">
                        <p class="text-muted mb-0">
                             ${recipes[i].instruction[2]}
                        </p>
                      </div>
                    </div>

                    <div class="d-flex align-items-start">
                      <div class="instruction-num me-3">4</div>
                      <div class="pt-1">
                        <p class="text-muted mb-0">
                            ${recipes[i].instruction[3]}
                        </p>
                      </div>
                    </div>

                    <div class="d-flex align-items-start">
                      <div class="instruction-num me-3">5</div>
                      <div class="pt-1">
                        <p class="text-muted mb-0">
                            ${recipes[i].instruction[4]}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="tab-pane fade" id="nutrition">
                  <div class="row g-3">
                    <div class="col-md-6">
                      <div
                        class="p-3 bg-light rounded-4 d-flex align-items-center justify-content-between"
                      >
                        <div class="d-flex align-items-center gap-3">
                          <div
                            class="nutri-icon bg-warning-subtle text-warning"
                          >
                            <i class="fa-solid fa-fire"></i>
                          </div>
                          <span class="text-muted fw-medium">Calories</span>
                        </div>
                        <span class="fw-bold fs-5"> ${recipes[i].nutrition.calories} kcal</span>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div
                        class="p-3 bg-light rounded-4 d-flex align-items-center justify-content-between"
                      >
                        <div class="d-flex align-items-center gap-3">
                          <div
                            class="nutri-icon bg-primary-subtle text-primary"
                          >
                            <i class="fa-solid fa-dumbbell"></i>
                          </div>
                          <span class="text-muted fw-medium">Protein</span>
                        </div>
                        <span class="fw-bold fs-5">${recipes[i].nutrition.protein}</span>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div
                        class="p-3 bg-light rounded-4 d-flex align-items-center justify-content-between"
                      >
                        <div class="d-flex align-items-center gap-3">
                          <div
                            class="nutri-icon bg-warning-subtle text-warning"
                          >
                            <i class="fa-solid fa-wheat-awn"></i>
                          </div>
                          <span class="text-muted fw-medium">Carbs</span>
                        </div>
                        <span class="fw-bold fs-5">${recipes[i].nutrition.carbs}</span>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div
                        class="p-3 bg-light rounded-4 d-flex align-items-center justify-content-between"
                      >
                        <div class="d-flex align-items-center gap-3">
                          <div class="nutri-icon bg-danger-subtle text-danger">
                            <i class="fa-solid fa-droplet"></i>
                          </div>
                          <span class="text-muted fw-medium">Fat</span>
                        </div>
                        <span class="fw-bold fs-5">${recipes[i].nutrition.fat}</span>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div
                        class="p-3 bg-light rounded-4 d-flex align-items-center justify-content-between"
                      >
                        <div class="d-flex align-items-center gap-3">
                          <div
                            class="nutri-icon bg-success-subtle text-success"
                          >
                            <i class="fa-solid fa-leaf"></i>
                          </div>
                          <span class="text-muted fw-medium">Fiber</span>
                        </div>
                        <span class="fw-bold fs-5">${recipes[i].nutrition.fiber}</span>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div
                        class="p-3 bg-light rounded-4 d-flex align-items-center justify-content-between"
                      >
                        <div class="d-flex align-items-center gap-3">
                          <div class="nutri-icon bg-danger-subtle text-danger">
                            <i class="fa-solid fa-cube"></i>
                          </div>
                          <span class="text-muted fw-medium">Sodium</span>
                        </div>
                        <span class="fw-bold fs-5">${recipes[i].nutrition.sodium}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="tab-pane fade" id="tips">
                  <div class="vstack gap-3">
                    <div
                      class="tip-card d-flex align-items-center gap-3 p-3 rounded-3"
                    >
                      <div class="tip-icon">
                        <i class="fa-solid fa-check"></i>
                      </div>
                      <span class="text-dark"
                        >${recipes[i].chefTips[0]}</span
                      >
                    </div>

                    <div
                      class="tip-card d-flex align-items-center gap-3 p-3 rounded-3"
                    >
                      <div class="tip-icon">
                        <i class="fa-solid fa-check"></i>
                      </div>
                      <span class="text-dark">
                        ${recipes[i].chefTips[1]}</span>
                    </div>

                    <div
                      class="tip-card d-flex align-items-center gap-3 p-3 rounded-3"
                    >
                      <div class="tip-icon">
                        <i class="fa-solid fa-check"></i>
                      </div>
                      <span class="text-dark"
                        >${recipes[i].chefTips[2]}</span
                      >
                    </div>

                    <div
                      class="tip-card d-flex align-items-center gap-3 p-3 rounded-3"
                    >
                      <div class="tip-icon">
                        <i class="fa-solid fa-check"></i>
                      </div>
                      <span class="text-dark"
                        >${recipes[i].chefTips[3]}</span
                      >
                    </div>
                  </div>
                </div>
              </div>

              <div class="mt-auto pt-4">
                <button
                  onclick="randomRecipe()"
                  class="btn bg-main text-white px-4 py-3 w-100 rounded-3 shadow-sm hover-effect fw-bold"
                >
                  <i class="fa-solid fa-rotate me-2"></i> Try Another Recipe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>`;
}
