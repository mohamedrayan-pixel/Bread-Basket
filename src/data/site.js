// ============ EDIT THIS FILE to update details, prices, products ============
export const SITE = {
  name: 'The Bread Basket',
  christmas: true, // homepage-only Christmas theme (snow, garland, festive hero). Set to false to switch it off.
  phone: '0431 275 1098',
  email: 'trichybreadbasket@gmail.com',
  // PLACEHOLDERS – fill in once verified with the owner:
  whatsapp: '917395893773', // official order number (country code + number, digits only)
  swiggy: 'https://www.swiggy.com/city/trichy/the-bread-basket-thillai-nagar-rest1475579',
  zomato: 'https://www.zomato.com/trichy/the-bread-basket-3-thillai-nagar',
  instagram: '',       // official Instagram URL
  facebook: '',        // official Facebook URL
  formEndpoint: '',    // POST endpoint (e.g. Formspree/your API). Empty = backend not configured
  // UPI details shown on the payment page next to the QR image (public/images/upi-qr.jpeg = the owner's original QR, unmodified).
  upi: { id: 'achyutsamhari@okhdfcbank', payeeName: 'achyut hari', mobile: '73958 93773', qrImage: '/images/upi-qr.jpeg' },
  // Contact number printed on the customer bill
  billPhone: '73958 93773',
  // Image paths. Put your photos in /public/images and reference them like '/images/hero.jpg'
  images: { hero: '', about: '/images/about-bakery.jpeg', cafe: '', logo: '/images/logo.png' },
};

