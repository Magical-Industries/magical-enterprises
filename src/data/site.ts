export const site = {
  name: 'Magical Enterprises',
  tagline: 'Printed magic for everyday wizards.',
  description:
    'Magical Enterprises designs and manufactures delightful printed products in the USA — from 3D-printed lamps to playful merchandise. Shop our storefronts on Etsy, Shopify, and Redbubble.',
  email: 'info@magical.enterprises',
  url: 'https://magical.enterprises',
  blog: 'https://medium.com/magicalenterprises',
  web3formsKey: '4506f206-de05-408e-adb4-45bc09d872ac',
  social: [
    { name: 'X', href: 'https://x.com/magicalworks', label: 'Follow on X' },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/magical.enterprises',
      label: 'Follow on Instagram',
    },
    {
      name: 'TikTok',
      href: 'https://www.tiktok.com/@magical.enterprises',
      label: 'Follow on TikTok',
    },
  ],
  nav: [
    { name: 'Home', href: '/' },
    { name: 'Stores', href: '/stores/' },
    { name: 'Guides', href: '/guides/' },
    { name: 'About', href: '/about/' },
    { name: 'Contact', href: '/contact/' },
  ],
};

export type Store = {
  id: string;
  name: string;
  shortName: string;
  category: string;
  blurb: string;
  description: string;
  href: string;
  internalHref: string;
  image: string;
  accent: string;
  cta: string;
  products: Product[];
};

export type Product = {
  name: string;
  image: string;
  store: string;
  blurb?: string;
};

export const stores: Store[] = [
  {
    id: 'etsy',
    name: 'Etsy',
    shortName: 'Handcrafted on Etsy',
    category: 'Handcrafted',
    blurb:
      'Personally designed and manufactured pieces — the maker’s bench of Magical Enterprises.',
    description:
      'This store is dedicated to handcrafted items, personally designed and manufactured by the Magical Enterprises team. Shop with the comfort and security of Etsy.',
    href: 'https://www.etsy.com/shop/MagicalIndustries',
    internalHref: '/stores/etsy/',
    image: '/images/stores/etsy.png',
    accent: 'var(--coral)',
    cta: 'Shop on Etsy',
    products: [
      {
        name: 'Pixel Star Lamp',
        image: '/images/products/etsy/star1.png',
        store: 'Etsy',
        blurb: 'A glowing 8-bit star — desk companion for everyday wizards.',
      },
      {
        name: 'Pixel Star Tree Topper',
        image: '/images/products/etsy/star2.png',
        store: 'Etsy',
        blurb: 'Holiday magic in pixel form — lights up the whole room.',
      },
    ],
  },
  {
    id: 'shopify',
    name: 'Shopify',
    shortName: 'Flagship Store',
    category: 'Flagship',
    blurb:
      'Our custom-built home for handcrafted and licensed products — built and stocked by Magical Enterprises.',
    description:
      'A custom-built e-store that showcases handcrafted and licensed products, all manufactured by the Magical Enterprises team.',
    href: 'https://magicalenterprises.shop/',
    internalHref: '/stores/shopify/',
    image: '/images/stores/shopify.png',
    accent: 'var(--gold)',
    cta: 'Visit Flagship Store',
    products: [
      {
        name: 'Low-Poly Reindeer Lamp',
        image: '/images/products/shopify/reindeer-lamp.webp',
        store: 'Shopify',
        blurb: 'Faceted light sculpture with warm amber glow.',
      },
      {
        name: 'Winter Village Table Lamp',
        image: '/images/products/shopify/winter-village-lamp.webp',
        store: 'Shopify',
        blurb: 'A tiny glowing village — architecture meets ambient light.',
      },
    ],
  },
  {
    id: 'redbubble',
    name: 'Redbubble',
    shortName: 'Print & Merch',
    category: 'Merchandise',
    blurb:
      'Customer-favorite designs on apparel, stickers, and more — artwork by Magical Enterprises.',
    description:
      'Customer-favorite designs, featured as merchandise on Redbubble. Designed by the Magical Enterprises team and ready for everyday wear.',
    href: 'https://www.redbubble.com/people/darthoguh/explore?asc=u',
    internalHref: '/stores/redbubble/',
    image: '/images/stores/redbubble.png',
    accent: 'var(--purple-bright)',
    cta: 'Browse on Redbubble',
    products: [
      {
        name: '100 Dollar Bill Design',
        image: '/images/products/redbubble/100dollarbill.png',
        store: 'Redbubble',
        blurb: 'Bold graphic merch with a wink.',
      },
      {
        name: 'Nada puede Malir Sal',
        image: '/images/products/redbubble/nadapuedemalirsal.png',
        store: 'Redbubble',
        blurb: 'Playful lettering that turns heads.',
      },
    ],
  },
];

export const expertise = [
  '3D Printing',
  'CAD Design',
  'Web Development',
  'Electronics',
  'Manufacturing',
  'Brand Creation',
  'Consulting',
];

export const featuredProducts: Product[] = stores.flatMap((s) => s.products);

export const realmClash = {
  name: 'Realm Clash',
  tagline: 'Place. Clash. Capture.',
  category: 'Trading card game',
  blurb:
    'A free-to-play tactical card battle on a 4×4 grid. Place wildlife, clash with directional arrows, chain combos, and win by total health — not just card count.',
  description:
    'Realm Clash is Magical Enterprises’ digital trading card game, designed to pair with our Wildlife Realms collectible cards. Battle friends or the CPU in the browser as a progressive web app.',
  href: 'https://realmclash.magical.enterprises',
  cta: 'Play Realm Clash',
  logo: '/images/realm-clash/logo-mark.png',
  logoFull: '/images/realm-clash/logo.png',
  cards: [
    {
      src: '/images/realm-clash/cards/C02-front-lioness.jpg',
      alt: 'Lioness wildlife trading card',
    },
    {
      src: '/images/realm-clash/cards/C25-front-cheetah.jpg',
      alt: 'Cheetah wildlife trading card',
    },
    {
      src: '/images/realm-clash/cards/C03-front-african-elephant.jpg',
      alt: 'African elephant wildlife trading card',
    },
    {
      src: '/images/realm-clash/cards/C26-front-leopard.jpg',
      alt: 'Leopard wildlife trading card',
    },
  ],
};

export const about = {
  heading: 'Designed and manufactured in the USA.',
  body: 'We are a family business, building our brand from the ground up with a focus on quality products that deliver a delightful experience. We take advantage of several production methods and types of materials to achieve that. We hope you like our products as much as we like making them.',
  magic:
    'We craft our products with a hint of magic so you can enjoy them.',
};
