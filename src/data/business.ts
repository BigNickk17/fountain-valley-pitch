// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to customize the site for the real business.
//  Everything shown on the page comes from here.
// ─────────────────────────────────────────────────────────────

export const business = {
  // TODO: replace with the real restaurant name
  name: 'Your Restaurant Name',
  tagline: 'Fresh, friendly & made with love in Fountain Valley',
  cuisine: 'Neighborhood Kitchen',
  about: [
    'Tucked into Brookhurst Plaza, we’re the kind of place where the regulars know each other by name and the kitchen smells like something good is always on the way.',
    'Every plate is made to order with fresh ingredients, generous portions and recipes we’re proud to share. Stop in for a quick lunch, bring the whole family for dinner, or grab something to go.',
  ],
  stats: [
    { value: 10, suffix: '+', label: 'Years serving the neighborhood' },
    { value: 40, suffix: '+', label: 'Dishes on the menu' },
    { value: 5000, suffix: '+', label: 'Happy guests every month' },
  ],

  address: {
    line1: '17037 Brookhurst St #5',
    line2: 'Fountain Valley, CA 92708',
  },
  phone: '(714) 968-2222',
  phoneHref: 'tel:+17149682222',

  // Only "closes 10 PM" is confirmed. Fill in real opening times.
  hours: [
    { day: 'Monday', time: 'TBD – 10:00 PM' },
    { day: 'Tuesday', time: 'TBD – 10:00 PM' },
    { day: 'Wednesday', time: 'TBD – 10:00 PM' },
    { day: 'Thursday', time: 'TBD – 10:00 PM' },
    { day: 'Friday', time: 'TBD – 10:00 PM' },
    { day: 'Saturday', time: 'TBD – 10:00 PM' },
    { day: 'Sunday', time: 'TBD – 10:00 PM' },
  ],

  // Placeholder menu — swap in the real dishes and prices.
  menu: [
    {
      category: 'Starters',
      items: [
        { name: 'Crispy Spring Rolls', desc: 'Golden, crunchy and served with house dipping sauce', price: '8.95' },
        { name: 'Garlic Butter Wings', desc: 'Tossed in garlic butter with fresh herbs', price: '11.95' },
        { name: 'Fresh Garden Salad', desc: 'Crisp greens, cucumber, carrot and citrus dressing', price: '7.95' },
      ],
    },
    {
      category: 'Mains',
      items: [
        { name: 'House Special Bowl', desc: 'Our signature bowl, loaded with all the good stuff', price: '15.95' },
        { name: 'Grilled Lemongrass Chicken', desc: 'Char-grilled and served with rice and veggies', price: '14.95' },
        { name: 'Garlic Noodles', desc: 'Buttery, garlicky and impossible to share', price: '12.95' },
        { name: 'Shaking Beef', desc: 'Wok-tossed tender beef with onions and peppers', price: '18.95' },
      ],
    },
    {
      category: 'Drinks',
      items: [
        { name: 'Iced Coffee', desc: 'Strong, sweet and perfectly chilled', price: '5.50' },
        { name: 'Fresh Lemonade', desc: 'Squeezed daily, lightly sweetened', price: '4.95' },
        { name: 'Milk Tea', desc: 'Classic or taro, with boba', price: '5.95' },
      ],
    },
  ],

  // Placeholder photos (Unsplash). Replace with real photos of the restaurant.
  gallery: [
    { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=75', alt: 'A colorful plated dish' },
    { src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=75', alt: 'A warm restaurant interior' },
    { src: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=75', alt: 'A fresh salad bowl' },
    { src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=75', alt: 'A table of shared plates' },
    { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=75', alt: 'Dining room with tables' },
    { src: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=75', alt: 'A healthy veggie bowl' },
  ],

  marquee: ['Made fresh daily', 'Dine in · Take out', 'Open until 10 PM', 'Fountain Valley favorite'],
}

export const mapsQuery = encodeURIComponent(
  `${business.address.line1}, ${business.address.line2}`,
)
export const mapsEmbedUrl = `https://maps.google.com/maps?q=${mapsQuery}&z=16&output=embed`
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`
