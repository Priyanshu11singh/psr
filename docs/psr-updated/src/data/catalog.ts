import singleBurnerImg from '../assets/product/single-burner.webp';
import doubleBurnerImg from '../assets/product/double-burner.webp';
import threeBurnerImg from '../assets/product/3burner.webp';
import burnerRangeImg from '../assets/product/burner-range.webp';
import chineseImg from '../assets/product/chinese.webp';
import chapattiImg from '../assets/product/chapatti.webp';
import griddlePlateImg from '../assets/product/griddle-plate.webp';
import doubleDeepFatFryerImg from '../assets/product/double-deep-fat fryer.webp';
import salamanderImg from '../assets/product/salamander.webp';
import hotDogTrolleyImg from '../assets/product/hot-dog-trolley.webp';
import masalaTrolleyImg from '../assets/product/masala.webp';
import platformTrolleyImg from '../assets/product/platform-trolley20200415421.webp';
import bussingCartImg from '../assets/product/bussing-cart20200415425.webp';
import teaServiceTrolleyImg from '../assets/product/tea-service-trolley20200415430.webp';
import luggageTrolleyImg from '../assets/product/luggage-trolley20200415435.webp';
import gnPanTrolleyImg from '../assets/product/gn-pan-trolley20200415450.webp';
import plateRack1Img from '../assets/product/plate-rack120200415455.webp';
import trayRackTrolleyImg from '../assets/product/tray-rack-trolley20200415457.webp';
import cleanDishRackImg from '../assets/product/clean-dish-rack20200415501.webp';
import aluminumRackImg from '../assets/product/aluminum-rack20200415505.webp';
import potRackImg from '../assets/product/pot-rack20200415509.webp';
import vegetableRackImg from '../assets/product/vegetable-rack20200415511.webp';
import plateRack2Img from '../assets/product/plate-rack20200415519.webp';
import storageRackImg from '../assets/product/storage-rack20200415525.webp';
import islandSuitesSideAImg from '../assets/product/island-suites-side-a.jpg';
import islandSuitesSideBImg from '../assets/product/island-suites-side-b.jpg';
import islandSuitesNewSideAImg from '../assets/product/island-suites-new-side-a.jpg';
import islandSuitesNewSideBImg from '../assets/product/island-suites-new-side-b.jpg';

export const categories = [
  { label: "Cooking Equipment", href: "/products/cooking" },
  { label: "Refrigeration Equipment", href: "/products/refrigeration" },
  { label: "Table & Sinks", href: "/products/table-sinks" },
  { label: "Trolley & Racks", href: "/products/trolley-racks" },
  { label: "Display Cabinets", href: "/products/display-cabinets" },
  { label: "Preparation Equipment", href: "/products/preparation" },
  { label: "Island Kitchen", href: "/products/island-kitchen" },
  { label: "Exhaust Equipment", href: "/products/exhaust" },
  { label: "Imported Products", href: "/products/imported" },
];

export const cookingProducts = [
  { name: 'Single Burner', image: singleBurnerImg },
  { name: 'Double Burner', image: doubleBurnerImg },
  { name: '3 Burner Range', image: threeBurnerImg },
  { name: '4 Burner Range With Oven', image: burnerRangeImg },
  { name: 'Chinese Range', image: chineseImg },
  { name: 'Chapatti Plate With Puffer', image: chapattiImg },
  { name: 'Griddle Plate', image: griddlePlateImg },
  { name: 'Double Deep Fat Fryer', image: doubleDeepFatFryerImg },
  { name: 'Salamander', image: salamanderImg },
];

export const trolleyRacksProducts = [
  { name: 'Hot Dog Trolley', image: hotDogTrolleyImg },
  { name: 'Masala Trolley', image: masalaTrolleyImg },
  { name: 'Platform Trolley', image: platformTrolleyImg },
  { name: 'Bussing Cart', image: bussingCartImg },
  { name: 'Tea Service Trolley', image: teaServiceTrolleyImg },
  { name: 'Luggage Trolley', image: luggageTrolleyImg },
  { name: 'GN Pan Trolley', image: gnPanTrolleyImg },
  { name: 'Plate Rack', image: plateRack1Img },
  { name: 'Tray Rack Trolley', image: trayRackTrolleyImg },
  { name: 'Clean Dish Rack', image: cleanDishRackImg },
  { name: 'Aluminium Rack', image: aluminumRackImg },
  { name: 'Pot Rack', image: potRackImg },
  { name: 'Vegetable Rack', image: vegetableRackImg },
  { name: 'Plate Rack', image: plateRack2Img },
  { name: 'Storage Rack', image: storageRackImg },
];

export const islandKitchenProducts = [
  { name: 'Island Suites Side-A', image: islandSuitesSideAImg },
  { name: 'Island Suites Side-B', image: islandSuitesSideBImg },
  { name: 'Island Suites New Series Side-A', image: islandSuitesNewSideAImg },
  { name: 'Island Suites New Series Side-B', image: islandSuitesNewSideBImg },
];


export const slugify = (name: string) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export const productsByCategory: Record<string, { name: string; image: string }[]> = {
  cooking: cookingProducts,
  'trolley-racks': trolleyRacksProducts,
  'island-kitchen': islandKitchenProducts,
};

export const findProduct = (category: string | undefined, slug: string | undefined) =>
  (productsByCategory[category ?? ''] ?? []).find((p) => slugify(p.name) === slug);