export const directionsUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
export const mapEmbedUrl = (q) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
export const waUrl = (text) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`; // no number set -> WhatsApp asks who to send to

// Routes: '/' is the homepage, '/#id' scrolls to a homepage section from any page.
export const NAV = [
  ['Home', '/'], ['About Us', '/#about'], ['Our Menu', '/menu'],
  ['Special Cakes', '/cakes'], ['Our Branches', '/#branches'], ['Contact', '/#contact'],
];

// image: '' shows a placeholder. Set to '/images/xyz.jpg' to use a real photo.
// Menu list. `price` is only shown when set – never guess a price. A category has either `items` or, for the café menu, `sections` (sub-categories).
// Café prices follow the printed menu; Cheese Hotdog has no price yet (awaiting client confirmation).
const list = (...names) => names.map((name) => ({ name }));
const priced = (rows) => rows.map(([name, price]) => (price ? { name, price } : { name }));

export const MENU = [
  { id: 'breads', name: 'Freshly Baked Breads', items: [
    { name: 'Milk Bread' }, { name: 'Wheat Bread', price: '₹40–₹50' }, { name: 'Salt Bread' }, { name: 'Wholemeal Bread' } ] },
  { id: 'cookies', name: 'Cookies & Rusks', items: [
    { name: 'Sweet Rusk' }, { name: 'Wheat Rusk', price: '₹100–₹150' }, { name: 'Milk Rusk' }, { name: 'Baby Rusk' },
    { name: 'Ooty Varkey' }, { name: 'Assorted Cookies' } ] },
  { id: 'dry', name: 'Signature Dry Cakes', items: list(
    'Wheat Eggless', 'Swiss Roll', 'Mello Cake', 'Chocolate Swiss Roll', 'Butter Roll', 'Choco Vanilla',
    'Orange Cake', 'Almond Cake', 'Butterscotch Cake', 'Banana Bread', 'Milk Pudding') },
  { id: 'cakes', name: 'Cakes & Desserts', items: list(
    'Brownie Delight', 'Hazelnut', 'Choco KitKat', 'Belgium Chocolate', 'Choco Truffle', 'Black Forest', 'White Forest',
    'Caramel Butterscotch', 'Red Velvet Biscoff', 'Butterscotch', 'Nutella Brownie Tub', 'Blueberry Cheesecake',
    'Lotus Biscoff Cheesecake', 'Tiramisu', 'Rose Milk Tres Leches', 'Classic Tres Leches', 'Hazelnut Dream Cake',
    'Mousse', 'Choco Bar', 'Pop Stick', 'Choco Lava', 'Red Velvet Cheesecake') },
  { id: 'savoury', name: 'Savoury & Café Specials', sections: [
    { name: 'Starters', items: priced([
      ['French Fries (Normal / Peri Peri)', '₹105 / ₹115'], ['Mushroom 65 / Paneer 65', '₹145 / ₹155'],
      ['Mushroom / Paneer Manchurian', '₹165 / ₹175'], ['Mushroom / Paneer Pepper Fry', '₹165 / ₹175'],
      ['Cheese Balls', '₹175'], ['Paneer Fingers', '₹165'], ['Dragon Paneer', '₹185'], ['Chicken 65', '₹175'],
      ['Dragon Chicken', '₹185'], ['Chicken Lollipop', '₹185'], ['Pepper Chicken', '₹185'], ['Chilli Chicken', '₹185'],
      ['Japan Chicken', '₹195']]) },
    { name: 'Special Desserts', items: priced([['Caramel Custard', '₹80'], ['Rich Chocolate Truffle Cake', '₹150'], ['Choco Lava', '₹80']]) },
    { name: 'Soup', items: priced([
      ['Sweet Baby Corn Soup', '₹105'], ['Cream of Mushroom / Paneer Soup', '₹125'], ['Creamy Chicken Soup', '₹145'],
      ['Sweet Chicken Delight Soup', '₹155']]) },
    { name: 'Rice and Noodles', items: priced([
      ['Veg Rice / Noodles', '₹125'], ['Mushroom Rice / Noodles', '₹145'], ['Paneer Rice / Noodles', '₹155'],
      ['Chicken Rice / Noodles', '₹175'], ['Schezwan Chicken Rice / Noodles', '₹175']]) },
    { name: 'Pizza', items: priced([
      ['Classic Veg Pizza', '₹125'], ['Delight Mushroom / Paneer Pizza', '₹145'], ['Tandoori Mushroom / Paneer Pizza', '₹155'],
      ['Spicy Mushroom / Paneer Pizza', '₹175'], ['Crispy Chicken Pizza', '₹175'], ['Cheesy Chicken Pizza', '₹145'],
      ['Peri Peri Chicken Pizza', '₹175'], ['Tandoori Chicken Pizza', '₹175']]) },
    { name: 'Maggi', items: priced([['Veg Maggi', '₹65'], ['Egg Maggi', '₹85'], ['Mushroom / Paneer Maggi', '₹105'], ['Chicken Maggi', '₹115']]) },
    { name: 'Bread Omelette', items: priced([
      ['Cheese Bread Omelette', '₹65'], ['Mushroom / Paneer Bread Omelette', '₹85'], ['Chicken Bread Omelette', '₹105']]) },
    { name: 'Pasta', items: priced([
      ['White Sauce Pasta', '₹125'], ['Mushroom / Paneer / Chicken Pasta', '₹125'],
      ['Peri Peri Pasta (Mushroom / Paneer / Chicken)', '₹165'], ['Cream Cheese Pasta (Veg / Chicken)', '₹155 / ₹175']]) },
    { name: 'Sandwich', items: priced([['Zesty Paneer Sandwich', '₹125'], ['Peri Peri Sandwich', '₹125 / ₹135'], ['Smashed Chicken Sandwich', '₹175']]) },
    { name: 'Burger', items: priced([['Veg Salad Burger', '₹125'], ['Fried Chicken Burger', '₹165'], ['Honey Chicken Burger', '₹175']]) },
    { name: 'Hotdog', items: priced([
      ['Cheese Hotdog', ''], // price awaiting client confirmation – do not guess
      ['Mushroom / Paneer / Chicken Hotdog', '₹135 / ₹145 / ₹165'], ['Crispy Chicken Hotdog', '₹175']]) },
    { name: 'Parotta', items: priced([
      ['Chicken Chilli Parotta', '₹175'], ['Chicken Kaima Parotta', '₹175'], ['Veg Kaima Parotta', '₹135'], ['Veg Chilli Parotta', '₹135']]) },
    { name: 'Beverages', items: priced([
      ['Tea', '₹20'], ['Special Green Tea', '₹25'], ['Lemon Tea', '₹20'], ['Ginger Tea', '₹25'], ['Black Tea', '₹15'],
      ['Coffee', '₹25'], ['Boost', '₹25'], ['Horlicks', '₹25'], ['Hot Chocolate', '₹80'], ['Hot Badam Milk', '₹40']]) },
  ] },
];

export const CAKE_TYPES = [
  'Birthday Cakes', 'Anniversary Cakes', 'Chocolate Cakes', 'Red Velvet Cakes',
  'Butterscotch Cakes', 'Designer Fondant Cakes', 'Custom Celebration Cakes',
].map((name) => ({ name, image: '' }));

export const BRANCHES = [
  { name: 'Thillai Nagar – Flagship Outlet', flagship: true,
    address: '34, MS Mani Road, 3rd Cross, Opposite Unlimited Showroom, Thillai Nagar, Trichy – 620018',
    hours: 'Daily, 10:00 AM – 10:00 PM', features: 'Ground-floor bakery · First-floor dine-in restaurant' },
  { name: 'Cantonment – Williams Road', address: 'Williams Road, Melapudur, near Sona Mina Theatre, Trichy – 620001',
    hours: 'Daily, 8:00 AM – 9:00 PM' },
  { name: 'Cantonment – Rockins Road', address: '8A, Rockins Road, Melapudur, Cantonment, Trichy – 620001',
    features: 'Takeaway and delivery' },
  { name: 'Kumaran Nagar', address: 'Royal Park Apartments, Kumaran Nagar, off Vayalur Road, Trichy – 620017',
    hours: 'Monday–Saturday, 10:00 AM – 10:00 PM' },
  { name: 'Karumandapam', address: 'No. 9C, Dindigul Main Road, Jaya Nagar Extension, near National College, Trichy – 620001' },
  { name: 'Anna Nagar', address: 'Near Mahatma Gandhi School, Anna Nagar, Trichy – 620017' },
  // add `phone: '0431 ...'` to a branch once verified to show a Call button
];

// ---- Special cakes (main attraction) – images come from the owner's MenuItems_no_Gemini_logo.xlsx ----
export const SPECIAL_CAKES = [
  ['Blackcurrant Cake', 'blackcurrant-cake'], ['Chocolate Truffle Cake', 'chocolate-truffle-cake'], ['Red Velvet Cake', 'red-velvet-cake'],
  ['Caramel Butterscotch Cake', 'caramel-butterscotch-cake'], ['Blueberry Milk Chocolate Cake', 'blueberry-milk-chocolate-cake'], ['Butterscotch Cake', 'butterscotch-cake'],
  ['Belgian Chocolate Cake', 'belgian-chocolate-cake'], ['Lotus Biscoff Cake', 'lotus-biscoff-cake'], ['Butterscotch Milk Chocolate Cake', 'butterscotch-milk-chocolate-cake'],
  ['Chocolate Oreo Cake', 'chocolate-oreo-cake'], ['Caramel Dates Nuts Cake', 'caramel-dates-nuts-cake'], ['Mango Delight Cake', 'mango-delight-cake'],
  ['Brownie Delight Cake', 'brownie-delight-cake'], ['Black Forest Cake', 'black-forest-cake'], ['White Forest Cake', 'white-forest-cake'],
].map(([name, file]) => ({ name, image: `/images/products/${file}.jpg` }));

export const DONUTS = [
  ['Chocolate Chip Cream Filled Donut', 'chocolate-chip-cream-filled-donut'], ['Choco Donut', 'choco-donut'], ['Chocolate KitKat Donut', 'chocolate-kitkat-donut'],
].map(([name, file]) => ({ name, image: `/images/products/${file}.jpg` }));

export const SNACKS = [
  ['Chicken Puffs', 'chicken-puffs'], ['Chicken Roll', 'chicken-roll'], ['Egg Puffs', 'egg-puffs'], ['Chicken Pan Fry', 'chicken-pan-fry'],
].map(([name, file]) => ({ name, image: `/images/products/${file}.jpg` }));

// ---- Cake prices (confirmed by the owner) ----
// Black Forest & White Forest: Rs 350 per 500g. Every other cake: Rs 900 per kg.
export const CAKE_PRICING = { perKg: 900, perKgByFlavour: { 'Black Forest Cake': 700, 'White Forest Cake': 700 }, minKg: 0.5, maxKg: 10 };
export const SIZE_KG = { '500g': 0.5, '1kg': 1, '1.5kg': 1.5, '2kg': 2, '2.5kg': 2.5, '3kg': 3 };

export const ORDER_OPTIONS = {
  occasions: ['Birthday'],
  flavours: SPECIAL_CAKES.map((c) => c.name),
  sizes: ['500g', '1kg', '1.5kg', '2kg', '2.5kg', '3kg', 'Custom Size'],
  // custom cake orders are STORE PICKUP ONLY
  branches: ['Thillainagar', 'Williams Road', 'Rockins Road', 'Kumaran Nagar', 'Karumandabam', 'Anna Nagar'],
};
// Pickup time window (24h) – matches the flagship hours
export const PICKUP_HOURS = { from: '10:00', to: '22:00' };
