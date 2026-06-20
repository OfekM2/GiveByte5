export const categoryIcons = {
    "Italian": "https://img.icons8.com/color/96/spaghetti.png",
    "Mexican": "https://img.icons8.com/color/96/taco.png",
    "Sushi": "https://img.icons8.com/color/96/sushi.png",
    "Burger": "https://img.icons8.com/color/96/hamburger.png",
    "Wine Bar": "https://img.icons8.com/color/96/wine-glass.png",
    "French": "https://img.icons8.com/color/96/croissant.png",
    "Indian": "https://img.icons8.com/color/96/samosa.png",
    "Chinese": "https://img.icons8.com/color/96/noodles.png",
    "Thai": "https://img.icons8.com/color/96/soup-plate.png",
    "Greek": "https://img.icons8.com/color/96/kebab.png",
    "Steakhouse": "https://img.icons8.com/color/96/steak.png",
    "Seafood": "https://img.icons8.com/color/96/crab.png",
    "Bakery & Cafe": "https://img.icons8.com/color/96/cafe.png",
    "Pizzeria": "https://img.icons8.com/color/96/pizza.png",
    "BBQ": "https://img.icons8.com/color/96/grill.png",
    "All": "https://img.icons8.com/color/96/restaurant-menu.png", 
    "Default": "https://img.icons8.com/color/96/meal.png"
  };
  
  export const getCategoryIcon = (categoryName) => {
      return categoryIcons[categoryName] || categoryIcons["Default"];
  };