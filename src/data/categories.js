export const categories = [
  {
    id: 'boys',
    name: 'Boys',
    tagline: 'Street-ready fits for little legends',
    type: 'jacket',
    color: '#5B5FEF',
  },
  {
    id: 'girls',
    name: 'Girls',
    tagline: 'Trendsetting styles, tonnes of sparkle',
    type: 'dress',
    color: '#FF4D6D',
  },
  {
    id: 'new-arrivals',
    name: 'New Arrivals',
    tagline: 'Fresh drops, every single week',
    type: 'hoodie',
    color: '#1FCBA3',
  },
  {
    id: 'footwear',
    name: 'Footwear',
    tagline: 'Step out in serious style',
    type: 'sneakers',
    color: '#FFB627',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    tagline: 'Caps, bags & finishing touches',
    type: 'cap',
    color: '#5B5FEF',
  },
  {
    id: 'sale',
    name: 'Sale',
    tagline: 'Big style, smaller price tags',
    type: 'jeans',
    color: '#FF4D6D',
  },
]

export const getCategoryById = (id) => categories.find((c) => c.id === id)
