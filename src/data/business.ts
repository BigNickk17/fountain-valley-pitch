// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to customize the site.
//  Everything shown on the page comes from here.
//  Details below come from the shop's public Yelp listing (Dec 2026).
// ─────────────────────────────────────────────────────────────

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=75`

export const business = {
  name: 'Yogurt Passion Cafe',
  tagline: 'Homemade froyo, a topping bar with everything, and handmade drinks, right on Brookhurst.',
  cuisine: 'Self-serve frozen yogurt',
  about: [
    'Under new, family-run management since 2025, we’ve brought fresh energy to a Fountain Valley favorite. Our flavors are thoughtfully curated and always changing, from plain tart to taro, lychee and pandan, so there’s something new every time you visit.',
    'Fill your cup exactly the way you like it from our big topping bar, then grab a seat inside or out. Not in a froyo mood? Try a Signature Date Shake, fresh-squeezed juice, a smoothie or an açaí bowl.',
  ],
  // Facts from the Yelp listing and the owner's replies there
  goodToKnow: [
    'About 20 homemade flavors, always rotating',
    'Self-serve, priced by weight',
    'Spacious indoor and outdoor seating',
    'Dogs welcome',
    'Gift cards available',
    'Take-out and delivery',
  ],

  address: {
    line1: '17037 Brookhurst St #5',
    line2: 'Fountain Valley, CA 92708',
  },
  phone: '(714) 968-2222',
  phoneHref: 'tel:+17149682222',

  hours: [
    { day: 'Monday', time: '11:00 AM – 9:00 PM' },
    { day: 'Tuesday', time: '11:00 AM – 9:00 PM' },
    { day: 'Wednesday', time: '11:00 AM – 9:00 PM' },
    { day: 'Thursday', time: '11:00 AM – 9:00 PM' },
    { day: 'Friday', time: '11:00 AM – 10:00 PM' },
    { day: 'Saturday', time: '11:00 AM – 10:00 PM' },
    { day: 'Sunday', time: '11:00 AM – 10:00 PM' },
  ],

  menuNote: 'Froyo is self-serve and priced by weight. Flavors rotate, so ask what’s on today!',
  menu: [
    {
      category: 'Flavors',
      items: [
        { name: 'Plain Tart', desc: 'The classic: tangy, light and refreshing', price: '' },
        { name: 'Pineapple Dole Whip', desc: 'A guest favorite and a total must-try', price: '' },
        { name: 'Taro', desc: 'Creamy, nutty and a little sweet', price: '' },
        { name: 'Coconut', desc: 'Even better with coconut shavings on top', price: '' },
        { name: 'Blueberry Tart', desc: 'A unique twist you won’t find everywhere', price: '' },
        { name: 'Banana Pudding', desc: 'Dessert in a cup. Try it with graham crumbs', price: '' },
        { name: 'Mango', desc: 'Bright, sunny and fruity', price: '' },
        { name: 'Pandan', desc: 'Fragrant and lightly sweet', price: '' },
        { name: 'Lychee', desc: 'Floral, juicy and refreshing', price: '' },
        { name: 'Cookies & Cream', desc: 'Loaded with cookie crumbles', price: '' },
      ],
    },
    {
      category: 'Toppings',
      items: [
        { name: 'Fresh Fruit', desc: 'Cut fresh for the topping bar', price: '' },
        { name: 'Coconut Jelly', desc: 'Chewy, sweet and fun', price: '' },
        { name: 'Cheesecake Bites', desc: 'Little bites of rich cheesecake', price: '' },
        { name: 'Hot Fudge', desc: 'Warm, rich and chocolatey', price: '' },
        { name: 'Oreos & Graham Crumbs', desc: 'For the perfect crunch', price: '' },
        { name: 'Coconut Shavings', desc: 'Pairs perfectly with coconut froyo', price: '' },
      ],
    },
    {
      category: 'Drinks & Bowls',
      items: [
        { name: 'Signature Date Shake', desc: 'Real dates, bananas and milk. No syrups, nothing artificial', price: '8.00' },
        { name: 'Fresh Orange Juice', desc: 'Squeezed fresh, so refreshing on a warm day', price: '' },
        { name: 'Sugar Cane Juice', desc: 'Pressed and naturally sweet', price: '' },
        { name: 'Smoothies & Teas', desc: 'Handmade, with something for everyone', price: '' },
        { name: 'Açaí Bowls', desc: 'Topped your way', price: '' },
        { name: 'Protein Drinks', desc: 'A post-workout treat', price: '' },
      ],
    },
  ],

  reviews: {
    rating: 3.8,
    count: 321,
    source: 'Yelp',
    url: 'https://www.yelp.com/biz/yogurt-passion-cafe-fountain-valley-6',
    quotes: [
      { text: 'POV: You just found your new go-to dessert spot.', author: 'Quynh P.', date: 'Jul 2026' },
      { text: 'I love how the froyo here is homemade and they have so many options to choose from in terms of flavors and toppings!', author: 'Ayesha Z.', date: 'Jul 2026' },
      { text: 'The coconut flavor is my favorite here… And the Pineapple Dole Whip is also a must!', author: 'Roselia G.', date: 'Sep 2026' },
      { text: 'They had so many flavors & toppings to choose from and everything was super clean.', author: 'Alberto R.', date: 'Jul 2026' },
      { text: 'They have lots of indoor and outdoor seating, it feels very spacious.', author: 'Catherine N.', date: 'Sep 2026' },
      { text: 'My favorite was the blueberry tart flavor because I feel like that’s really unique.', author: 'Jewel C.', date: 'Jul 2026' },
    ],
  },

  // Free stock photos (Unsplash) for the concept. Swap in real shop photos later.
  gallery: [
    { src: unsplash('1563805042-7684c019e1cb'), alt: 'A froyo sundae with hot fudge and cookie crumbles' },
    { src: unsplash('1497034825429-c343d7c6a68f'), alt: 'A pink swirl of soft serve' },
    { src: unsplash('1501443762994-82bd5dace89a'), alt: 'Colorful cones topped with fresh berries' },
    { src: unsplash('1553530666-ba11a7da3888'), alt: 'Berry smoothies topped with fresh fruit' },
    { src: unsplash('1570197788417-0e82375c9371'), alt: 'Scoops of mango frozen dessert' },
    { src: unsplash('1629385701021-fcd568a743e8'), alt: 'Cones of every flavor with rainbow sprinkles' },
  ],

  // Shown on the home page; names must match items in menu[0]
  featured: ['Pineapple Dole Whip', 'Taro', 'Coconut', 'Blueberry Tart', 'Banana Pudding', 'Plain Tart'],

  howItWorks: [
    { title: 'Grab a cup', text: 'Pick a size from the cup wall. Big appetite? Go big.' },
    { title: 'Fill it with froyo', text: 'Pull from any of the machines and mix as many flavors as you like.' },
    { title: 'Top it and weigh it', text: 'Load up at the topping bar, then pay by weight at the counter.' },
  ],

  // Facts below come from the Yelp listing and the manager's replies there
  faq: [
    { q: 'Do you sell gift cards?', a: 'Yes. Ask at the counter for a gift card in any amount.' },
    { q: 'How does pricing work?', a: 'Froyo is self-serve and priced by weight, so you pay for exactly what is in your cup. Drinks and bowls are priced individually.' },
    { q: 'Is there seating?', a: 'Plenty. The shop is spacious, with indoor tables and outdoor seating for warm days.' },
    { q: 'Can I bring my dog?', a: 'Yes, dogs are welcome.' },
    { q: 'Do you offer take-out or delivery?', a: 'Both. Grab a cup to go, or order through your favorite delivery app.' },
    { q: 'Where can I see nutrition and ingredient info?', a: 'Nutrition and ingredient details for every flavor are available in store. Just ask.' },
    { q: 'Where do I park?', a: 'We are in the same shopping center as Sam’s Club on Brookhurst, with lots of free parking.' },
    { q: 'Is the shop wheelchair accessible?', a: 'Yes.' },
  ],

  // Suggested services for the pitch: no prices, details to confirm with the owner
  parties: [
    { title: 'Birthday froyo parties', text: 'Bring the crew for a build-your-own-cup party. Kids love the topping bar, and so do grown-ups.' },
    { title: 'Teams, schools and groups', text: 'Celebrate a big win or end the school year with a group visit. Call ahead and we will be ready for you.' },
    { title: 'Gift cards as favors', text: 'Send every guest home with a Yogurt Passion gift card for their next cup.' },
  ],

  marquee: ['20 homemade flavors', 'Self-serve froyo', 'Fresh fruit toppings', 'Date shakes & smoothies', 'Indoor & outdoor seating'],
}

export const mapsQuery = encodeURIComponent(
  `${business.name}, ${business.address.line1}, ${business.address.line2}`,
)
export const mapsEmbedUrl = `https://maps.google.com/maps?q=${mapsQuery}&z=16&output=embed`
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`
