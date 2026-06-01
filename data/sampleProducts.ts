export interface ISampleVariant {
  _id: string;
  variantName: string;
  unit: string;
  price: number;
  discountPrice?: number;
  stock: number;
  isAvailable: boolean;
}

export interface ISampleProduct {
  _id: string;
  name: string;
  slug: string;
  description: string;
  brand: {
    _id: string;
    name: string;
  };
  category: {
    _id: string;
    name: string;
  };
  images: string[];
  variants: ISampleVariant[];
  price: number;
  discountPrice?: number;
  stock: number;
  unit: string;
  isAvailable: boolean;
  isFeatured: boolean;
  tags: string[];
}

export const sampleCategories = [
  { _id: 'cat_chips', name: 'Chips & Namkeen', image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=200&q=80' },
  { _id: 'cat_biscuits', name: 'Biscuits & Cookies', image: 'https://images.unsplash.com/photo-1558961309-dbdf71799f54?auto=format&fit=crop&w=200&q=80' },
  { _id: 'cat_dairy', name: 'Dairy & Milk', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=200&q=80' },
  { _id: 'cat_drinks', name: 'Soft Drinks & Juices', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=200&q=80' },
  { _id: 'cat_instant', name: 'Instant Food', image: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=200&q=80' },
];

export const sampleBrands = [
  { _id: 'brand_lays', name: 'Lays' },
  { _id: 'brand_kurkure', name: 'Kurkure' },
  { _id: 'brand_parle', name: 'Parle' },
  { _id: 'brand_oreo', name: 'Oreo' },
  { _id: 'brand_amul', name: 'Amul' },
  { _id: 'brand_coke', name: 'Coca Cola' },
  { _id: 'brand_maggi', name: 'Maggi' },
  { _id: 'brand_haldiram', name: 'Haldirams' },
  { _id: 'brand_cadbury', name: 'Cadbury' },
  { _id: 'brand_real', name: 'Real' },
];

export const sampleProducts: ISampleProduct[] = [
  {
    _id: 'prod_lays_classic',
    name: 'Lays Classic Salted Chips',
    slug: 'lays-classic-salted-chips',
    description: 'Enjoy the classic taste of crispy, golden potato chips. Made from high-quality potatoes, salted to perfection.',
    brand: { _id: 'brand_lays', name: 'Lays' },
    category: { _id: 'cat_chips', name: 'Chips & Namkeen' },
    images: [
      'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1613919189190-c36f2f8a32d1?auto=format&fit=crop&w=600&q=80'
    ],
    variants: [
      { _id: 'var_lays_s', variantName: 'Small Pack', unit: '30g', price: 10, discountPrice: 10, stock: 50, isAvailable: true },
      { _id: 'var_lays_m', variantName: 'Medium Pack', unit: '50g', price: 20, discountPrice: 18, stock: 45, isAvailable: true },
      { _id: 'var_lays_l', variantName: 'Party Pack', unit: '90g', price: 40, discountPrice: 35, stock: 30, isAvailable: true }
    ],
    price: 20,
    discountPrice: 18,
    stock: 45,
    unit: '50g',
    isAvailable: true,
    isFeatured: true,
    tags: ['chips', 'salted', 'lays', 'snacks']
  },
  {
    _id: 'prod_kurkure_masala',
    name: 'Kurkure Masala Munch',
    slug: 'kurkure-masala-munch',
    description: 'A spicy and crunchy puff snack, bursting with the authentic flavor of Indian spices. Perfect with your evening tea.',
    brand: { _id: 'brand_kurkure', name: 'Kurkure' },
    category: { _id: 'cat_chips', name: 'Chips & Namkeen' },
    images: [
      'https://images.unsplash.com/photo-1600952841320-db92ec4047ca?auto=format&fit=crop&w=600&q=80'
    ],
    variants: [
      { _id: 'var_kurk_s', variantName: 'Small', unit: '35g', price: 10, stock: 100, isAvailable: true },
      { _id: 'var_kurk_m', variantName: 'Medium', unit: '80g', price: 20, discountPrice: 19, stock: 80, isAvailable: true }
    ],
    price: 20,
    discountPrice: 19,
    stock: 80,
    unit: '80g',
    isAvailable: true,
    isFeatured: true,
    tags: ['snacks', 'spicy', 'namkeen', 'kurkure']
  },
  {
    _id: 'prod_parle_g',
    name: 'Parle-G Gold Biscuits',
    slug: 'parle-g-gold-biscuits',
    description: 'The beloved glucose biscuit of India. Packed with the goodness of milk and wheat, satisfying tea-time cravings since generations.',
    brand: { _id: 'brand_parle', name: 'Parle' },
    category: { _id: 'cat_biscuits', name: 'Biscuits & Cookies' },
    images: [
      'https://images.unsplash.com/photo-1558961309-dbdf71799f54?auto=format&fit=crop&w=600&q=80'
    ],
    variants: [
      { _id: 'var_parle_g', variantName: 'Standard Box', unit: '200g', price: 15, discountPrice: 13, stock: 150, isAvailable: true }
    ],
    price: 15,
    discountPrice: 13,
    stock: 150,
    unit: '200g',
    isAvailable: true,
    isFeatured: true,
    tags: ['biscuits', 'cookies', 'parle', 'tea-time']
  },
  {
    _id: 'prod_oreo_chocolate',
    name: 'Oreo Chocolate Sandwich Cookies',
    slug: 'oreo-chocolate-sandwich-cookies',
    description: 'Crispy chocolate wafers with rich, sweet vanilla cream filling. Twist, Lick, and Dunk!',
    brand: { _id: 'brand_oreo', name: 'Oreo' },
    category: { _id: 'cat_biscuits', name: 'Biscuits & Cookies' },
    images: [
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80'
    ],
    variants: [
      { _id: 'var_oreo_s', variantName: 'Small Pack', unit: '120g', price: 30, discountPrice: 28, stock: 60, isAvailable: true },
      { _id: 'var_oreo_l', variantName: 'Family Pack', unit: '300g', price: 80, discountPrice: 70, stock: 40, isAvailable: true }
    ],
    price: 30,
    discountPrice: 28,
    stock: 60,
    unit: '120g',
    isAvailable: true,
    isFeatured: false,
    tags: ['oreo', 'biscuits', 'cookies', 'chocolate']
  },
  {
    _id: 'prod_amul_taaza',
    name: 'Amul Taaza Toned Milk',
    slug: 'amul-taaza-toned-milk',
    description: 'Fresh and pure toned milk from the cooperative dairies of Amul. Pasteurized and homogenized for high quality and freshness.',
    brand: { _id: 'brand_amul', name: 'Amul' },
    category: { _id: 'cat_dairy', name: 'Dairy & Milk' },
    images: [
      'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80'
    ],
    variants: [
      { _id: 'var_amul_1l', variantName: '1 Litre Tetrapack', unit: '1L', price: 74, discountPrice: 70, stock: 35, isAvailable: true },
      { _id: 'var_amul_500m', variantName: '500ml Pack', unit: '500ml', price: 38, stock: 40, isAvailable: true }
    ],
    price: 74,
    discountPrice: 70,
    stock: 35,
    unit: '1L',
    isAvailable: true,
    isFeatured: true,
    tags: ['milk', 'dairy', 'amul', 'fresh']
  },
  {
    _id: 'prod_coke_original',
    name: 'Coca Cola Soft Drink',
    slug: 'coca-cola-soft-drink',
    description: 'The original refreshing, sparkling cola beverage. Enjoy ice-cold with meals or when hosting friends.',
    brand: { _id: 'brand_coke', name: 'Coca Cola' },
    category: { _id: 'cat_drinks', name: 'Soft Drinks & Juices' },
    images: [
      'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80'
    ],
    variants: [
      { _id: 'var_coke_can', variantName: 'Can', unit: '300ml', price: 40, stock: 120, isAvailable: true },
      { _id: 'var_coke_750', variantName: 'Bottle Medium', unit: '750ml', price: 50, discountPrice: 45, stock: 80, isAvailable: true },
      { _id: 'var_coke_2l', variantName: 'Party Size', unit: '2L', price: 100, discountPrice: 90, stock: 40, isAvailable: true }
    ],
    price: 50,
    discountPrice: 45,
    stock: 80,
    unit: '750ml',
    isAvailable: true,
    isFeatured: true,
    tags: ['drinks', 'cola', 'soda', 'coke']
  },
  {
    _id: 'prod_maggi_noodles',
    name: 'Maggi 2-Minute Masala Noodles',
    slug: 'maggi-2-minute-masala-noodles',
    description: 'India\'s most loved instant noodles, enriched with iron. Hot, delicious, and ready in just 2 minutes.',
    brand: { _id: 'brand_maggi', name: 'Maggi' },
    category: { _id: 'cat_instant', name: 'Instant Food' },
    images: [
      'https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=600&q=80'
    ],
    variants: [
      { _id: 'var_maggi_single', variantName: 'Single Pack', unit: '70g', price: 14, stock: 200, isAvailable: true },
      { _id: 'var_maggi_4pack', variantName: '4-in-1 Pack', unit: '280g', price: 56, discountPrice: 52, stock: 100, isAvailable: true }
    ],
    price: 56,
    discountPrice: 52,
    stock: 100,
    unit: '280g',
    isAvailable: true,
    isFeatured: true,
    tags: ['instant', 'noodles', 'maggi', 'quick']
  },
  {
    _id: 'prod_haldiram_bhujia',
    name: 'Haldirams Aloo Bhujia',
    slug: 'haldirams-aloo-bhujia',
    description: 'Crispy, crunchy spiced potato and moth bean flour noodles. An all-time favorite Indian savory namkeen snack.',
    brand: { _id: 'brand_haldiram', name: 'Haldirams' },
    category: { _id: 'cat_chips', name: 'Chips & Namkeen' },
    images: [
      'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=600&q=80'
    ],
    variants: [
      { _id: 'var_haldiram_150', variantName: 'Medium', unit: '150g', price: 35, discountPrice: 33, stock: 80, isAvailable: true },
      { _id: 'var_haldiram_350', variantName: 'Large Pack', unit: '350g', price: 75, discountPrice: 70, stock: 50, isAvailable: true }
    ],
    price: 35,
    discountPrice: 33,
    stock: 80,
    unit: '150g',
    isAvailable: true,
    isFeatured: false,
    tags: ['snacks', 'namkeen', 'aloo bhujia', 'haldirams']
  },
  {
    _id: 'prod_cadbury_silk',
    name: 'Cadbury Dairy Milk Silk',
    slug: 'cadbury-dairy-milk-silk',
    description: 'Indulge in the smooth, creamy taste of milk chocolate. Silk is milkier, smoother, and melts beautifully in your mouth.',
    brand: { _id: 'brand_cadbury', name: 'Cadbury' },
    category: { _id: 'cat_biscuits', name: 'Biscuits & Cookies' }, // categorized loosely for quick snack listing
    images: [
      'https://images.unsplash.com/photo-1548907040-4d42b52125ca?auto=format&fit=crop&w=600&q=80'
    ],
    variants: [
      { _id: 'var_silk_s', variantName: 'Regular', unit: '60g', price: 80, stock: 50, isAvailable: true },
      { _id: 'var_silk_l', variantName: 'Bigger Treat', unit: '150g', price: 175, discountPrice: 160, stock: 30, isAvailable: true }
    ],
    price: 80,
    stock: 50,
    unit: '60g',
    isAvailable: true,
    isFeatured: true,
    tags: ['chocolate', 'candy', 'silk', 'cadbury', 'sweet']
  },
  {
    _id: 'prod_real_mixed',
    name: 'Real Fruit Power Mixed Fruit Juice',
    slug: 'real-fruit-power-mixed-fruit-juice',
    description: 'Made from the delicious blend of healthy fruits like apples, oranges, guavas, pineapples, and more. Rich in Vitamin C.',
    brand: { _id: 'brand_real', name: 'Real' },
    category: { _id: 'cat_drinks', name: 'Soft Drinks & Juices' },
    images: [
      'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=600&q=80'
    ],
    variants: [
      { _id: 'var_real_1l', variantName: '1 Litre pack', unit: '1L', price: 120, discountPrice: 110, stock: 40, isAvailable: true }
    ],
    price: 120,
    discountPrice: 110,
    stock: 40,
    unit: '1L',
    isAvailable: true,
    isFeatured: false,
    tags: ['juice', 'fruit', 'drinks', 'real']
  }
];
