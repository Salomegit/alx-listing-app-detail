export const BASE_URL = "https://api.example.com";

export const CURRENT_SYMBOL = "$";
export const DEFAULT_PROPERTY_IMAGE  = "/assets/property images.jpg";

export const NAVIGATION_ITEMS = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },  
]

export const BUTTON_VARIANTS = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700',
  secondary: 'bg-gray-600 text-white hover:bg-gray-700', 
  outline: 'border border-gray-300 text-gray-700 hover:bg-gray-50',
} as const

export const PROPERTY_CATEGORIES = [
  'Entire place',
  'Private room',
  'Hotel room',
  'Shared room'

] as const

console.log(PROPERTY_CATEGORIES)

export const SAMPLE_PROPERTIES = [
  {
    id: '1',
    title: 'Cozy Mountain Cabin',
    price: 120,
    location: 'Aspen, Colorado',
    rating: 4.8,
    image: '/assets/sample-property-1.jpg',
  },
  {
    id: '2', 
    title: 'Modern City Apartment',
    price: 85,
    location: 'New York, NY',
    rating: 4.6,
    image: '/assets/sample-property-2.jpg',
  },   
    {
    id: '3', 
    title: 'Beachfront Bungalow',
    price: 200,
    location: 'Malibu, California',
    rating: 4.9,
    image: '/assets/sample-property-3.jpg',
  },
  {
    id: '4', 
    title: 'Charming Country House',
    price: 150,
    location: 'Nashville, Tennessee',
    rating: 4.7,
    image: '/assets/sample-property-4.jpg',

  },
    {
    id: '5', 
    title: 'Luxury Downtown Condo',
    price: 250,
    location: 'Chicago, Illinois',
    rating: 4.9,
    image: '/assets/sample-property-5.jpg',
    }

]

