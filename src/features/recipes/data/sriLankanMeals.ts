import type { MealCategory, MealDetail, MealSummary } from '../types';

export const SRI_LANKAN_CATEGORIES: MealCategory[] = [
  { id: 'sl-cat-rice', name: 'Rice & Curry', thumbnail: 'local:rice_curry.jpg' },
  { id: 'sl-cat-kottu', name: 'Kottu & Roti', thumbnail: 'local:kottu.jpg' },
  { id: 'sl-cat-hoppers', name: 'Hoppers & Breakfast', thumbnail: 'local:hoppers.jpg' },
  { id: 'sl-cat-desserts', name: 'Desserts & Sweets', thumbnail: 'local:watalappan.jpg' },
  {
    id: 'cn-cat-chinese',
    name: 'Chinese',
    thumbnail: 'https://www.themealdb.com/images/media/meals/wuyd2h1765655837.jpg',
  },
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
    id: 'sl-polos-curry',
    name: 'Polos Curry (Young Jackfruit Curry)',
    thumbnail: 'local:rice_curry.jpg',
    category: 'Rice & Curry',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Tender Young Jackfruit (Polos, cubed)', measure: '600 g' },
      { name: 'Dark Roasted Sri Lankan Curry Powder', measure: '3 tbsp' },
      { name: 'Thick & Thin Coconut Milk', measure: '1 cup each' },
      { name: 'Goraka Pieces', measure: '3-4 pieces' },
      { name: 'Curry Leaves, Pandan & Cinnamon', measure: '2 sprigs + 1 stick' },
      { name: 'Garlic, Ginger & Shallots', measure: '1/4 cup' },
    ],
    instructions:
      'Rub polos chunks with roasted curry powder, turmeric, chilli powder, and salt. Layer curry leaves, pandan, cinnamon, goraka, garlic, and ginger in a clay pot and arrange the polos on top. Pour thin coconut milk and slow-simmer covered for 45 minutes until deeply tender, then add thick coconut milk and reduce into a rich dark gravy.',
  },
  {
    id: 'sl-wambatu-moju',
    name: 'Wambatu Moju (Brinjal Pickle)',
    thumbnail: 'https://www.themealdb.com/images/media/meals/c7lzrl1683208757.jpg',
    category: 'Rice & Curry',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Purple Eggplants (sliced strips)', measure: '500 g' },
      { name: 'Shallots & Green Chillies (whole)', measure: '100 g + 4' },
      { name: 'Coconut Vinegar', measure: '1/2 cup' },
      { name: 'Sugar & Mustard Paste', measure: '2 tbsp + 1 tbsp' },
      { name: 'Turmeric & Chilli Powder', measure: '1 tsp each' },
      { name: 'Oil for Deep Frying', measure: 'as needed' },
    ],
    instructions:
      'Toss eggplant strips in turmeric and salt, then deep-fry in batches until crisp golden brown and drain well. Lightly fry shallots, garlic, and green chillies. Simmer coconut vinegar with sugar, chilli powder, and mustard paste for 3 minutes, then fold in the fried brinjal and aromatics until glossy sweet-and-tangy.',
  },
  {
    id: 'sl-crab-curry',
    name: 'Sri Lankan Crab Curry (Kakuluwo)',
    thumbnail: 'https://www.themealdb.com/images/media/meals/rprcc51782774240.jpg',
    category: 'Rice & Curry',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Fresh Lagoon Crabs (cleaned & halved)', measure: '1 kg' },
      { name: 'Drumstick Leaves (Murunga) & Curry Leaves', measure: '1 handful' },
      { name: 'Roasted Curry Powder & Black Pepper', measure: '2 tbsp + 1 tbsp' },
      { name: 'Thick Coconut Milk', measure: '1.5 cups' },
      { name: 'Garlic, Ginger, Tomatoes & Red Onion', measure: '1/2 cup total' },
      { name: 'Tamarind Juice & Lime', measure: '2 tbsp + 1 tbsp' },
    ],
    instructions:
      'Temper onions, garlic, ginger, curry leaves, and tomatoes in coconut oil. Add roasted curry powder, chilli powder, and cracked black pepper. Toss in crab pieces to coat with spices, add thin coconut milk and tamarind water, and simmer 12 minutes. Finish with thick coconut milk, drumstick leaves, and fresh lime juice.',
  },
  {
    id: 'sl-devilled-chicken',
    name: 'Sri Lankan Devilled Chicken',
    thumbnail: 'local:chicken_curry.jpg',
    category: 'Rice & Curry',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Boneless Chicken Strips (marinated & fried)', measure: '500 g' },
      { name: 'Capsicum, Onions & Tomatoes (chunky)', measure: '1 each' },
      { name: 'Tomato Sauce & Chilli Sauce', measure: '3 tbsp + 2 tbsp' },
      { name: 'Soy Sauce & Crushed Red Chilli Flakes', measure: '1 tbsp + 1 tbsp' },
      { name: 'Ginger-Garlic Paste & Curry Leaves', measure: '1 tbsp + 1 sprig' },
    ],
    instructions:
      'Marinate chicken strips in turmeric, chilli powder, soy sauce, and salt, then shallow-fry until crisp and golden. In a hot wok, stir-fry ginger-garlic, curry leaves, onion petals, capsicum, and tomato wedges on high flame. Add tomato sauce, chilli sauce, soy sauce, and chilli flakes, toss in the crispy chicken, and serve sizzling hot.',
  },
  {
    id: 'sl-biryani',
    name: 'Sri Lankan Mutton Biryani',
    thumbnail: 'https://www.themealdb.com/images/media/meals/xrttsx1487339558.jpg',
    category: 'Rice & Curry',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Basmati Rice (soaked)', measure: '2 cups' },
      { name: 'Mutton Pieces (bone-in)', measure: '600 g' },
      { name: 'Ghee, Cashews & Sultanas', measure: '3 tbsp + 1/4 cup' },
      { name: 'Mint, Coriander, Rampe & Curry Leaves', measure: '1/2 cup' },
      { name: 'Cardamom, Cloves, Cinnamon & Biryani Masala', measure: '2 tbsp total' },
      { name: 'Curd (Yogurt) & Fried Onions', measure: '1/2 cup each' },
    ],
    instructions:
      'Slow-cook marinated mutton with curd, fried onions, ginger-garlic, mint, and warm spices until tender. Parboil basmati rice with whole cardamom, cloves, and pandan leaf. Layer rice over the rich mutton gravy, top with saffron milk, ghee-roasted cashews, and sultanas, seal tightly, and steam on low heat for 20 minutes.',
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
    id: 'sl-veg-kottu',
    name: 'Vegetable & Egg Kottu',
    thumbnail: 'local:kottu.jpg',
    category: 'Kottu & Roti',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Godamba Roti (shredded strips)', measure: '4 flatbreads' },
      { name: 'Carrots, Cabbage & Leeks (shredded)', measure: '2 cups mixed' },
      { name: 'Eggs', measure: '2 large' },
      { name: 'Vegetable or Dhal Curry Gravy', measure: '3/4 cup' },
      { name: 'Garlic, Ginger, Curry Leaves & Soy Sauce', measure: '2 tbsp + 1 tbsp' },
    ],
    instructions:
      'Heat oil on a hot flat griddle and toss shredded cabbage, carrots, leeks, ginger, garlic, and curry leaves until crisp-tender. Push vegetables to the side, scramble eggs, add shredded roti, and pour in warm curry gravy and soy sauce. Chop and mix briskly until smoky and evenly coated.',
  },
  {
    id: 'sl-herb-roti',
    name: 'Gotukola & Kurakkan Pol Roti',
    thumbnail: 'local:roti.jpg',
    category: 'Kottu & Roti',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Finger Millet (Kurakkan) & Wheat Flour', measure: '1 cup each' },
      { name: 'Freshly Grated Coconut', measure: '1.5 cups' },
      { name: 'Finely Shredded Gotukola Leaves', measure: '1 cup' },
      { name: 'Red Onions & Green Chillies', measure: '1/4 cup + 2 chillies' },
      { name: 'Salt & Water', measure: '1 tsp + 1/2 cup' },
    ],
    instructions:
      'Mix kurakkan flour, wheat flour, grated coconut, finely sliced gotukola, red onions, green chillies, and salt. Add water slowly to form a soft dough, press into rounds on a greased banana leaf or board, and toast on a dry skillet until cooked through with lightly charred spots.',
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
    id: 'sl-pittu',
    name: 'Steamed Pittu & Coconut Milk',
    thumbnail: 'local:pittu.jpg',
    category: 'Hoppers & Breakfast',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Roasted Red or White Rice Flour', measure: '2 cups' },
      { name: 'Freshly Grated Coconut', measure: '1.5 cups' },
      { name: 'Warm Salted Water', measure: '1/2 cup' },
      { name: 'Thick Coconut Milk (to serve)', measure: '1 cup' },
      { name: 'Lunumiris & Fish or Chicken Curry', measure: 'to serve' },
    ],
    instructions:
      'Sprinkle salted water gradually over rice flour while rubbing between your fingertips to form damp crumbly granules. Gently fold in grated coconut without compacting. Layer into a pittu bamboo or steamer cylinder and steam for 10 minutes until aromatic steam rises from the top. Serve sliced with rich coconut milk and lunumiris.',
  },
  {
    id: 'sl-milk-hoppers',
    name: 'Kiri Appa (Sweet Coconut Milk Hoppers)',
    thumbnail: 'local:hoppers.jpg',
    category: 'Hoppers & Breakfast',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Fermented Hopper Batter', measure: '3 cups' },
      { name: 'Thick Sweetened Coconut Milk', measure: '1 cup' },
      { name: 'Sugar or Kithul Treacle', measure: '2 tbsp' },
      { name: 'Pinch of Salt', measure: '1/4 tsp' },
    ],
    instructions:
      'Swirl a ladle of fermented hopper batter in a hot appachatti to form crisp lace edges. Immediately pour 2 tablespoons of thick sweetened coconut milk into the soft center, cover with a lid, and steam for 1-2 minutes until the milky center thickens into a luscious custard while edges remain golden crisp.',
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
  {
    id: 'sl-pani-pol',
    name: 'Pani Pol Pancakes (Sri Lankan Coconut Crepes)',
    thumbnail: 'https://www.themealdb.com/images/media/meals/rwuyqx1511383174.jpg',
    category: 'Desserts & Sweets',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'All-Purpose Flour & Egg', measure: '1.5 cups + 1 egg' },
      { name: 'Thin Coconut Milk & Turmeric', measure: '2 cups + 1/4 tsp' },
      { name: 'Freshly Grated Coconut (for filling)', measure: '2 cups' },
      { name: 'Kithul Treacle or Jaggery', measure: '3/4 cup' },
      { name: 'Cardamom & Cinnamon Pinch', measure: '1/2 tsp' },
    ],
    instructions:
      'Simmer kithul treacle and jaggery with grated coconut, cardamom, and cinnamon until moist and caramelized (pani pol). Whisk flour, egg, coconut milk, turmeric, and salt into a thin crepe batter. Cook thin yellow crepes in a lightly greased pan, spoon warm pani pol across each crepe, fold the sides, and roll tightly.',
  },
  {
    id: 'sl-curd-treacle',
    name: 'Buffalo Curd & Kithul Treacle (Meekiri)',
    thumbnail: 'local:watalappan.jpg',
    category: 'Desserts & Sweets',
    area: 'Sri Lankan',
    ingredients: [
      { name: 'Chilled Clay-Pot Buffalo Curd (Meekiri)', measure: '2 cups' },
      { name: 'Pure Kithul Treacle (Kithul Pani)', measure: '4 tbsp' },
      { name: 'Toasted Cashew Nuts (optional)', measure: '2 tbsp' },
    ],
    instructions:
      'Scoop thick, creamy chilled buffalo curd into serving bowls, keeping the rich top layer intact. Generously drizzle pure dark kithul treacle across the curd just before serving and finish with toasted cashews if desired.',
  },
  {
    id: 'cn-fried-rice',
    name: 'Chicken Fried Rice',
    thumbnail: 'https://www.themealdb.com/images/media/meals/wuyd2h1765655837.jpg',
    category: 'Chinese',
    area: 'Chinese',
    ingredients: [
      { name: 'Day-Old Cooked Basmati or Jasmine Rice', measure: '3 cups' },
      { name: 'Diced Chicken Breast', measure: '250 g' },
      { name: 'Eggs (lightly beaten)', measure: '2 large' },
      { name: 'Carrots, Leeks, Spring Onions & Peas', measure: '1.5 cups' },
      { name: 'Light Soy Sauce & Sesame Oil', measure: '2 tbsp + 1 tsp' },
      { name: 'Garlic, Ginger & White Pepper', measure: '1 tbsp + 1/2 tsp' },
    ],
    instructions:
      'Sear seasoned diced chicken in a hot wok until golden and set aside. Stir-fry garlic, ginger, carrots, and leeks on high heat, push aside, and scramble eggs. Toss in cold rice, chicken, soy sauce, white pepper, and spring onions, stir-frying vigorously for 3 minutes until smoky, then drizzle sesame oil before serving.',
  },
  {
    id: 'cn-sweet-sour-chicken',
    name: 'Sweet and Sour Chicken',
    thumbnail: 'https://www.themealdb.com/images/media/meals/arzs741766434335.jpg',
    category: 'Chinese',
    area: 'Chinese',
    ingredients: [
      { name: 'Chicken Thigh Cubes', measure: '500 g' },
      { name: 'Cornstarch & Egg White (for batter)', measure: '1/2 cup + 1' },
      { name: 'Bell Peppers, Onion & Pineapple Chunks', measure: '1 cup each' },
      { name: 'Tomato Ketchup, Rice Vinegar & Sugar', measure: '3 tbsp each' },
      { name: 'Soy Sauce & Garlic', measure: '1 tbsp + 2 cloves' },
    ],
    instructions:
      'Coat chicken cubes in soy sauce, egg white, and cornstarch, then fry until golden and crisp. In a wok, stir-fry garlic, bell peppers, onions, and pineapple. Pour in the sweet-and-sour sauce mixture with a cornstarch slurry until glossy, toss in the crispy chicken immediately, and serve hot.',
  },
  {
    id: 'cn-beef-broccoli',
    name: 'Beef and Broccoli Stir-Fry',
    thumbnail: 'https://www.themealdb.com/images/media/meals/m0p0j81765568742.jpg',
    category: 'Chinese',
    area: 'Chinese',
    ingredients: [
      { name: 'Thinly Sliced Beef Sirloin', measure: '450 g' },
      { name: 'Broccoli Florets (blanched)', measure: '3 cups' },
      { name: 'Oyster Sauce & Dark Soy Sauce', measure: '2 tbsp + 1 tbsp' },
      { name: 'Garlic, Ginger & Cornstarch', measure: '1 tbsp each' },
      { name: 'Sesame Oil & Beef Stock', measure: '1 tsp + 1/3 cup' },
    ],
    instructions:
      'Marinate sliced beef with soy sauce, cornstarch, and a splash of oil for 15 minutes. Sear beef quickly in a smoking-hot wok and remove. Stir-fry garlic and ginger, add blanched broccoli, beef stock, oyster sauce, and cornstarch slurry, return beef, and toss until coated in a shiny savoury glaze.',
  },
  {
    id: 'cn-beef-lo-mein',
    name: 'Beef Lo Mein (Stir-Fried Noodles)',
    thumbnail: 'https://www.themealdb.com/images/media/meals/1529444830.jpg',
    category: 'Chinese',
    area: 'Chinese',
    ingredients: [
      { name: 'Fresh Egg Noodles (cooked & drained)', measure: '300 g' },
      { name: 'Sliced Beef Strips', measure: '350 g' },
      { name: 'Bok Choy, Carrots & Cabbage', measure: '2 cups' },
      { name: 'Light & Dark Soy Sauce', measure: '2 tbsp + 1 tbsp' },
      { name: 'Oyster Sauce, Garlic & Sesame Oil', measure: '1 tbsp + 1 tsp' },
    ],
    instructions:
      'Sear marinated beef strips quickly in a hot wok and set aside. Stir-fry garlic, carrots, cabbage, and bok choy for 2 minutes. Add cooked egg noodles, light and dark soy sauce, oyster sauce, and beef, tossing with tongs until evenly browned and steaming hot.',
  },
  {
    id: 'cn-kung-po-prawns',
    name: 'Kung Po Prawns',
    thumbnail: 'https://www.themealdb.com/images/media/meals/1525873040.jpg',
    category: 'Chinese',
    area: 'Chinese',
    ingredients: [
      { name: 'King Prawns (peeled & deveined)', measure: '400 g' },
      { name: 'Roasted Peanuts or Cashews', measure: '1/3 cup' },
      { name: 'Dried Red Chillies & Sichuan Peppercorns', measure: '6 whole + 1/2 tsp' },
      { name: 'Bell Peppers, Spring Onions & Garlic', measure: '1 cup total' },
      { name: 'Soy Sauce, Black Vinegar & Sugar', measure: '2 tbsp + 1 tbsp + 1 tsp' },
    ],
    instructions:
      'Toast dried chillies and Sichuan peppercorns gently in oil until fragrant. Stir-fry ginger, garlic, and bell peppers, add the prawns, and cook until pink. Pour in soy sauce, black vinegar, and sugar glaze, then fold in roasted nuts and spring onions right before serving.',
  },
  {
    id: 'cn-orange-chicken',
    name: 'Crispy Chinese Orange Chicken',
    thumbnail: 'https://www.themealdb.com/images/media/meals/s73ytv1765567838.jpg',
    category: 'Chinese',
    area: 'Chinese',
    ingredients: [
      { name: 'Boneless Chicken Bites', measure: '500 g' },
      { name: 'Fresh Orange Juice & Zest', measure: '3/4 cup + 1 tbsp' },
      { name: 'Soy Sauce, Brown Sugar & Vinegar', measure: '2 tbsp each' },
      { name: 'Garlic, Ginger & Chilli Flakes', measure: '1 tsp each' },
      { name: 'Cornstarch (for crisp coating & glaze)', measure: '1/2 cup' },
    ],
    instructions:
      'Toss chicken bites in beaten egg and cornstarch, then fry until extra crunchy. Simmer orange juice, zest, soy sauce, brown sugar, vinegar, garlic, and ginger with a cornstarch slurry until thick and syrupy. Fold in crispy chicken bites and garnish with sesame seeds.',
  },
  {
    id: 'cn-egg-drop-soup',
    name: 'Classic Chinese Egg Drop Soup',
    thumbnail: 'https://www.themealdb.com/images/media/meals/1529446137.jpg',
    category: 'Chinese',
    area: 'Chinese',
    ingredients: [
      { name: 'Rich Chicken Broth', measure: '4 cups' },
      { name: 'Eggs (whisked smooth)', measure: '3 large' },
      { name: 'Cornstarch Slurry', measure: '2 tbsp + 3 tbsp water' },
      { name: 'Spring Onions, White Pepper & Sesame Oil', measure: '2 stalks + 1/2 tsp' },
    ],
    instructions:
      'Bring chicken broth to a gentle simmer with ginger and white pepper, then stir in cornstarch slurry until slightly thickened. Swirl the simmering soup in a steady circle and slowly drizzle in beaten eggs from a fork to create silky golden ribbons. Top with chopped spring onions and a drop of sesame oil.',
  },
  {
    id: 'cn-egg-rolls',
    name: 'Crispy Chinese Spring Rolls',
    thumbnail: 'https://www.themealdb.com/images/media/meals/grhn401765687086.jpg',
    category: 'Chinese',
    area: 'Chinese',
    ingredients: [
      { name: 'Spring Roll Wrappers', measure: '12 sheets' },
      { name: 'Shredded Cabbage, Carrots & Bean Sprouts', measure: '3 cups' },
      { name: 'Shiitake Mushrooms & Spring Onions', measure: '1/2 cup' },
      { name: 'Soy Sauce, Sesame Oil & Ginger', measure: '2 tbsp + 1 tsp' },
    ],
    instructions:
      'Stir-fry shredded cabbage, carrots, mushrooms, ginger, soy sauce, and sesame oil on high heat for 2 minutes until dry and crisp; cool completely. Place filling on wrappers, roll tightly sealing edges with flour-water paste, and fry until golden crisp. Serve with sweet chilli sauce.',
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
