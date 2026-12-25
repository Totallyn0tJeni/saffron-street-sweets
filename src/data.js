// All business details live here, so the site can be reused for a real client
// by changing this one file. Everything below is made up for a sample site.

export const business = {
  name: 'Saffron Street Sweets',
  tagline: 'Fresh sweets and snacks, made every morning in Brampton',
  address: '100 Sample Street, Brampton, Ontario',
  phone: '905-555-0142',
  phoneLink: 'tel:+19055550142',
  email: 'hello@example.com',
  hours: [
    { days: 'Monday', time: 'Closed' },
    { days: 'Tuesday to Friday', time: '10 in the morning to 8 at night' },
    { days: 'Saturday', time: '9 in the morning to 9 at night' },
    { days: 'Sunday', time: '9 in the morning to 6 in the evening' },
  ],
}

export const pages = [
  { path: '/', label: 'Home' },
  { path: '/menu', label: 'Menu' },
  { path: '/orders', label: 'Party and festival orders' },
  { path: '/about', label: 'About us' },
  { path: '/visit', label: 'Visit us' },
]

// Prices are sample prices in Canadian dollars.
export const menu = [
  {
    category: 'Milk sweets',
    note: 'Sold by the pound. Mix any three in one box.',
    art: 'katli',
    items: [
      { name: 'Kaju katli', desc: 'Cashew fudge diamonds with a thin silver finish', price: '$14.99 a pound' },
      { name: 'Kesar peda', desc: 'Soft milk rounds with saffron and cardamom', price: '$12.99 a pound' },
      { name: 'Milk cake', desc: 'Slow-cooked milk, grainy and caramel sweet', price: '$11.99 a pound' },
      { name: 'Barfi trio', desc: 'Plain, pistachio and coconut squares', price: '$12.49 a pound' },
    ],
  },
  {
    category: 'Syrup sweets',
    note: 'Packed in sealed tubs, best within three days.',
    art: 'jamun',
    items: [
      { name: 'Gulab jamun', desc: 'Warm milk dumplings in rose syrup', price: '$8.99 for 12' },
      { name: 'Rasmalai', desc: 'Soft cheese patties in saffron milk', price: '$10.99 for 8' },
      { name: 'Jalebi', desc: 'Crisp spirals fried to order on weekends', price: '$7.99 a pound' },
    ],
  },
  {
    category: 'Ladoos',
    note: 'Popular for weddings, new babies and puja.',
    art: 'ladoo',
    items: [
      { name: 'Motichoor ladoo', desc: 'Tiny pearls of gram flour, pressed by hand', price: '$10.99 a pound' },
      { name: 'Besan ladoo', desc: 'Roasted gram flour with ghee and nuts', price: '$11.49 a pound' },
      { name: 'Coconut ladoo', desc: 'Fresh coconut and condensed milk', price: '$10.49 a pound' },
    ],
  },
  {
    category: 'Snacks',
    note: 'Made fresh at noon every day.',
    art: 'samosa',
    items: [
      { name: 'Samosa', desc: 'Potato and pea filling, with mint and tamarind chutney', price: '$1.49 each' },
      { name: 'Khaman dhokla', desc: 'Steamed gram flour squares with mustard seed', price: '$6.99 a tray' },
      { name: 'Kachori', desc: 'Flaky pastry with spiced lentil filling', price: '$1.99 each' },
      { name: 'Mixed namkeen', desc: 'Crunchy savoury mix to take home', price: '$5.99 a bag' },
    ],
  },
]

export const occasions = [
  { title: 'Diwali', text: 'Gift boxes in three sizes. Pre-order two weeks ahead.' },
  { title: 'Eid', text: 'Sheer khurma kits and mixed sweet trays.' },
  { title: 'Weddings', text: 'Ladoo boxes with your names on the label.' },
  { title: 'Birthdays and office parties', text: 'Snack trays for 10 to 100 people.' },
]
