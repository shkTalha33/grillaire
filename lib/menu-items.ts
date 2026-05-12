export type MenuItem = {
  slug: string;
  title: string;
  price: string;
  category: string;
  imageThumb: string;
  imageFull: string;
  shortDescription: string;
  longDescription: string;
  ingredients: string[];
  prepTime: string;
  serves: string;
  calories: string;
  chefNote: string;
  pairings: string[];
};

export const menuItems: MenuItem[] = [
  {
    slug: 'grilled-pork-chops',
    title: 'Grilled pork chops',
    price: '$20.50',
    category: 'Steak',
    imageThumb: '/images/product-min-1.jpg',
    imageFull: '/images/product-big-1.jpg',
    shortDescription: 'Smoky bone-in pork chops finished with a sweet pepper glaze.',
    longDescription:
      'Our pork chops are flame-grilled until juicy, brushed with honey and red pepper glaze, and rested so every bite stays tender. The dish is bold, smoky, and balanced with a gentle cider-vinegar brightness.',
    ingredients: ['Bone-in pork chops', 'Honey', 'Red pepper', 'Cumin', 'Apple cider vinegar', 'Vegetable oil'],
    prepTime: '24 min',
    serves: '1 guest',
    calories: '640 cal',
    chefNote: 'Best served medium with a little char on the edges and extra glaze on the side.',
    pairings: ['Grilled potatoes', 'House slaw', 'Dry red wine'],
  },
  {
    slug: 'grilled-seafood-platter',
    title: 'Grilled seafood platter',
    price: '$18.30',
    category: 'Ribs',
    imageThumb: '/images/product-min-2.jpg',
    imageFull: '/images/product-big-2.jpg',
    shortDescription: 'Fresh seafood grilled with herbs, paprika, and chili heat.',
    longDescription:
      'A generous platter of lobster tails, sea scallops, and shrimp cooked over open flame. Smoked paprika and fresh herbs add warmth while capers and chili pepper keep the flavor bright.',
    ingredients: ['Lobster tails', 'Sea scallops', 'Shrimps', 'Smoked paprika', 'Thyme', 'Parsley', 'Mint', 'Capers', 'Chili pepper'],
    prepTime: '22 min',
    serves: '2 guests',
    calories: '520 cal',
    chefNote: 'We grill the seafood quickly over high heat so it keeps its natural sweetness.',
    pairings: ['Lemon butter', 'Fresh salad', 'Sparkling water'],
  },
  {
    slug: 'grilled-buffalo-wings',
    title: 'Grilled buffalo wings',
    price: '$10.85',
    category: 'Sausage',
    imageThumb: '/images/product-min-3.jpg',
    imageFull: '/images/product-big-3.jpg',
    shortDescription: 'Crisp grilled wings tossed in hot honey buffalo sauce.',
    longDescription:
      'These wings are grilled instead of fried for a smoky skin and juicy center. They are tossed in hot sauce, honey, garlic, and butter for a classic buffalo flavor with a Grillaire twist.',
    ingredients: ['Chicken wings', 'Apple cider vinegar', 'Honey', 'Hot sauce', 'Garlic', 'Black pepper', 'Unsalted butter'],
    prepTime: '20 min',
    serves: '1-2 guests',
    calories: '590 cal',
    chefNote: 'Ask for extra hot sauce if you like a stronger fire-grilled kick.',
    pairings: ['Blue cheese dip', 'Celery sticks', 'Cold lager'],
  },
  {
    slug: 'grilled-rib-eye-steak',
    title: 'Grilled rib eye steak',
    price: '$13.45',
    category: 'Chiken',
    imageThumb: '/images/product-min-4.jpg',
    imageFull: '/images/product-big-4.jpg',
    shortDescription: 'Juicy rib eye grilled with lemon butter and fresh parsley.',
    longDescription:
      'A tender rib eye steak seared over flame, basted with French butter, lemon juice, and parsley. It is rich, aromatic, and served with crisp romaine for a fresh finish.',
    ingredients: ['Bone-in rib eye chop', 'Olive oil', 'French butter', 'Lemon juice', 'Parsley', 'Romaine lettuce'],
    prepTime: '26 min',
    serves: '1 guest',
    calories: '720 cal',
    chefNote: 'Medium rare is our favorite temperature for this cut.',
    pairings: ['Roasted garlic', 'Grilled vegetables', 'Cabernet sauvignon'],
  },
  {
    slug: 'sticky-grilled-chicken',
    title: 'Sticky grilled chicken',
    price: '$14.75',
    category: 'DESSERTS',
    imageThumb: '/images/product-min-5.jpg',
    imageFull: '/images/product-big-5.jpg',
    shortDescription: 'Tender chicken drumsticks with soy, honey, and sesame.',
    longDescription:
      'Chicken drumsticks are marinated in soy sauce, honey, green onion, and garlic before being grilled until lacquered and sticky. Sesame seeds add a nutty finish.',
    ingredients: ['Chicken drumsticks', 'Soy sauce', 'Honey', 'Green onion', 'Garlic', 'Vegetable oil', 'Sesame seeds'],
    prepTime: '25 min',
    serves: '1 guest',
    calories: '610 cal',
    chefNote: 'The glaze caramelizes quickly, so we turn the chicken often for an even shine.',
    pairings: ['Steamed rice', 'Pickled vegetables', 'Iced tea'],
  },
  {
    slug: 'grilled-potatoes',
    title: 'Grilled potatoes',
    price: '$8.30',
    category: 'DRINKS',
    imageThumb: '/images/product-min-6.jpg',
    imageFull: '/images/product-big-6.jpg',
    shortDescription: 'Crispy potatoes grilled with garlic, herbs, and olive oil.',
    longDescription:
      'Large russet potatoes are sliced thick, tossed with garlic and olive oil, then grilled until crisp outside and fluffy inside. Fresh herbs make them fragrant and bright.',
    ingredients: ['Idaho potatoes', 'Garlic', 'Black pepper', 'Olive oil', 'Freshly chopped herbs'],
    prepTime: '18 min',
    serves: '1-2 guests',
    calories: '430 cal',
    chefNote: 'A simple side that becomes special when it picks up smoke from the grill.',
    pairings: ['Rib eye steak', 'Garlic aioli', 'Fresh lemonade'],
  },
  {
    slug: 'beef-sausage-kebabs',
    title: 'Beef & Sausage kebabs',
    price: '$20.15',
    category: 'Steak',
    imageThumb: '/images/product-min-1.jpg',
    imageFull: '/images/product-big-1.jpg',
    shortDescription: 'Charred beef and sausage skewers with paprika and herbs.',
    longDescription:
      'Fresh sausage and beef tri-tip are skewered with tomato and onion, seasoned with paprika, and grilled until smoky. Cilantro and vinegar lift the richness.',
    ingredients: ['Fresh sausage', 'Beef tri-tip', 'Red wine vinegar', 'Paprika', 'Tomato', 'Onion', 'Cilantro'],
    prepTime: '23 min',
    serves: '2 guests',
    calories: '680 cal',
    chefNote: 'The mix of sausage and beef gives every skewer a deep grilled flavor.',
    pairings: ['Warm flatbread', 'Tomato salad', 'Amber ale'],
  },
  {
    slug: 'grilled-salmon',
    title: 'Grilled salmon',
    price: '$16.95',
    category: 'Ribs',
    imageThumb: '/images/product-min-2.jpg',
    imageFull: '/images/product-big-2.jpg',
    shortDescription: 'Wild salmon grilled with sesame, broccoli, and carrots.',
    longDescription:
      'Wild salmon is grilled until lightly crisp outside and buttery inside. Sesame oil, broccoli, carrots, and black pepper give the plate a clean, savory profile.',
    ingredients: ['Wild salmon', 'Broccoli', 'Sesame seeds', 'Sesame oil', 'Black pepper', 'Vegetable oil', 'Carrots'],
    prepTime: '19 min',
    serves: '1 guest',
    calories: '560 cal',
    chefNote: 'We keep the center just moist so the salmon stays delicate.',
    pairings: ['Grilled asparagus', 'Herb rice', 'White wine'],
  },
];

