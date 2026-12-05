import type { MealCategory, MealDetail, MealSummary } from '../types';

export const SRI_LANKAN_CATEGORIES: MealCategory[] = [
  { id: 'sl-cat-rice', name: 'Rice & Curry', thumbnail: 'local:rice_curry.jpg' },
  { id: 'sl-cat-kottu', name: 'Kottu & Roti', thumbnail: 'local:kottu.jpg' },
  { id: 'sl-cat-hoppers', name: 'Hoppers & Breakfast', thumbnail: 'local:hoppers.jpg' },
  { id: 'sl-cat-desserts', name: 'Desserts & Sweets', thumbnail: 'local:watalappan.jpg' },
];

export const SRI_LANKAN_MEALS: MealDetail[] = [
  {
    id: 'sl-rice-curry',
    name: 'Sri Lankan Rice & Curry Platter',
    thumbnail: 'local:rice_curry.jpg',
    category: 'Rice & Curry',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Red Samba or Basmati Rice', measure: '2 cups' },
      { name: 'Red Lentils (Parippu)', measure: '1 cup' },
      { name: 'Grated Fresh Coconut', measure: '1 cup' },
      { name: 'Curry Leaves & Pandan (Rampe)', measure: '2 sprigs' },
      { name: 'Roasted Sri Lankan Curry Powder', measure: '2 tbsp' },
      { name: 'Turmeric & Chilli Powder', measure: '1 tsp each' },
    ],
    instructions:
      'Wash and cook the rice until fluffy. Simmer parippu with turmeric, curry leaves, garlic, and thick coconut milk until creamy. Toss freshly grated coconut with chilli, red onion, lime juice, and Maldive fish for pol sambol. Serve warm rice alongside dhal curry, chicken or fish curry, pol sambol, and papadam.',
  },
  {
    id: 'sl-chicken-curry',
    name: 'Sri Lankan Chicken Curry (Kukul Mas)',
    thumbnail: 'local:chicken_curry.jpg',
    category: 'Rice & Curry',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Chicken (bone-in, cut pieces)', measure: '750 g' },
      { name: 'Roasted Sri Lankan Curry Powder', measure: '2.5 tbsp' },
      { name: 'Thick Coconut Milk', measure: '1 cup' },
      { name: 'Red Onions & Garlic', measure: '2 onions, 4 cloves' },
      { name: 'Curry Leaves, Cinnamon & Cardamom', measure: '1 sprig + 2 pods' },
      { name: 'Goraka or Tamarind Paste', measure: '1 tsp' },
    ],
    instructions:
      'Marinate chicken pieces with roasted curry powder, chilli powder, turmeric, salt, and ginger-garlic paste for 30 minutes. Temper curry leaves, cinnamon, cardamom, and sliced onions in coconut oil until fragrant. Add the chicken and sear for 5 minutes, then pour in thin coconut milk and simmer until tender. Finish with thick coconut milk and goraka for a rich dark gravy.',
  },
  {
    id: 'sl-dhal-curry',
    name: 'Parippu (Sri Lankan Dhal Curry)',
    thumbnail: 'local:dhal_curry.jpg',
    category: 'Rice & Curry',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Red Lentils (Mysore Dhal)', measure: '1 cup' },
      { name: 'Thick Coconut Milk', measure: '1 cup' },
      { name: 'Sliced Red Onion & Garlic', measure: '1 onion, 3 cloves' },
      { name: 'Turmeric Powder', measure: '1/2 tsp' },
      { name: 'Mustard Seeds & Dried Red Chillies', measure: '1 tsp + 2 whole' },
      { name: 'Curry Leaves & Pandan Leaf', measure: '1 sprig' },
    ],
    instructions:
      'Rinse lentils well and simmer in water with turmeric, sliced onion, garlic, green chillies, and pandan leaf until soft. Stir in thick coconut milk and let it gently bubble for 3 minutes. In a small pan, temper mustard seeds, curry leaves, and broken dried chillies in coconut oil, then pour the sizzling tempering over the dhal.',
  },
  {
    id: 'sl-fish-curry',
    name: 'Fish Ambul Thiyal (Sour Fish Curry)',
    thumbnail: 'local:fish_curry.jpg',
    category: 'Rice & Curry',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Firm Tuna or Skipjack (Balaya)', measure: '600 g cubes' },
      { name: 'Goraka (Garcinia Cambogia)', measure: '5-6 pieces' },
      { name: 'Black Pepper (Freshly Cracked)', measure: '2 tbsp' },
      { name: 'Curry Leaves & Pandan Leaf', measure: '2 sprigs' },
      { name: 'Garlic & Ginger Paste', measure: '1.5 tbsp' },
      { name: 'Turmeric & Salt', measure: '1 tsp + to taste' },
    ],
    instructions:
      'Soak goraka in warm water and grind into a smooth dark paste with black pepper, turmeric, garlic, ginger, and salt. Coat the fish cubes gently in the spice paste and arrange them in a clay pot lined with curry leaves and pandan. Add a splash of water, cover, and simmer on low heat until the liquid reduces to a glossy dark coating.',
  },
  {
    id: 'sl-prawn-curry',
    name: 'Sri Lankan Prawn Curry (Isso Curry)',
    thumbnail: 'local:prawn_curry.jpg',
    category: 'Rice & Curry',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Large Prawns (cleaned)', measure: '500 g' },
      { name: 'Thick Coconut Milk', measure: '1 cup' },
      { name: 'Drumstick Leaves (Murunga) or Curry Leaves', measure: '1 handful' },
      { name: 'Roasted Curry Powder & Chilli Powder', measure: '1.5 tbsp + 1 tsp' },
      { name: 'Tomatoes & Red Onion', measure: '1 each, chopped' },
      { name: 'Lime Juice', measure: '1 tbsp' },
    ],
    instructions:
      'Saute onions, garlic, ginger, curry leaves, and tomatoes in coconut oil. Stir in roasted curry powder, chilli powder, and turmeric until aromatic. Pour in coconut milk and simmer for 4 minutes, then add the prawns and cook for just 4-5 minutes until pink and tender. Finish with fresh lime juice.',
  },
  {
    id: 'sl-pol-sambol',
    name: 'Pol Sambol (Spicy Coconut Sambol)',
    thumbnail: 'local:pol_sambol.jpg',
    category: 'Rice & Curry',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Freshly Grated Coconut', measure: '2 cups' },
      { name: 'Red Chilli Flakes or Dried Chillies', measure: '1.5 tbsp' },
      { name: 'Shallots (Red Onions)', measure: '6-8 small' },
      { name: 'Maldive Fish Flakes (Umbalakada)', measure: '1 tbsp' },
      { name: 'Fresh Lime Juice', measure: '2 tbsp' },
      { name: 'Salt', measure: 'to taste' },
    ],
    instructions:
      'Crush shallots, chillies, salt, and Maldive fish together in a mortar and pestle (or pulse briefly) into a coarse paste. Mix in the freshly grated coconut until evenly tinted vibrant orange-red. Squeeze fresh lime juice over the sambol, toss well, and serve with rice, kiribath, or pol roti.',
  },
  {
    id: 'sl-lamprais',
    name: 'Sri Lankan Lamprais',
    thumbnail: 'local:lamprais.jpg',
    category: 'Rice & Curry',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Samba Rice (cooked in meat stock)', measure: '2 cups' },
      { name: 'Mixed Meat Curry (Chicken & Beef/Mutton)', measure: '2 cups' },
      { name: 'Brinjal Moju (Eggplant Pickle)', measure: '1/2 cup' },
      { name: 'Seeni Sambol & Ash Plantain Fry', measure: '1/2 cup each' },
      { name: 'Fried Cutlets & Boiled Eggs', measure: '2 each' },
      { name: 'Banana Leaves (lightly wilted)', measure: '2 large sheets' },
    ],
    instructions:
      'Cook samba rice in spiced meat stock infused with cardamom, cloves, and ghee. Wilt banana leaves over an open flame so they fold without tearing. Place a generous portion of stock rice in the centre, arrange meat curry, brinjal moju, ash plantain, seeni sambol, cutlet, and boiled egg around it, wrap tightly into a parcel, and bake at 180C for 20 minutes.',
  },
  {
    id: 'sl-kottu',
    name: 'Chicken Kottu Roti',
    thumbnail: 'local:kottu.jpg',
    category: 'Kottu & Roti',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Godamba Roti (shredded strips)', measure: '4 flatbreads' },
      { name: 'Sri Lankan Chicken Curry + Gravy', measure: '1.5 cups' },
      { name: 'Eggs', measure: '2 large' },
      { name: 'Leeks & Carrots (finely sliced)', measure: '1 cup each' },
      { name: 'Onion, Garlic, Ginger & Curry Leaves', measure: '1/2 cup total' },
      { name: 'Soy Sauce & Crushed Black Pepper', measure: '1 tbsp + 1 tsp' },
    ],
    instructions:
      'Heat oil on a large flat griddle or wide wok. Saute onions, ginger, garlic, curry leaves, carrots, and leeks on high heat. Push veggies aside, scramble the eggs into the pan, then toss in shredded godamba roti and diced chicken curry with gravy. Chop and mix briskly with two spatulas until smoky and hot, finishing with soy sauce and cracked pepper.',
  },
  {
    id: 'sl-cheese-kottu',
    name: 'Cheese & Egg Kottu',
    thumbnail: 'local:kottu.jpg',
    category: 'Kottu & Roti',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Godamba Roti (chopped)', measure: '4 flatbreads' },
      { name: 'Processed / Cheddar Cheese (grated)', measure: '1 cup' },
      { name: 'Warm Curry Gravy & Cream/Milk', measure: '3/4 cup + 1/4 cup' },
      { name: 'Eggs', measure: '3 large' },
      { name: 'Leeks, Carrots & Green Chillies', measure: '1.5 cups mixed' },
      { name: 'Butter & Curry Leaves', measure: '1 tbsp + 1 sprig' },
    ],
    instructions:
      'Stir-fry leeks, carrots, green chillies, and curry leaves in butter on high heat. Scramble eggs directly on the griddle, add chopped godamba roti, and pour in warm spicy curry gravy. Fold in the grated cheese and a splash of milk, tossing vigorously until creamy, rich, and melted throughout.',
  },
  {
    id: 'sl-pol-roti',
    name: 'Pol Roti with Lunumiris',
    thumbnail: 'local:roti.jpg',
    category: 'Kottu & Roti',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'All-Purpose Wheat Flour', measure: '2 cups' },
      { name: 'Freshly Grated Coconut', measure: '1.5 cups' },
      { name: 'Finely Chopped Red Onion & Green Chilli', measure: '1/4 cup + 2 chillies' },
      { name: 'Curry Leaves (chopped)', measure: '1 tbsp' },
      { name: 'Salt & Warm Water', measure: '1 tsp + 1/2 cup' },
      { name: 'Lunumiris (Chilli-Onion Sambol)', measure: '1/2 cup to serve' },
    ],
    instructions:
      'Combine flour, grated coconut, chopped onion, green chillies, curry leaves, and salt in a bowl. Gradually add water to knead into a soft, non-sticky dough. Divide into balls, flatten into thick discs on an oiled surface, and dry-toast each roti on a hot tawa until golden brown spots appear on both sides. Serve hot with spicy lunumiris.',
  },
  {
    id: 'sl-kiribath',
    name: 'Kiribath (Milk Rice) & Lunumiris',
    thumbnail: 'local:kiribath.jpg',
    category: 'Hoppers & Breakfast',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'White Kekulu or Short-Grain Rice', measure: '2 cups' },
      { name: 'Thick Coconut Milk', measure: '2 cups' },
      { name: 'Water', measure: '2.5 cups' },
      { name: 'Salt', measure: '1.5 tsp' },
      { name: 'Lunumiris (Red Chilli, Onion, Lime)', measure: '1/2 cup' },
    ],
    instructions:
      'Simmer rinsed rice in water until nearly cooked and water is absorbed. Mix salt into the thick coconut milk and pour it over the rice, stirring gently. Cover and cook on very low heat for 8-10 minutes until creamy and rich. Press onto a greased plate, smooth the top, let it set for 10 minutes, and slice into diamond pieces to serve with fiery lunumiris.',
  },
  {
    id: 'sl-hoppers',
    name: 'Crispy Egg Hoppers (Biththara Appa)',
    thumbnail: 'local:hoppers.jpg',
    category: 'Hoppers & Breakfast',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Roasted Rice Flour', measure: '2 cups' },
      { name: 'Thick Coconut Milk', measure: '1.5 cups' },
      { name: 'Active Dry Yeast & Sugar', measure: '1 tsp + 1 tbsp' },
      { name: 'Warm Water', measure: '1 cup' },
      { name: 'Eggs', measure: '4-6 whole' },
      { name: 'Salt & Pepper', measure: 'to taste' },
    ],
    instructions:
      'Bloom yeast with sugar and warm water, then whisk with rice flour, coconut milk, and salt into a smooth batter. Ferment overnight or for 4-6 hours until bubbly. Swirl one ladle of batter around a seasoned hopper pan (appachatti), crack an egg gently into the centre, sprinkle pepper and salt, cover, and cook until the edges turn lacy golden-brown and crisp.',
  },
  {
    id: 'sl-string-hoppers',
    name: 'String Hoppers (Idiyappam) & Kiri Hodi',
    thumbnail: 'local:string_hoppers.jpg',
    category: 'Hoppers & Breakfast',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Red or White String Hopper Flour', measure: '2 cups' },
      { name: 'Boiling Water', measure: '1.5 cups' },
      { name: 'Salt', measure: '1 tsp' },
      { name: 'Coconut Milk (for Kiri Hodi)', measure: '1.5 cups' },
      { name: 'Turmeric, Fenugreek & Curry Leaves', measure: '1/2 tsp each' },
      { name: 'Pol Sambol', measure: 'to serve' },
    ],
    instructions:
      'Mix flour and salt, then gradually stir in boiling water to form a smooth, pliable dough. Press the dough through a string hopper mould (indiappa wangediya) onto woven mats in neat nests and steam for 5 minutes. Serve warm with mild yellow coconut gravy (kiri hodi) and pol sambol.',
  },
  {
    id: 'sl-watalappan',
    name: 'Watalappan (Spiced Coconut Custard)',
    thumbnail: 'local:watalappan.jpg',
    category: 'Desserts & Sweets',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Kithul Jaggery (finely grated)', measure: '250 g' },
      { name: 'Thick Coconut Milk', measure: '1.5 cups' },
      { name: 'Eggs', measure: '6 large' },
      { name: 'Cardamom & Nutmeg (ground)', measure: '1 tsp + 1/4 tsp' },
      { name: 'Roasted Cashew Nuts', measure: '2 tbsp' },
      { name: 'Vanilla Extract & Pinch of Salt', measure: '1 tsp' },
    ],
    instructions:
      'Melt grated kithul jaggery with a splash of water or coconut milk and cool slightly. Beat eggs lightly without creating excess foam, then whisk in the melted jaggery, thick coconut milk, cardamom, nutmeg, vanilla, and salt. Strain into a heatproof dish, top with cashews, cover with foil, and steam gently for 35-40 minutes until set.',
  },
  {
    id: 'sl-kalu-dodol',
    name: 'Kalu Dodol (Sri Lankan Coconut Fudge)',
    thumbnail: 'local:kalu_dodol.jpg',
    category: 'Desserts & Sweets',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Kithul Jaggery (chopped)', measure: '400 g' },
      { name: 'Thick Coconut Milk', measure: '3 cups' },
      { name: 'Red Rice Flour', measure: '1 cup' },
      { name: 'Roasted Cashew Nuts (broken)', measure: '1/2 cup' },
      { name: 'Cardamom Powder & Salt', measure: '1 tsp + 1/4 tsp' },
    ],
    instructions:
      'Dissolve kithul jaggery in thin coconut milk and strain. Whisk rice flour with thick coconut milk until lump-free, then combine in a heavy-bottomed pan over medium-low heat. Stir continuously as it thickens and coconut oil begins to separate. Fold in roasted cashews and cardamom, press into a greased tray, cool completely, and slice into diamonds.',
  },
  {
    id: 'sl-kevum',
    name: 'Konda Kevum (Sri Lankan Oil Cakes)',
    thumbnail: 'local:kevum.jpg',
    category: 'Desserts & Sweets',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Raw White Rice Flour', measure: '2 cups' },
      { name: 'Kithul Treacle (Pani)', measure: '1 cup' },
      { name: 'All-Purpose Wheat Flour', measure: '2 tbsp' },
      { name: 'Fennel & Cardamom Powder', measure: '1/2 tsp each' },
      { name: 'Coconut Oil (for deep frying)', measure: 'for frying' },
    ],
    instructions:
      'Warm the kithul treacle slightly and mix into the rice flour, wheat flour, spices, and a pinch of salt to form a thick pouring batter; rest for 3-4 hours. Pour one ladleful into hot coconut oil, use a wooden skewer to lift the center gently into a traditional "konda" peak while basting hot oil over it until rich golden brown.',
  },
  {
    id: 'sl-aluwa',
    name: 'Pol & Cashew Aluwa',
    thumbnail: 'local:aluwa.jpg',
    category: 'Desserts & Sweets',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Roasted Rice Flour', measure: '2 cups' },
      { name: 'Sugar or Kithul Jaggery', measure: '1.5 cups' },
      { name: 'Water', measure: '1/2 cup' },
      { name: 'Roasted Cashew Nuts (chopped)', measure: '1/2 cup' },
      { name: 'Cardamom & Pinch of Salt', measure: '1/2 tsp' },
    ],
    instructions:
      'Dry-roast rice flour lightly until aromatic. Boil sugar or jaggery with water to a soft-ball syrup stage. Remove from heat, stir in cardamom, cashews, and most of the roasted rice flour quickly until a stiff dough forms. Flatten onto a board dusted with remaining flour and cut into diamond pieces while warm.',
  },
  {
    id: 'sl-kiri-toffee',
    name: 'Kiri Toffee (Sri Lankan Milk Toffee)',
    thumbnail: 'local:kiri_toffee.jpg',
    category: 'Desserts & Sweets',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Sweetened Condensed Milk', measure: '1 tin (397 g)' },
      { name: 'White Sugar', measure: '1 cup' },
      { name: 'Butter', measure: '2 tbsp' },
      { name: 'Chopped Cashew Nuts', measure: '1/2 cup' },
      { name: 'Vanilla & Cardamom Powder', measure: '1 tsp + 1/4 tsp' },
    ],
    instructions:
      'Heat condensed milk, sugar, and butter in a heavy non-stick pan over low heat, stirring continuously until the mixture thickens, turns creamy caramel, and pulls cleanly away from the pan sides. Stir in vanilla, cardamom, and chopped cashews, press into a buttered tray, score into squares while warm, and let set.',
  },
  {
    id: 'sl-bibikkan',
    name: 'Bibikkan (Sri Lankan Coconut Cake)',
    thumbnail: 'local:bibikkan.jpg',
    category: 'Desserts & Sweets',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Freshly Grated Coconut', measure: '2 cups' },
      { name: 'Semolina (Rulang)', measure: '1 cup' },
      { name: 'Kithul Treacle & Jaggery', measure: '1/2 cup + 150 g' },
      { name: 'Mixed Chopped Cashews & Dates', measure: '1/2 cup' },
      { name: 'Cinnamon, Nutmeg & Cardamom', measure: '1/2 tsp each' },
    ],
    instructions:
      'Warm treacle and jaggery until melted, then toss in grated coconut and simmer briefly into a fragrant pani-pol mix. Cool, then fold in lightly toasted semolina, spices, dates, and cashews (plus 1 beaten egg or baking powder if desired). Bake in a lined tin at 175C for 35-40 minutes until deeply caramelized.',
  },
  {
    id: 'sl-kokis',
    name: 'Crispy Sri Lankan Kokis',
    thumbnail: 'local:kokis.jpg',
    category: 'Desserts & Sweets',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Rice Flour', measure: '2 cups' },
      { name: 'Thick Coconut Milk', measure: '1.5 cups' },
      { name: 'Egg', measure: '1 whole' },
      { name: 'Turmeric Powder', measure: '1/2 tsp' },
      { name: 'Salt', measure: '3/4 tsp' },
      { name: 'Coconut Oil (for deep frying)', measure: 'for frying' },
    ],
    instructions:
      'Whisk rice flour, egg, turmeric, salt, and thick coconut milk into a smooth, coating batter (thicker than crepe batter). Heat the brass kokis mould in hot oil, dip it three-quarters into the batter, and return it to the hot oil. Shake gently until the golden flower-shaped kokis releases and crisps up; drain on paper towels.',
  },
];

const SRI_LANKAN_CATEGORY_NAMES = new Set(SRI_LANKAN_CATEGORIES.map((c) => c.name));

export function isSriLankanCategory(category: string): boolean {
  return SRI_LANKAN_CATEGORY_NAMES.has(category);
}

export function getSriLankanMealsByCategory(category: string): MealSummary[] {
  return SRI_LANKAN_MEALS.filter((meal) => meal.category === category).map((meal) => ({
    id: meal.id,
    name: meal.name,
    thumbnail: meal.thumbnail,
    category: meal.category,
  }));
}

export function getSriLankanMealById(id: string): MealDetail | null {
  return SRI_LANKAN_MEALS.find((meal) => meal.id === id) ?? null;
}
