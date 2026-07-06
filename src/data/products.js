import aestheticImage from '../assets/images/aestetic.png';
import casualImage from '../assets/images/casual.webp';
import sportsImage from '../assets/images/sports.png';
import summerImage from '../assets/images/summer.png';

import bottle1Image from '../assets/images/b1.png';
import bottle2Image from '../assets/images/b2.webp';
import bottle3Image from '../assets/images/b3.webp';
import bottle4Image from '../assets/images/b4.webp';
import bottle5Image from '../assets/images/b5.png';
import bottle6Image from '../assets/images/b6.webp';
import bottle7Image from '../assets/images/b7.webp';
import bottle8Image from '../assets/images/b8.png';
import bottle9Image from '../assets/images/b9.png';
import bottle10Image from '../assets/images/b10.webp';
import bottle11Image from '../assets/images/b11.png';
import bottle12Image from '../assets/images/b12.webp';

export const categories = [
  {
    name: 'Sports Hydration',
    caption: 'Built for training, games, and fast refills.',
    image: sportsImage,
    imageAlt: 'A collection of sporting equipment representing sports hydration',
  },
  {
    name: 'Casual Hydration',
    caption: 'Simple everyday bottles for school and work.',
    image: casualImage,
    imageAlt: 'A blue couch representing relaxed everyday hydration',
  },
  {
    name: 'Summer Hydration',
    caption: 'Insulated options for long, hot days.',
    image: summerImage,
    imageAlt: 'A sunny beach scene representing summer hydration',
  },
  {
    name: 'Aesthetic Hydration',
    caption: 'Statement bottles with clean finishes.',
    image: aestheticImage,
    imageAlt: 'Decorative rose artwork representing aesthetic hydration',
  },
];

export const brands = [
  'Water-Drink',
  'The Hydration Foundation',
  'Drinky-Drinks',
];

export const colors = ['Black', 'Blue', 'Red', 'White', 'Grey', 'Green'];

export const sizes = ['12 oz', '16 oz', '500 mL', '1213 mL', '1 st (stone)'];

export const products = [
  {
    id: 1,
    name: 'Hydration Device V.12',
    brand: 'Water-Drink',
    category: 'Sports Hydration',
    price: 78,
    color: 'Grey',
    size: '1213 mL',
    rating: 4.9,
    badge: '20% OFF',
    featured: true,
    image: bottle1Image,
    imageAlt: 'Silver insulated Hydration Device V.12 water bottle',
    description:
      'The latest in hydration technology. Double-wall insulation keeps water cold through demanding practices.',
  },
  {
    id: 2,
    name: 'Sprint Sip 500',
    brand: 'The Hydration Foundation',
    category: 'Sports Hydration',
    price: 44,
    color: 'Grey',
    size: '500 mL',
    rating: 4.8,
    featured: true,
    image: bottle2Image,
    imageAlt: 'Silver Sprint Sip 500 bottle with a carry loop',
    description:
      'A lightweight squeeze bottle with a fast-flow cap for quick sideline hydration.',
  },
  {
    id: 3,
    name: 'Court Cooler 16',
    brand: 'Drinky-Drinks',
    category: 'Sports Hydration',
    price: 52,
    color: 'Grey',
    size: '16 oz',
    rating: 4.7,
    image: bottle3Image,
    imageAlt: 'Compact silver Court Cooler 16 bottle',
    description:
      'A durable bottle with a textured grip that stays secure during drills and travel.',
  },
  {
    id: 4,
    name: 'Daily Drip',
    brand: 'Water-Drink',
    category: 'Casual Hydration',
    price: 29,
    color: 'Grey',
    size: '12 oz',
    rating: 4.6,
    featured: true,
    image: bottle4Image,
    imageAlt: 'Tall silver Daily Drip bottle with a screw cap',
    description:
      'A compact everyday bottle with a simple twist lid and a clean, minimal shape.',
  },
  {
    id: 5,
    name: 'Campus Carry',
    brand: 'The Hydration Foundation',
    category: 'Casual Hydration',
    price: 36,
    color: 'Grey',
    size: '16 oz',
    rating: 4.5,
    image: bottle5Image,
    imageAlt: 'Silver Campus Carry bottle with a wrist strap',
    description:
      'Sized for backpacks and cup holders, with a wide opening that makes cleaning easy.',
  },
  {
    id: 6,
    name: 'Desk Drop 500',
    brand: 'Drinky-Drinks',
    category: 'Casual Hydration',
    price: 34,
    color: 'Red',
    size: '500 mL',
    rating: 4.7,
    image: bottle6Image,
    imageAlt: 'Red Desk Drop 500 bottle with a black sports lid',
    description:
      'A quiet soft-touch base and leak-resistant lid make this an easy desk companion.',
  },
  {
    id: 7,
    name: 'Heatwave Shield',
    brand: 'Water-Drink',
    category: 'Summer Hydration',
    price: 92,
    color: 'Grey',
    size: '1213 mL',
    rating: 5,
    badge: 'BEST SELLER',
    featured: true,
    image: bottle7Image,
    imageAlt: 'Silver Heatwave Shield bottle with a bright yellow carry lid',
    description:
      'High-capacity insulated hydration designed to keep drinks cold on the hottest days.',
  },
  {
    id: 8,
    name: 'Poolside Pour',
    brand: 'Drinky-Drinks',
    category: 'Summer Hydration',
    price: 61,
    color: 'Green',
    size: '16 oz',
    rating: 4.6,
    image: bottle8Image,
    imageAlt: 'Green Poolside Pour insulated bottle',
    description:
      'A bright, easy-grip bottle with a covered straw and splash-resistant lid.',
  },
  {
    id: 9,
    name: 'Trail Tank',
    brand: 'The Hydration Foundation',
    category: 'Summer Hydration',
    price: 119,
    color: 'Black',
    size: '1 st (stone)',
    rating: 4.9,
    image: bottle9Image,
    imageAlt: 'Black Trail Tank insulated bottle',
    description:
      'An oversized, rugged hydration tank for long outdoor days and team events.',
  },
  {
    id: 10,
    name: 'Monochrome Flow',
    brand: 'Water-Drink',
    category: 'Aesthetic Hydration',
    price: 68,
    color: 'Blue',
    size: '500 mL',
    rating: 4.8,
    image: bottle10Image,
    imageAlt: 'Pair of blue Monochrome Flow bottles with sports lids',
    description:
      'A clean bottle with minimal branding and a streamlined silhouette.',
  },
  {
    id: 11,
    name: 'Electric Blue Drop',
    brand: 'Drinky-Drinks',
    category: 'Aesthetic Hydration',
    price: 73,
    color: 'White',
    size: '16 oz',
    rating: 4.7,
    badge: 'NEW',
    image: bottle11Image,
    imageAlt: 'Silver sculpted bottle with a removable cap and carrying strap',
    description:
      'A polished finish, soft-carry strap, and narrow profile designed to stand out.',
  },
  {
    id: 12,
    name: 'Redline Flask',
    brand: 'The Hydration Foundation',
    category: 'Aesthetic Hydration',
    price: 82,
    color: 'Grey',
    size: '12 oz',
    rating: 4.9,
    image: bottle12Image,
    imageAlt: 'Large silver Redline Flask bottle with a black carry handle',
    description:
      'A compact statement bottle with a polished cap and insulated steel body.',
  },
];