export const menuSections = [
  {
    label: 'Steak',
    itemSlugs: [
      'grilled-pork-chops',
      'grilled-seafood-platter',
      'grilled-buffalo-wings',
      'grilled-rib-eye-steak',
      'sticky-grilled-chicken',
      'grilled-potatoes',
      'beef-sausage-kebabs',
      'grilled-salmon',
    ],
  },
  {
    label: 'Ribs',
    itemSlugs: ['grilled-buffalo-wings', 'grilled-rib-eye-steak', 'sticky-grilled-chicken', 'grilled-potatoes', 'beef-sausage-kebabs', 'grilled-salmon'],
  },
  {
    label: 'Sausage',
    itemSlugs: ['grilled-seafood-platter', 'grilled-rib-eye-steak', 'sticky-grilled-chicken', 'grilled-potatoes', 'grilled-salmon'],
  },
  {
    label: 'Chiken',
    itemSlugs: ['grilled-seafood-platter', 'grilled-rib-eye-steak', 'sticky-grilled-chicken', 'grilled-potatoes', 'beef-sausage-kebabs', 'grilled-salmon'],
  },
  {
    label: 'DESSERTS',
    itemSlugs: [
      'grilled-pork-chops',
      'grilled-seafood-platter',
      'grilled-buffalo-wings',
      'grilled-rib-eye-steak',
      'sticky-grilled-chicken',
      'grilled-potatoes',
      'beef-sausage-kebabs',
      'grilled-salmon',
    ],
  },
  {
    label: 'DRINKS',
    itemSlugs: ['grilled-buffalo-wings', 'grilled-rib-eye-steak', 'grilled-potatoes', 'beef-sausage-kebabs', 'grilled-salmon'],
  },
];

export function getMenuItemBySlug(slug: string) {
  return menuItems.find((item) => item.slug === slug);
}

export function getMenuItemsBySlugs(slugs: string[]) {
  return slugs.map((slug) => getMenuItemBySlug(slug)).filter((item): item is MenuItem => Boolean(item));
}

export function getRelatedMenuItems(currentSlug: string) {
  const currentItem = getMenuItemBySlug(currentSlug);

  return menuItems
    .filter((item) => item.slug !== currentSlug && item.category === currentItem?.category)
    .concat(menuItems.filter((item) => item.slug !== currentSlug && item.category !== currentItem?.category))
    .slice(0, 3);
}
