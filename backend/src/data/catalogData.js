const catalogData = {
  home: {
    label: 'Home',
    heroTitle: 'Sri vasudha Digitals',
    heroSubtitle: 'Smart electronics, kitchen essentials, and utility appliances for every home.',
    description: 'Explore the latest TVs, audio, mobiles, laptops, and daily-use appliances from trusted brands—backed by easy support and great offers.',
    highlights: [
      'Premium brands and curated bundles',
      'Fast support and service guidance',
      'Seasonal deals and exchange offers'
    ],
    featured: [
      { name: 'Smart LED TV', badge: 'Trending' },
      { name: 'Home Audio', badge: 'Popular' },
      { name: 'Kitchen Appliances', badge: 'Best Value' },
      { name: 'Utility Care', badge: 'New' }
    ]
  },
  'tv-audio': {
    label: 'TV & Audio',
    heroTitle: 'TV & Audio that elevates your entertainment space',
    heroSubtitle: 'Bring immersive sound, crystal visuals, and smart entertainment to every room.',
    description: 'Choose from smart TVs, soundbars, home theatre accessories, and audio gear designed for comfort, style, and streaming convenience.',
    highlights: [
      '4K and smart TV collections',
      'Soundbars and surround audio',
      'Home theatre and speaker bundles'
    ],
    products: [
      { name: 'Smart LED TV', price: 'From ₹18,999', tag: 'Best Seller' },
      { name: 'Soundbar', price: 'From ₹7,499', tag: 'Top Rated' },
      { name: 'Home Theatre Set', price: 'From ₹24,999', tag: 'Bundle' },
      { name: 'Wall Mount Kit', price: 'From ₹1,299', tag: 'Accessory' }
    ]
  },
  'mobiles-wearables': {
    label: 'Mobiles & Wearables',
    heroTitle: 'Mobiles and wearables built for every day',
    heroSubtitle: 'Stay connected with fast devices, secure accessories, and smart wellness wearables.',
    description: 'Discover the latest smartphones, earbuds, smartwatches, and charging essentials for work, entertainment, and travel.',
    highlights: [
      '5G and camera-focused phones',
      'Comfortable wearable fitness tracking',
      'Fast charging and audio accessories'
    ],
    products: [
      { name: 'Flagship Smartphone', price: 'From ₹32,999', tag: 'New' },
      { name: 'Noise-Cancelling Earbuds', price: 'From ₹4,999', tag: 'Popular' },
      { name: 'Smartwatch', price: 'From ₹2,499', tag: 'Lifestyle' },
      { name: 'Portable Power Bank', price: 'From ₹1,699', tag: 'Value' }
    ]
  },
  appliances: {
    label: 'Appliances',
    heroTitle: 'Appliances that make daily living easier',
    heroSubtitle: 'Modern cooling, cleaning, and home-performance products all in one place.',
    description: 'Find efficient refrigerators, air conditioners, washing machines, and other premium home appliances curated for comfort and dependable performance.',
    highlights: [
      'Energy-efficient cooling and storage',
      'Quick cleaning and maintenance options',
      'Reliable home support and installation guidance'
    ],
    products: [
      { name: 'Inverter AC', price: 'From ₹29,999', tag: 'Cooling' },
      { name: 'Double Door Refrigerator', price: 'From ₹25,999', tag: 'Storage' },
      { name: 'Front Load Washing Machine', price: 'From ₹22,999', tag: 'Laundry' },
      { name: 'Water Purifier', price: 'From ₹8,999', tag: 'Utility' }
    ]
  },
  'kitchen-appliances': {
    label: 'Kitchen Appliances',
    heroTitle: 'Kitchen appliances for faster, cleaner cooking',
    heroSubtitle: 'Upgrade your kitchen with modern appliances that save time and effort.',
    description: 'From mixers and air fryers to induction cooktops and microwave ovens, find practical kitchen tools for everyday use.',
    highlights: [
      'Easy-to-clean cooking solutions',
      'Compact options for modern kitchens',
      'Healthy meal prep and time-saving tools'
    ],
    products: [
      { name: 'Mixer Grinder', price: 'From ₹2,999', tag: 'Cook Prep' },
      { name: 'Air Fryer', price: 'From ₹6,999', tag: 'Healthy' },
      { name: 'Induction Cooktop', price: 'From ₹2,499', tag: 'Fast Heat' },
      { name: 'Microwave Oven', price: 'From ₹7,999', tag: 'Convenience' }
    ]
  },
  'utility-appliances': {
    label: 'Utility Appliances',
    heroTitle: 'Utility appliances for smarter home care',
    heroSubtitle: 'Simplify chores and improve comfort with practical home-care products.',
    description: 'Browse vacuum cleaners, steam irons, room heaters, and other utility products crafted for reliable daily use.',
    highlights: [
      'Easy-clean and low-maintenance devices',
      'Helpful for preserving comfort and hygiene',
      'Portable options for small homes'
    ],
    products: [
      { name: 'Vacuum Cleaner', price: 'From ₹3,699', tag: 'Cleaning' },
      { name: 'Steam Iron', price: 'From ₹1,899', tag: 'Care' },
      { name: 'Room Heater', price: 'From ₹2,299', tag: 'Warmth' },
      { name: 'Dry Iron', price: 'From ₹1,499', tag: 'Essential' }
    ]
  },
  laptops: {
    label: 'Laptops',
    heroTitle: 'Laptops for work, study, and creative play',
    heroSubtitle: 'Choose from high-performance, lightweight, and everyday productivity laptops.',
    description: 'Explore student laptops, creator machines, and business-friendly devices with excellent battery life and dependable performance.',
    highlights: [
      'Performance for coding and office work',
      'Lightweight designs for portability',
      'Stylish options for students and professionals'
    ],
    products: [
      { name: 'Student Laptop', price: 'From ₹38,999', tag: 'Everyday' },
      { name: 'Creator Laptop', price: 'From ₹79,999', tag: 'Design' },
      { name: 'Business Laptop', price: 'From ₹45,999', tag: 'Productive' },
      { name: 'Portable Charger', price: 'From ₹1,999', tag: 'Travel Ready' }
    ]
  },
  accessories: {
    label: 'Accessories',
    heroTitle: 'Accessories that complete your setup',
    heroSubtitle: 'Find the add-ons that improve charging, protection, and everyday convenience.',
    description: 'Pick from premium cables, cases, chargers, and protection kits designed to support your devices and travel needs.',
    highlights: [
      'Device protection and travel helpers',
      'Reliable charging solutions',
      'Stylish add-ons for every setup'
    ],
    products: [
      { name: 'USB-C Charger', price: 'From ₹799', tag: 'Fast Charge' },
      { name: 'Phone Case', price: 'From ₹499', tag: 'Protection' },
      { name: 'Screen Guard', price: 'From ₹299', tag: 'Clear View' },
      { name: 'Travel Pouch', price: 'From ₹699', tag: 'Organize' }
    ]
  },
  offers: {
    label: 'Offers',
    heroTitle: 'Seasonal offers and special deals',
    heroSubtitle: 'Save more with bundle deals, exchange bonuses, and limited-time discounts.',
    description: 'Check the latest promotions across TVs, mobiles, home appliances, and accessories to get the best value on your next purchase.',
    highlights: [
      'Exchange bonuses on select electronics',
      'Bundle offers for home setups',
      'Limited-time festive price drops'
    ],
    products: [
      { name: 'Bundle Deal: TV + Soundbar', price: 'Save up to ₹5,000', tag: 'Weekend Offer' },
      { name: 'Exchange Bonus', price: '₹2,000 to ₹6,000', tag: 'Limited' },
      { name: 'No-Cost EMI', price: 'Available on all categories', tag: 'Finance' },
      { name: 'Festive Clearance', price: 'Up to 30% off', tag: 'Today' }
    ]
  }
}

const topOffers = [
  { title: 'TV & Audio Fest', description: 'Save on smart TVs, soundbars, and home theatre bundles.' },
  { title: 'Mobile Upgrade', description: 'Exchange old devices and get more value on your next smartphone.' },
  { title: 'Kitchen Essentials', description: 'Special discounts on mixer grinders, air fryers, and cookware aids.' }
]

module.exports = { catalogData, topOffers }
