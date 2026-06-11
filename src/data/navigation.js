export const mainNav = [
  { label: 'Home', path: '/' },
  { label: 'New Arrivals', path: '/shop/new-arrivals' },
  {
    label: 'Boys',
    path: '/shop/boys',
    mega: {
      blurb: 'Bold fits for everyday adventures.',
      type: 'jacket',
      color: '#5B5FEF',
      links: [
        { label: 'Graphic Tees', path: '/shop/boys?type=tshirt' },
        { label: 'Hoodies & Sweats', path: '/shop/boys?type=hoodie' },
        { label: 'Jackets', path: '/shop/boys?type=jacket' },
        { label: 'Jeans & Joggers', path: '/shop/boys?type=jeans' },
        { label: 'Shorts', path: '/shop/boys?type=shorts' },
        { label: 'Shop All Boys', path: '/shop/boys' },
      ],
    },
  },
  {
    label: 'Girls',
    path: '/shop/girls',
    mega: {
      blurb: 'Trendsetting styles with extra sparkle.',
      type: 'dress',
      color: '#FF4D6D',
      links: [
        { label: 'Dresses', path: '/shop/girls?type=dress' },
        { label: 'Hoodies & Sweats', path: '/shop/girls?type=hoodie' },
        { label: 'Skirts', path: '/shop/girls?type=skirt' },
        { label: 'Tops', path: '/shop/girls?type=tshirt' },
        { label: 'Jeans & Jeggings', path: '/shop/girls?type=jeans' },
        { label: 'Shop All Girls', path: '/shop/girls' },
      ],
    },
  },
  { label: 'Footwear', path: '/shop/footwear' },
  { label: 'Accessories', path: '/shop/accessories' },
  { label: 'Sale', path: '/shop/sale', highlight: true },
]

export const footerNav = {
  shop: [
    { label: 'New Arrivals', path: '/shop/new-arrivals' },
    { label: 'Boys', path: '/shop/boys' },
    { label: 'Girls', path: '/shop/girls' },
    { label: 'Footwear', path: '/shop/footwear' },
    { label: 'Accessories', path: '/shop/accessories' },
    { label: 'Sale', path: '/shop/sale' },
  ],
  help: [
    { label: 'Contact Us', path: '/contact' },
    { label: 'About FW Trend', path: '/about' },
    { label: 'Track Order', path: '/contact' },
    { label: 'Wishlist', path: '/wishlist' },
  ],
  company: [
    { label: 'Our Story', path: '/about' },
    { label: 'Cash on Delivery', path: '/contact' },
    { label: '7-Day Returns', path: '/contact' },
    { label: 'Size Guide', path: '/contact' },
  ],
}
