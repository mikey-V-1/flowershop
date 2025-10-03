const products = [
  {
    id: '1',
    title: 'Bedazzled Orchids & Roses Vase',
    price: '₹1,099',
    category: 'flowers',
    img: '/src/assets/product1.jpg',
    images: ['/src/assets/product1.jpg','/src/assets/hero.jpg','/src/assets/product3.jpg'],
    combos: [
      { id: 'c1', title: 'Option 1', price: '₹1,099', img: '/src/assets/product1.jpg' },
      { id: 'c2', title: 'Option 2', price: '₹1,149', img: '/src/assets/product3.jpg' }
    ],
    description:
      'A beautiful vase arrangement of orchids and roses, perfect for birthdays and special occasions. Freshly hand-arranged and ready to delight.'
  },
  {
    id: '2',
    title: 'Red Velvet Cake',
    price: '₹799',
    category: 'cakes',
    img: '/src/assets/product2.jpg',
    images: ['/src/assets/product2.jpg','/src/assets/product4.jpg'],
    combos: [],
    description:
      'Soft and moist red velvet cake topped with cream cheese frosting — a classic treat to celebrate the moment.'
  },
  {
    id: '3',
    title: 'Personalised Grace Mixed Roses',
    price: '₹949',
    category: 'flowers',
    img: '/src/assets/product3.jpg',
    images: ['/src/assets/product3.jpg','/src/assets/product1.jpg'],
    combos: [
      { id: 'c3', title: 'With Card', price: '₹999', img: '/src/assets/product3.jpg' }
    ],
    description:
      'A charming bouquet of mixed roses with an option to personalise the wrapping or message card.'
  },
  {
    id: '4',
    title: 'Whimsy Brew Mug',
    price: '₹349',
    category: 'personalised',
    img: '/src/assets/product4.jpg',
    images: ['/src/assets/product4.jpg'],
    combos: [],
    description:
      'A quirky ceramic mug for daily joy — perfect as a small, thoughtful gift.'
  }
]

export default products
