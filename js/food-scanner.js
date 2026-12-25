/**
 * NISHANT CHANDER — Gram-Accurate Food & Meal Calorie Calculator
 *
 * Instant, 100% Offline-Ready Text & Search Nutrition Engine:
 *  - Verified 52-Item USDA / ICMR Per-100g Indian & Everyday Fitness Food Database
 *  - Live Search Autocomplete + Category Browsing (Indian, High Protein, Fruits & Veg)
 *  - Gram & Count-Aware Multi-Item Meal Parser ("200g chicken breast, 150g rice, 2 roti")
 *  - Exact Gram Weight Slider + Serving Presets + Meal Plate Builder
 */
(function initFoodCalorieCalculator() {
  'use strict';

  /* ========================================================================
     1. VERIFIED PER-100G NUTRITION DATABASE (USDA / ICMR STANDARD VALUES)
  ======================================================================== */
  const FOOD_DB = [
    // --- Indian & Karnataka Fitness Staples ---
    { name: 'Grilled Chicken & Rice Bowl', cat: 'protein', keywords: ['chicken and rice', 'chicken rice', 'chicken bowl'], defaultGrams: 350, unitLabel: '1 standard bowl', kcal100: 146, p100: 13.1, c100: 15.4, f100: 3.1, fib100: 1.1, verdict: 'High protein and clean carbs — top choice for lean muscle gain and fat loss.' },
    { name: 'Grilled Chicken Breast', cat: 'protein', keywords: ['chicken breast', 'grilled chicken', 'roasted chicken', 'chicken'], defaultGrams: 200, unitLabel: '1 cooked breast', kcal100: 165, p100: 31.0, c100: 0, f100: 3.6, fib100: 0, verdict: 'Leanest whole-food protein source — 31g protein per 100g cooked.' },
    { name: 'Paneer (Cottage Cheese)', cat: 'protein', keywords: ['paneer', 'cottage cheese', 'paneer bhurji', 'palak paneer'], defaultGrams: 150, unitLabel: '1 serving', kcal100: 265, p100: 18.3, c100: 3.4, f100: 20.8, fib100: 0, verdict: 'Great vegetarian protein — switch to low-fat paneer if cutting calories.' },
    { name: 'Paneer Bhurji & 2 Roti', cat: 'indian', keywords: ['paneer roti', 'paneer bhurji roti'], defaultGrams: 260, unitLabel: '150g bhurji + 2 rotis', kcal100: 208, p100: 11.5, c100: 17.7, f100: 9.2, fib100: 2.7, verdict: 'Solid vegetarian high-protein meal for everyday Indian kitchens.' },
    { name: 'Paneer Tikka', cat: 'protein', keywords: ['paneer tikka', 'tikka', 'tandoori paneer'], defaultGrams: 200, unitLabel: '6–8 grilled pieces', kcal100: 240, p100: 17.0, c100: 6.0, f100: 16.0, fib100: 1.5, verdict: 'High-protein veg starter; keep oil brushing light for fat loss.' },
    { name: 'Whole Wheat Roti / Chapati', cat: 'indian', keywords: ['roti', 'chapati', 'phulka', 'wheat roti'], defaultGrams: 35, unitLabel: '1 medium roti', kcal100: 297, p100: 9.8, c100: 59.5, f100: 2.5, fib100: 8.5, verdict: 'Clean everyday complex carbs — pair with paneer, eggs, dal, or chicken.' },
    { name: 'Steamed White Rice (Cooked)', cat: 'indian', keywords: ['white rice', 'rice', 'chawal', 'steamed rice', 'jeera rice'], defaultGrams: 200, unitLabel: '1 medium bowl', kcal100: 130, p100: 2.7, c100: 28.2, f100: 0.3, fib100: 0.4, verdict: 'Clean, easy-to-digest carb source — great before or after gym sessions.' },
    { name: 'Brown Rice (Cooked)', cat: 'indian', keywords: ['brown rice'], defaultGrams: 200, unitLabel: '1 medium bowl', kcal100: 112, p100: 2.6, c100: 23.5, f100: 0.9, fib100: 1.8, verdict: 'Steady energy with extra fiber and minerals.' },
    { name: 'Masala Dosa with Sambar', cat: 'indian', keywords: ['masala dosa', 'dosa', 'plain dosa'], defaultGrams: 220, unitLabel: '1 dosa + sambar', kcal100: 175, p100: 4.5, c100: 28.2, f100: 5.0, fib100: 2.7, verdict: 'Classic South Indian energy meal — add eggs or whey on the side for protein.' },
    { name: 'Idli (Steamed)', cat: 'indian', keywords: ['idli', 'idli sambar', 'idly'], defaultGrams: 45, unitLabel: '1 steamed idli', kcal100: 146, p100: 4.9, c100: 28.8, f100: 0.8, fib100: 2.0, verdict: 'Light, steamed, low-fat South Indian carbs — awesome pre-workout breakfast.' },
    { name: 'Ragi Mudde & Sambar', cat: 'indian', keywords: ['ragi mudde', 'ragi', 'mudde', 'millet'], defaultGrams: 280, unitLabel: '1 ragi ball + sambar', kcal100: 121, p100: 3.9, c100: 22.9, f100: 1.4, fib100: 3.2, verdict: 'Karnataka powerhouse — rich in calcium, fiber, and long-lasting energy.' },
    { name: 'Chicken Biryani', cat: 'indian', keywords: ['chicken biryani', 'biryani', 'dum biryani'], defaultGrams: 350, unitLabel: '1 standard plate', kcal100: 183, p100: 9.2, c100: 19.4, f100: 6.8, fib100: 1.1, verdict: 'Tasty high-calorie favorite — pair with cucumber raita and watch portion weight.' },
    { name: 'Dal Tadka / Cooked Lentils', cat: 'indian', keywords: ['dal', 'daal', 'lentil', 'sambar', 'tadka'], defaultGrams: 200, unitLabel: '1 medium bowl', kcal100: 108, p100: 6.2, c100: 14.5, f100: 2.8, fib100: 4.1, verdict: 'Nutritious fiber-rich base — combine with rice/roti plus a lean protein source.' },
    { name: 'Dal Chawal & Curd', cat: 'indian', keywords: ['dal chawal', 'dal rice'], defaultGrams: 360, unitLabel: '1 bowl dal + rice + curd', kcal100: 131, p100: 4.4, c100: 21.1, f100: 2.8, fib100: 2.2, verdict: 'Comforting Indian staple — add 100g paneer, soya, or chicken for higher protein.' },
    { name: 'Soya Chunks (Dry Weight)', cat: 'protein', keywords: ['soya', 'soy chunks', 'soya chunks', 'nutrela'], defaultGrams: 50, unitLabel: '50g dry (~150g boiled)', kcal100: 345, p100: 52.0, c100: 33.0, f100: 0.5, fib100: 13.0, verdict: 'Budget vegetarian protein champion — 52g protein per 100g dry weight.' },
    { name: 'Rajma Curry (Cooked)', cat: 'indian', keywords: ['rajma', 'kidney beans', 'rajma chawal'], defaultGrams: 200, unitLabel: '1 bowl curry', kcal100: 132, p100: 7.4, c100: 20.8, f100: 2.1, fib100: 5.8, verdict: 'Hearty plant protein and fiber — great for keeping hunger controlled.' },
    { name: 'Poha with Peanuts', cat: 'indian', keywords: ['poha', 'flattened rice'], defaultGrams: 200, unitLabel: '1 medium bowl', kcal100: 148, p100: 3.5, c100: 24.0, f100: 4.5, fib100: 2.0, verdict: 'Quick morning carbs — add sprouts, paneer, or eggs for complete nutrition.' },
    { name: 'South Indian Veg Thali', cat: 'indian', keywords: ['thali', 'veg thali', 'meals', 'south indian meals'], defaultGrams: 500, unitLabel: '1 full plate', kcal100: 136, p100: 3.8, c100: 22.4, f100: 3.2, fib100: 2.6, verdict: 'Rich in variety — moderate the rice portion and add curd or paneer.' },
    { name: 'Chole Bhature', cat: 'indian', keywords: ['chole bhature', 'bhature', 'puri'], defaultGrams: 320, unitLabel: '2 bhaturas + chole', kcal100: 238, p100: 5.6, c100: 30.0, f100: 10.6, fib100: 3.1, verdict: 'Calorie-dense treat meal — enjoy occasionally and keep other meals light.' },
    { name: 'Samosa', cat: 'indian', keywords: ['samosa'], defaultGrams: 100, unitLabel: '1 medium samosa', kcal100: 262, p100: 5.5, c100: 32.0, f100: 12.8, fib100: 2.5, verdict: 'Deep-fried snack — watch portion size if targeting belly fat loss.' },

    // --- Eggs, Protein, Dairy & Fish ---
    { name: 'Boiled Eggs (Whole)', cat: 'protein', keywords: ['boiled egg', 'boiled eggs', 'egg', 'eggs', 'anda'], defaultGrams: 50, unitLabel: '1 large egg', kcal100: 155, p100: 12.6, c100: 1.1, f100: 10.6, fib100: 0, verdict: 'Gold-standard whole protein and vitamins — 1 egg is ~78 kcal & 6.3g protein.' },
    { name: 'Egg Whites (Cooked)', cat: 'protein', keywords: ['egg white', 'egg whites', 'whites'], defaultGrams: 100, unitLabel: '3 large egg whites', kcal100: 52, p100: 10.9, c100: 0.7, f100: 0.2, fib100: 0, verdict: 'Virtually pure lean protein — ideal for cutting fat while preserving muscle.' },
    { name: 'Omelette (Whole Eggs)', cat: 'protein', keywords: ['omelette', 'omelet', 'scrambled eggs', 'egg bhurji'], defaultGrams: 140, unitLabel: '2-egg omelette', kcal100: 154, p100: 10.6, c100: 1.6, f100: 11.8, fib100: 0.3, verdict: 'Quick, filling high-protein breakfast — use minimal oil/butter.' },
    { name: 'Whey Protein Scoop', cat: 'protein', keywords: ['whey', 'protein shake', 'whey protein', 'protein powder', 'scoop'], defaultGrams: 33, unitLabel: '1 standard scoop', kcal100: 378, p100: 73.0, c100: 9.0, f100: 5.5, fib100: 1.0, verdict: 'Fast, convenient 24g protein boost after workouts or between meals.' },
    { name: 'Oats (Rolled Dry)', cat: 'protein', keywords: ['oats', 'oatmeal', 'porridge'], defaultGrams: 50, unitLabel: '1/2 cup dry oats', kcal100: 389, p100: 16.9, c100: 66.3, f100: 6.9, fib100: 10.6, verdict: 'High-fiber slow carbs — great with whey protein, milk, or eggs.' },
    { name: 'Oats & Whey Protein Bowl', cat: 'protein', keywords: ['oats whey', 'protein oats', 'proats'], defaultGrams: 260, unitLabel: '50g oats + 1 scoop whey + banana', kcal100: 158, p100: 13.1, c100: 20.0, f100: 2.7, fib100: 3.1, verdict: 'Balanced muscle-building breakfast keeping you full for hours.' },
    { name: 'Grilled Fish / Salmon', cat: 'protein', keywords: ['fish', 'salmon', 'fish curry', 'grilled fish', 'tuna'], defaultGrams: 150, unitLabel: '1 fillet', kcal100: 185, p100: 22.5, c100: 0, f100: 10.2, fib100: 0, verdict: 'Rich in lean protein and heart-healthy Omega-3 fatty acids.' },
    { name: 'Curd / Greek Yogurt', cat: 'protein', keywords: ['curd', 'dahi', 'yogurt', 'greek yogurt'], defaultGrams: 200, unitLabel: '1 bowl', kcal100: 78, p100: 6.5, c100: 4.5, f100: 3.5, fib100: 0, verdict: 'Gut-friendly probiotic dairy — great snack or high-protein side.' },
    { name: 'Milk (Toned)', cat: 'protein', keywords: ['milk', 'toned milk'], defaultGrams: 250, unitLabel: '1 glass (250ml)', kcal100: 58, p100: 3.1, c100: 4.8, f100: 3.0, fib100: 0, verdict: 'Good calcium and protein base for oats or post-workout shakes.' },
    { name: 'Peanut Butter', cat: 'protein', keywords: ['peanut butter', 'pb'], defaultGrams: 16, unitLabel: '1 tablespoon', kcal100: 588, p100: 25.0, c100: 20.0, f100: 50.0, fib100: 6.0, verdict: 'Healthy fats and calories — measure with a spoon since it adds up fast.' },
    { name: 'Almonds / Mixed Nuts', cat: 'produce', keywords: ['almonds', 'nuts', 'badam', 'peanuts', 'cashews'], defaultGrams: 28, unitLabel: '1 small handful (~20 nuts)', kcal100: 579, p100: 21.2, c100: 21.6, f100: 49.9, fib100: 12.5, verdict: 'Nutrient-dense healthy fats — great afternoon snack in measured portions.' },

    // --- Fruits & Vegetables ---
    { name: 'Banana', cat: 'produce', keywords: ['banana', 'kela'], defaultGrams: 118, unitLabel: '1 medium banana', kcal100: 89, p100: 1.1, c100: 22.8, f100: 0.3, fib100: 2.6, verdict: 'Fast natural energy and potassium — perfect 30 mins before training.' },
    { name: 'Apple', cat: 'produce', keywords: ['apple', 'seb'], defaultGrams: 182, unitLabel: '1 medium apple', kcal100: 52, p100: 0.3, c100: 13.8, f100: 0.2, fib100: 2.4, verdict: 'Crisp, low-calorie, high-fiber fruit that helps curb sweet cravings.' },
    { name: 'Orange', cat: 'produce', keywords: ['orange', 'santra'], defaultGrams: 140, unitLabel: '1 medium orange', kcal100: 47, p100: 0.9, c100: 11.8, f100: 0.1, fib100: 2.4, verdict: 'Refreshing Vitamin C boost with under 70 calories.' },
    { name: 'Strawberries / Mixed Berries', cat: 'produce', keywords: ['strawberry', 'strawberries', 'berries'], defaultGrams: 150, unitLabel: '1 cup', kcal100: 32, p100: 0.7, c100: 7.7, f100: 0.3, fib100: 2.0, verdict: 'Ultra-low-calorie antioxidant fruit — great on oats or curd.' },
    { name: 'Pineapple', cat: 'produce', keywords: ['pineapple'], defaultGrams: 165, unitLabel: '1 cup chunks', kcal100: 50, p100: 0.5, c100: 13.1, f100: 0.1, fib100: 1.4, verdict: 'Hydrating tropical fruit with digestive bromelain enzymes.' },
    { name: 'Pomegranate', cat: 'produce', keywords: ['pomegranate', 'anaar'], defaultGrams: 150, unitLabel: '1 cup seeds', kcal100: 83, p100: 1.7, c100: 18.7, f100: 1.2, fib100: 4.0, verdict: 'Rich in antioxidants and blood-flow boosting nitrates.' },
    { name: 'Broccoli (Steamed)', cat: 'produce', keywords: ['broccoli'], defaultGrams: 150, unitLabel: '1.5 cups', kcal100: 35, p100: 2.4, c100: 7.2, f100: 0.4, fib100: 3.3, verdict: 'High-volume fat-loss green packed with fiber and micronutrients.' },
    { name: 'Cauliflower / Gobi', cat: 'produce', keywords: ['cauliflower', 'gobi'], defaultGrams: 150, unitLabel: '1.5 cups', kcal100: 25, p100: 1.9, c100: 5.0, f100: 0.3, fib100: 2.0, verdict: 'Very low-calorie veggie — great volume booster for fat loss.' },
    { name: 'Fresh Green Salad / Cucumber', cat: 'produce', keywords: ['salad', 'cucumber', 'veggies', 'green salad'], defaultGrams: 220, unitLabel: '1 large bowl', kcal100: 42, p100: 2.2, c100: 6.5, f100: 1.0, fib100: 2.8, verdict: 'High-volume, low-calorie crunch — add grilled chicken, tofu, or eggs to make a meal.' },
    { name: 'Sweet Corn / Boiled Corn', cat: 'produce', keywords: ['corn', 'sweet corn'], defaultGrams: 150, unitLabel: '1 cup kernels', kcal100: 96, p100: 3.4, c100: 21.0, f100: 1.5, fib100: 2.4, verdict: 'Tasty complex carb snack — skip heavy butter when cutting.' },
    { name: 'Mushrooms (Cooked)', cat: 'produce', keywords: ['mushroom', 'mushrooms'], defaultGrams: 150, unitLabel: '1 cup sautéed', kcal100: 28, p100: 2.2, c100: 5.3, f100: 0.5, fib100: 2.2, verdict: 'Super low-calorie savory add-in for omelettes, bowls, and curries.' },

    // --- Everyday Popular Meals ---
    { name: 'Cheese Pizza', cat: 'popular', keywords: ['pizza', 'pepperoni pizza', 'cheese pizza'], defaultGrams: 214, unitLabel: '2 medium slices', kcal100: 266, p100: 11.4, c100: 33.0, f100: 10.1, fib100: 2.3, verdict: 'Fine as an occasional meal — balance your day with lean protein and extra steps.' },
    { name: 'Burger / Cheeseburger', cat: 'popular', keywords: ['burger', 'cheeseburger', 'hamburger', 'chicken burger'], defaultGrams: 220, unitLabel: '1 regular burger', kcal100: 254, p100: 13.5, c100: 24.0, f100: 11.8, fib100: 1.5, verdict: 'Higher in calories and fats — swap fries for a salad or grilled protein option.' },
    { name: 'Wrap / Burrito / Roll', cat: 'popular', keywords: ['burrito', 'wrap', 'roll', 'kathi roll', 'shawarma'], defaultGrams: 260, unitLabel: '1 full wrap', kcal100: 195, p100: 10.2, c100: 24.5, f100: 6.4, fib100: 3.2, verdict: 'Convenient on-the-go meal — ask for extra chicken/paneer and light mayo.' },
    { name: 'Pasta / Noodles', cat: 'popular', keywords: ['pasta', 'spaghetti', 'noodles', 'carbonara', 'macaroni'], defaultGrams: 250, unitLabel: '1 bowl', kcal100: 162, p100: 6.2, c100: 24.0, f100: 4.8, fib100: 1.8, verdict: 'Carb-focused dish — add grilled chicken or veggies to improve protein balance.' },
    { name: 'Whole Wheat Bread / Toast', cat: 'popular', keywords: ['bread', 'toast', 'sandwich', 'bagel', 'bun'], defaultGrams: 70, unitLabel: '2 slices', kcal100: 252, p100: 11.5, c100: 43.0, f100: 3.5, fib100: 6.2, verdict: 'Handy carb base — top with eggs, paneer, or peanut butter.' },
    { name: 'Pancakes / Waffles', cat: 'popular', keywords: ['pancake', 'pancakes', 'waffle', 'waffles'], defaultGrams: 150, unitLabel: '2 medium pieces', kcal100: 227, p100: 6.4, c100: 28.3, f100: 9.7, fib100: 1.5, verdict: 'Sweet carb breakfast — try adding whey protein to the batter for a fitness version.' },
    { name: 'Boiled / Roasted Potato', cat: 'produce', keywords: ['potato', 'potatoes', 'aloo', 'mashed potato'], defaultGrams: 200, unitLabel: '1 medium serving', kcal100: 88, p100: 2.0, c100: 19.5, f100: 0.2, fib100: 2.1, verdict: 'One of the most filling carb sources on earth when boiled or air-fried!' },
    { name: 'Ice Cream / Dessert', cat: 'popular', keywords: ['ice cream', 'dessert', 'cake', 'chocolate', 'sweet'], defaultGrams: 120, unitLabel: '1 scoop / serving', kcal100: 207, p100: 3.5, c100: 24.0, f100: 11.0, fib100: 0.7, verdict: 'Occasional sweet treat — keep portions mindful so you stay on track.' },
    { name: 'Black Coffee / Espresso', cat: 'popular', keywords: ['coffee', 'espresso', 'black coffee', 'americano'], defaultGrams: 200, unitLabel: '1 cup (no sugar)', kcal100: 2, p100: 0.2, c100: 0, f100: 0, fib100: 0, verdict: 'Near-zero calorie pre-workout energy and focus booster.' },
    { name: 'Protein Salad Bowl', cat: 'protein', keywords: ['protein salad', 'chicken salad', 'tofu salad'], defaultGrams: 320, unitLabel: '1 large bowl', kcal100: 106, p100: 10.0, c100: 6.9, f100: 3.8, fib100: 2.8, verdict: 'Filling, low-calorie fat-loss meal packed with lean protein and fiber.' }
  ];

  const CATEGORY_CHIPS = {
    all: [
      { label: 'Chicken & Rice', food: 'Grilled Chicken & Rice Bowl' },
      { label: 'Paneer & Roti', food: 'Paneer Bhurji & 2 Roti' },
      { label: 'Masala Dosa', food: 'Masala Dosa with Sambar' },
      { label: 'Boiled Eggs', food: 'Boiled Eggs (Whole)' },
      { label: 'Chicken Biryani', food: 'Chicken Biryani' },
      { label: 'Oats & Whey', food: 'Oats & Whey Protein Bowl' },
      { label: 'Ragi Mudde', food: 'Ragi Mudde & Sambar' },
      { label: 'Idli', food: 'Idli (Steamed)' },
      { label: 'Soya Chunks', food: 'Soya Chunks (Dry Weight)' },
      { label: 'Dal Chawal', food: 'Dal Chawal & Curd' },
      { label: 'Roti / Chapati', food: 'Whole Wheat Roti / Chapati' },
      { label: 'Banana', food: 'Banana' }
    ],
    indian: [
      { label: 'Masala Dosa', food: 'Masala Dosa with Sambar' },
      { label: 'Idli (Steamed)', food: 'Idli (Steamed)' },
      { label: 'Ragi Mudde', food: 'Ragi Mudde & Sambar' },
      { label: 'Chicken Biryani', food: 'Chicken Biryani' },
      { label: 'Paneer & Roti', food: 'Paneer Bhurji & 2 Roti' },
      { label: 'Dal Chawal', food: 'Dal Chawal & Curd' },
      { label: 'Roti / Chapati', food: 'Whole Wheat Roti / Chapati' },
      { label: 'White Rice', food: 'Steamed White Rice (Cooked)' },
      { label: 'Rajma Curry', food: 'Rajma Curry (Cooked)' },
      { label: 'Poha', food: 'Poha with Peanuts' },
      { label: 'Veg Thali', food: 'South Indian Veg Thali' },
      { label: 'Dal Tadka', food: 'Dal Tadka / Cooked Lentils' }
    ],
    protein: [
      { label: 'Chicken Breast', food: 'Grilled Chicken Breast' },
      { label: 'Chicken & Rice', food: 'Grilled Chicken & Rice Bowl' },
      { label: 'Boiled Eggs', food: 'Boiled Eggs (Whole)' },
      { label: 'Egg Whites', food: 'Egg Whites (Cooked)' },
      { label: 'Paneer', food: 'Paneer (Cottage Cheese)' },
      { label: 'Paneer Tikka', food: 'Paneer Tikka' },
      { label: 'Soya Chunks', food: 'Soya Chunks (Dry Weight)' },
      { label: 'Whey Scoop', food: 'Whey Protein Scoop' },
      { label: 'Oats & Whey', food: 'Oats & Whey Protein Bowl' },
      { label: 'Grilled Fish', food: 'Grilled Fish / Salmon' },
      { label: 'Curd / Yogurt', food: 'Curd / Greek Yogurt' },
      { label: 'Protein Salad', food: 'Protein Salad Bowl' }
    ],
    produce: [
      { label: 'Banana', food: 'Banana' },
      { label: 'Apple', food: 'Apple' },
      { label: 'Orange', food: 'Orange' },
      { label: 'Pomegranate', food: 'Pomegranate' },
      { label: 'Berries', food: 'Strawberries / Mixed Berries' },
      { label: 'Broccoli', food: 'Broccoli (Steamed)' },
      { label: 'Green Salad', food: 'Fresh Green Salad / Cucumber' },
      { label: 'Sweet Corn', food: 'Sweet Corn / Boiled Corn' },
      { label: 'Mushrooms', food: 'Mushrooms (Cooked)' },
      { label: 'Boiled Potato', food: 'Boiled / Roasted Potato' },
      { label: 'Almonds / Nuts', food: 'Almonds / Mixed Nuts' }
    ]
  };

  /* ========================================================================
     2. STATE & DOM REFERENCES
  ======================================================================== */
  let activeFood = { ...FOOD_DB[0] };
  let activeGrams = FOOD_DB[0].defaultGrams;
  let activeCombinedItems = null;
  const mealPlate = [];

  const foodSearchInput = document.getElementById('foodSearchInput');
  const analyzeTextFoodBtn = document.getElementById('analyzeTextFoodBtn');
  const foodAutocomplete = document.getElementById('foodAutocomplete');
  const foodCatTabs = document.getElementById('foodCatTabs');
  const quickMealChips = document.getElementById('quickMealChips');

  const foodMatchMode = document.getElementById('foodMatchMode');
  const foodResultName = document.getElementById('foodResultName');
  const foodServingNote = document.getElementById('foodServingNote');
  const foodResultCal = document.getElementById('foodResultCal');
  const foodResultProtein = document.getElementById('foodResultProtein');
  const foodResultCarbs = document.getElementById('foodResultCarbs');
  const foodResultFats = document.getElementById('foodResultFats');
  const foodResultFiber = document.getElementById('foodResultFiber');
  const foodCoachVerdict = document.getElementById('foodCoachVerdict');

  const gramControlBox = document.getElementById('gramControlBox');
  const foodGramsInput = document.getElementById('foodGramsInput');
  const foodGramsSlider = document.getElementById('foodGramsSlider');
  const portionPills = document.getElementById('portionPills');
  const parsedBreakdown = document.getElementById('parsedBreakdown');
  const parsedBreakdownList = document.getElementById('parsedBreakdownList');

  const addToPlateBtn = document.getElementById('addToPlateBtn');
  const sendFoodToCoachBtn = document.getElementById('sendFoodToCoachBtn');
  const plateCount = document.getElementById('plateCount');
  const plateList = document.getElementById('plateList');
  const plateTotals = document.getElementById('plateTotals');
  const plateTotalCal = document.getElementById('plateTotalCal');
  const plateTotalP = document.getElementById('plateTotalP');
  const plateTotalC = document.getElementById('plateTotalC');
  const plateTotalF = document.getElementById('plateTotalF');
  const clearPlateBtn = document.getElementById('clearPlateBtn');

  if (!foodSearchInput || !foodResultCal) return;

  function toast(msg) {
    if (window.NishantUI && typeof window.NishantUI.showToast === 'function') {
      window.NishantUI.showToast(msg);
    }
  }

  function calcItemMacros(item, grams) {
    const f = grams / 100;
    return {
      kcal: Math.round(item.kcal100 * f),
      p: Math.round(item.p100 * f * 10) / 10,
      c: Math.round(item.c100 * f * 10) / 10,
      f: Math.round(item.f100 * f * 10) / 10,
      fib: Math.round((item.fib100 || 0) * f * 10) / 10
    };
  }

  /* ========================================================================
     3. RENDER NUTRITION OUTPUT
  ======================================================================== */
  function renderResult(modeLabel) {
    if (foodMatchMode && modeLabel) foodMatchMode.textContent = modeLabel;

    if (activeCombinedItems && activeCombinedItems.length > 0) {
      if (gramControlBox) gramControlBox.hidden = true;
      if (parsedBreakdown && parsedBreakdownList) {
        parsedBreakdown.hidden = false;
        parsedBreakdownList.innerHTML = activeCombinedItems
          .map(
            (entry) =>
              `<li><span>${entry.displayLabel}</span><strong>${entry.macros.kcal} kcal &bull; ${Math.round(entry.macros.p)}g P</strong></li>`
          )
          .join('');
      }

      const totals = activeCombinedItems.reduce(
        (acc, e) => {
          acc.kcal += e.macros.kcal;
          acc.p += e.macros.p;
          acc.c += e.macros.c;
          acc.f += e.macros.f;
          acc.fib += e.macros.fib;
          acc.grams += e.grams;
          return acc;
        },
        { kcal: 0, p: 0, c: 0, f: 0, fib: 0, grams: 0 }
      );

      if (foodResultName) foodResultName.textContent = activeCombinedItems.map((e) => e.item.name.split('(')[0].trim()).join(' + ');
      if (foodServingNote) foodServingNote.textContent = `${Math.round(totals.grams)}g total • ${activeCombinedItems.length} items`;
      if (foodResultCal) foodResultCal.textContent = Math.round(totals.kcal).toLocaleString('en-IN');
      if (foodResultProtein) foodResultProtein.textContent = `${Math.round(totals.p)}g`;
      if (foodResultCarbs) foodResultCarbs.textContent = `${Math.round(totals.c)}g`;
      if (foodResultFats) foodResultFats.textContent = `${Math.round(totals.f)}g`;
      if (foodResultFiber) foodResultFiber.textContent = `${Math.round(totals.fib)}g`;

      if (foodCoachVerdict) {
        const span = foodCoachVerdict.querySelector('span');
        if (span) {
          span.textContent =
            totals.p >= 30
              ? `Strong ${Math.round(totals.p)}g protein meal — great balance for muscle growth and staying full.`
              : `Solid meal (${Math.round(totals.p)}g protein) — add eggs, paneer, chicken, or curd if you want 30g+ protein.`;
        }
      }
      return;
    }

    if (gramControlBox) gramControlBox.hidden = false;
    if (parsedBreakdown) parsedBreakdown.hidden = true;

    const m = calcItemMacros(activeFood, activeGrams);
    const ratio = activeGrams / activeFood.defaultGrams;
    const ratioText = Math.abs(ratio - 1) < 0.05 ? activeFood.unitLabel : `${ratio.toFixed(1)}x ${activeFood.unitLabel}`;

    if (foodResultName) foodResultName.textContent = activeFood.name;
    if (foodServingNote) foodServingNote.textContent = `${Math.round(activeGrams)}g • ${ratioText}`;
    if (foodResultCal) foodResultCal.textContent = m.kcal.toLocaleString('en-IN');
    if (foodResultProtein) foodResultProtein.textContent = `${Math.round(m.p)}g`;
    if (foodResultCarbs) foodResultCarbs.textContent = `${Math.round(m.c)}g`;
    if (foodResultFats) foodResultFats.textContent = `${Math.round(m.f)}g`;
    if (foodResultFiber) foodResultFiber.textContent = `${Math.round(m.fib)}g`;
    if (foodCoachVerdict) {
      const span = foodCoachVerdict.querySelector('span');
      if (span) span.textContent = activeFood.verdict;
    }

    if (foodGramsInput && document.activeElement !== foodGramsInput) {
      foodGramsInput.value = String(Math.round(activeGrams));
    }
    if (foodGramsSlider) {
      foodGramsSlider.max = String(Math.max(600, Math.round(activeFood.defaultGrams * 2.5)));
      foodGramsSlider.value = String(Math.min(Math.round(activeGrams), parseInt(foodGramsSlider.max, 10)));
    }
  }

  function selectFood(item, grams, modeLabel) {
    activeCombinedItems = null;
    activeFood = { ...item };
    activeGrams = Math.max(10, Math.round(grams || item.defaultGrams));
    portionPills?.querySelectorAll('.portion-btn').forEach((b) => {
      b.classList.toggle('is-active', Math.abs(parseFloat(b.dataset.mult) - activeGrams / item.defaultGrams) < 0.08);
    });
    renderResult(modeLabel);
  }

  function selectFoodByName(name, modeLabel = 'VERIFIED NUTRITION') {
    const found = FOOD_DB.find((f) => f.name.toLowerCase() === name.toLowerCase());
    if (found) selectFood(found, found.defaultGrams, modeLabel);
  }

  /* Gram Slider, Gram Input & Serving Multipliers */
  if (foodGramsSlider) {
    foodGramsSlider.addEventListener('input', () => {
      activeCombinedItems = null;
      activeGrams = Math.max(10, parseInt(foodGramsSlider.value, 10) || activeFood.defaultGrams);
      if (foodGramsInput) foodGramsInput.value = String(activeGrams);
      portionPills?.querySelectorAll('.portion-btn').forEach((b) => b.classList.remove('is-active'));
      renderResult();
    });
  }

  if (foodGramsInput) {
    foodGramsInput.addEventListener('input', () => {
      const val = parseFloat(foodGramsInput.value);
      if (!val || val < 5) return;
      activeCombinedItems = null;
      activeGrams = Math.min(Math.max(val, 5), 2500);
      portionPills?.querySelectorAll('.portion-btn').forEach((b) => b.classList.remove('is-active'));
      renderResult();
    });
  }

  if (portionPills) {
    portionPills.querySelectorAll('.portion-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mult = parseFloat(btn.dataset.mult || '1');
        activeCombinedItems = null;
        activeGrams = Math.max(10, Math.round(activeFood.defaultGrams * mult));
        portionPills.querySelectorAll('.portion-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
        renderResult();
      });
    });
  }

  /* ========================================================================
     4. GRAM-AWARE MULTI-ITEM TEXT PARSER & LIVE AUTOCOMPLETE
  ======================================================================== */
  function findBestFoodMatch(query) {
    const q = query.toLowerCase().trim();
    if (!q) return null;
    let best = null;
    let bestScore = 0;

    for (let i = 0; i < FOOD_DB.length; i++) {
      const item = FOOD_DB[i];
      const nameL = item.name.toLowerCase();
      let score = 0;

      if (nameL === q) score += 20;
      else if (nameL.includes(q)) score += 10;
      else if (q.includes(nameL)) score += 9;

      for (let j = 0; j < item.keywords.length; j++) {
        const kw = item.keywords[j];
        if (q === kw) score += 16;
        else if (q.includes(kw)) score += kw.length >= 6 ? 7 : 4;
      }

      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    }
    return bestScore >= 4 ? best : null;
  }

  function parseAndCalculateMealText(rawInput) {
    const cleaned = rawInput.trim();
    if (!cleaned) return;

    const segments = cleaned.split(/,|\+|\band\b/i).map((s) => s.trim()).filter(Boolean);
    const parsedEntries = [];

    segments.forEach((seg) => {
      const gramMatch = seg.match(/(\d+(?:\.\d+)?)\s*(g|gm|gms|grams?|ml|kg)\b/i);
      let explicitGrams = null;
      let cleanText = seg;

      if (gramMatch) {
        const num = parseFloat(gramMatch[1]);
        const unit = gramMatch[2].toLowerCase();
        explicitGrams = unit === 'kg' ? num * 1000 : num;
        cleanText = seg.replace(gramMatch[0], '').trim();
      }

      let countQty = 1;
      if (explicitGrams === null) {
        const qtyMatch = cleanText.match(/^(\d+(?:\.\d+)?)\s*(x|pcs?|pieces?|slices?|scoops?|bowls?|cups?|plates?|tbsp|medium|large)?\b/i);
        if (qtyMatch) {
          countQty = Math.min(Math.max(parseFloat(qtyMatch[1]), 0.25), 20);
          cleanText = cleanText.replace(qtyMatch[0], '').trim();
        }
      }

      const matched = findBestFoodMatch(cleanText || seg);
      if (matched) {
        const grams =
          explicitGrams !== null
            ? Math.min(Math.max(explicitGrams, 5), 2500)
            : Math.round(matched.defaultGrams * countQty);

        const displayLabel =
          explicitGrams !== null
            ? `${Math.round(grams)}g ${matched.name}`
            : countQty !== 1
            ? `${countQty}x ${matched.name} (${Math.round(grams)}g)`
            : `${matched.name} (${Math.round(grams)}g)`;

        parsedEntries.push({
          item: matched,
          grams,
          displayLabel,
          macros: calcItemMacros(matched, grams)
        });
      }
    });

    if (parsedEntries.length === 1) {
      const only = parsedEntries[0];
      selectFood(only.item, only.grams, 'EXACT GRAM CALCULATION');
      toast(`Calculated ${only.displayLabel}: ${only.macros.kcal} kcal`);
    } else if (parsedEntries.length > 1) {
      activeCombinedItems = parsedEntries;
      renderResult('MULTI-ITEM MEAL CALCULATION');
      const totalKcal = parsedEntries.reduce((a, b) => a + b.macros.kcal, 0);
      toast(`Combined ${parsedEntries.length} items: ${totalKcal} kcal`);
    } else {
      toast('Dish not found — try "200g chicken, 150g rice" or pick from Popular Foods below');
    }
  }

  /* Quick Example Combos */
  document.querySelectorAll('.example-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      const combo = pill.dataset.combo || '';
      if (foodSearchInput) foodSearchInput.value = combo;
      if (foodAutocomplete) foodAutocomplete.hidden = true;
      parseAndCalculateMealText(combo);
    });
  });

  /* Category Filter + Quick Meal Chips */
  function bindQuickChipClicks() {
    if (!quickMealChips) return;
    quickMealChips.querySelectorAll('.quick-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        if (foodSearchInput) foodSearchInput.value = chip.dataset.food || '';
        if (foodAutocomplete) foodAutocomplete.hidden = true;
        selectFoodByName(chip.dataset.food, 'QUICK MEAL CHECK');
      });
    });
  }

  bindQuickChipClicks();

  if (foodCatTabs && quickMealChips) {
    foodCatTabs.querySelectorAll('.cat-pill').forEach((tab) => {
      tab.addEventListener('click', () => {
        const cat = tab.dataset.cat || 'all';
        foodCatTabs.querySelectorAll('.cat-pill').forEach((t) => t.classList.toggle('is-active', t === tab));
        const list = CATEGORY_CHIPS[cat] || CATEGORY_CHIPS.all;
        quickMealChips.innerHTML = list
          .map(
            (c) =>
              `<button type="button" class="quick-chip" data-food="${c.food.replace(/"/g, '&quot;')}">${c.label}</button>`
          )
          .join('');
        bindQuickChipClicks();
      });
    });
  }

  /* Search Input & Live Autocomplete */
  if (foodSearchInput && foodAutocomplete) {
    foodSearchInput.addEventListener('input', () => {
      const q = foodSearchInput.value.trim().toLowerCase();
      if (q.length < 2 || q.includes(',') || q.includes('+')) {
        foodAutocomplete.hidden = true;
        return;
      }
      const stripped = q.replace(/^\d+(?:\.\d+)?\s*(g|gm|gms|grams?|ml|kg)?\s*/i, '').trim();
      if (stripped.length < 2) {
        foodAutocomplete.hidden = true;
        return;
      }
      const matches = FOOD_DB.filter(
        (f) => f.name.toLowerCase().includes(stripped) || f.keywords.some((k) => k.includes(stripped))
      ).slice(0, 6);

      if (!matches.length) {
        foodAutocomplete.hidden = true;
        return;
      }
      foodAutocomplete.innerHTML = matches
        .map((m) => {
          const std = calcItemMacros(m, m.defaultGrams);
          return `<button type="button" class="autocomplete-item" data-food="${m.name.replace(/"/g, '&quot;')}">
            <strong>${m.name} <small class="ac-grams">(${m.defaultGrams}g)</small></strong>
            <span>${std.kcal} kcal &bull; ${Math.round(std.p)}g P</span>
          </button>`;
        })
        .join('');
      foodAutocomplete.hidden = false;

      foodAutocomplete.querySelectorAll('.autocomplete-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          foodSearchInput.value = btn.dataset.food;
          foodAutocomplete.hidden = true;
          selectFoodByName(btn.dataset.food, 'EXACT DATABASE MATCH');
        });
      });
    });

    foodSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        foodAutocomplete.hidden = true;
        parseAndCalculateMealText(foodSearchInput.value);
      }
    });

    document.addEventListener('click', (e) => {
      if (!foodSearchInput.contains(e.target) && !foodAutocomplete.contains(e.target)) {
        foodAutocomplete.hidden = true;
      }
    });
  }

  if (analyzeTextFoodBtn && foodSearchInput) {
    analyzeTextFoodBtn.addEventListener('click', () => {
      if (foodAutocomplete) foodAutocomplete.hidden = true;
      parseAndCalculateMealText(foodSearchInput.value);
    });
  }

  /* ========================================================================
     5. MEAL PLATE BUILDER & TRANSFER TO COACH FORM
  ======================================================================== */
  function renderMealPlate() {
    if (!plateList || !plateCount || !plateTotals) return;
    plateCount.textContent = String(mealPlate.length);
    if (!mealPlate.length) {
      plateList.innerHTML = '<li class="plate-empty">Add dishes above to add up your total meal calories.</li>';
      plateTotals.hidden = true;
      return;
    }
    plateList.innerHTML = mealPlate
      .map(
        (it, i) =>
          `<li class="plate-item">
            <span>${it.label}</span>
            <span class="mono">${it.kcal} kcal <button type="button" class="plate-item-rm" data-rm="${i}" aria-label="Remove">&times;</button></span>
          </li>`
      )
      .join('');
    const s = mealPlate.reduce(
      (a, b) => ({ kcal: a.kcal + b.kcal, p: a.p + b.p, c: a.c + b.c, f: a.f + b.f }),
      { kcal: 0, p: 0, c: 0, f: 0 }
    );
    if (plateTotalCal) plateTotalCal.textContent = `${Math.round(s.kcal).toLocaleString('en-IN')} kcal`;
    if (plateTotalP) plateTotalP.textContent = `${Math.round(s.p)}g`;
    if (plateTotalC) plateTotalC.textContent = `${Math.round(s.c)}g`;
    if (plateTotalF) plateTotalF.textContent = `${Math.round(s.f)}g`;
    plateTotals.hidden = false;

    plateList.querySelectorAll('[data-rm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mealPlate.splice(parseInt(btn.dataset.rm, 10), 1);
        renderMealPlate();
      });
    });
  }

  if (addToPlateBtn) {
    addToPlateBtn.addEventListener('click', () => {
      if (activeCombinedItems && activeCombinedItems.length) {
        activeCombinedItems.forEach((entry) => {
          mealPlate.push({
            label: entry.displayLabel,
            kcal: entry.macros.kcal,
            p: entry.macros.p,
            c: entry.macros.c,
            f: entry.macros.f
          });
        });
        renderMealPlate();
        toast(`Added ${activeCombinedItems.length} items to Meal Plate`);
      } else {
        const m = calcItemMacros(activeFood, activeGrams);
        const label = `${activeFood.name} (${Math.round(activeGrams)}g)`;
        mealPlate.push({ label, kcal: m.kcal, p: m.p, c: m.c, f: m.f });
        renderMealPlate();
        toast(`Added ${label} to Meal Plate`);
      }
    });
  }

  if (clearPlateBtn) {
    clearPlateBtn.addEventListener('click', () => {
      mealPlate.length = 0;
      renderMealPlate();
    });
  }

  if (sendFoodToCoachBtn) {
    sendFoodToCoachBtn.addEventListener('click', () => {
      const msgBox = document.getElementById('clientMessage');
      let summary = '';
      if (mealPlate.length) {
        const tot = mealPlate.reduce((a, b) => a + b.kcal, 0);
        summary = `${mealPlate.map((i) => `${i.label} (${i.kcal} kcal)`).join(', ')} — Total: ${tot} kcal`;
      } else if (activeCombinedItems && activeCombinedItems.length) {
        summary = activeCombinedItems.map((e) => `${e.displayLabel} (${e.macros.kcal} kcal)`).join(', ');
      } else {
        const m = calcItemMacros(activeFood, activeGrams);
        summary = `${activeFood.name} (${Math.round(activeGrams)}g — ${m.kcal} kcal, ${Math.round(m.p)}g P)`;
      }
      if (msgBox) {
        msgBox.value = `Sample meal I eat: ${summary}.\nI'd love a custom workout and diet plan built around my daily foods!`;
      }
      if (window.NishantUI?.setAttachedMetric) {
        window.NishantUI.setAttachedMetric('MEAL CALORIES ATTACHED TO INQUIRY');
      }
      toast('Meal calories added to your inquiry');
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  renderResult('VERIFIED NUTRITION');
})();
