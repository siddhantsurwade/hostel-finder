export type Gender = 'Boys' | 'Girls' | 'Co-ed'
export type RoomType = 'AC' | 'Non-AC'
export type Sharing = 'Single' | 'Double' | 'Triple' | 'Dorm'

export type Listing = {
  id: string
  name: string
  area: string
  college: string
  distanceKm: number
  price: number
  gender: Gender
  roomType: RoomType
  sharing: Sharing
  rating: number
  reviews: number
  verified: boolean
  amenities: string[]
  images: string[]
  owner: string
  // relative position on the mini-map (0-100)
  mapX: number
  mapY: number
}

export const listings: Listing[] = [
  {
    id: 'nst-01',
    name: 'Aurora Residency',
    area: 'Kothrud',
    college: 'COEP Technological University',
    distanceKm: 0.8,
    price: 8500,
    gender: 'Boys',
    roomType: 'AC',
    sharing: 'Single',
    rating: 4.8,
    reviews: 214,
    verified: true,
    amenities: ['Wi-Fi', 'Laundry', 'CCTV', 'Meals'],
    images: ['/hostels/hostel-1a.png', '/hostels/hostel-1b.png'],
    owner: 'Rajesh Kulkarni',
    mapX: 28,
    mapY: 34,
  },
  {
    id: 'nst-02',
    name: 'The Study Nest',
    area: 'Viman Nagar',
    college: 'Symbiosis International',
    distanceKm: 1.4,
    price: 6200,
    gender: 'Co-ed',
    roomType: 'Non-AC',
    sharing: 'Double',
    rating: 4.5,
    reviews: 156,
    verified: true,
    amenities: ['Wi-Fi', 'Study Room', 'Meals'],
    images: ['/hostels/hostel-2a.png', '/hostels/hostel-2b.png'],
    owner: 'Meera Joshi',
    mapX: 62,
    mapY: 22,
  },
  {
    id: 'nst-03',
    name: 'Elevate Living',
    area: 'Hinjewadi',
    college: 'MIT-WPU',
    distanceKm: 2.1,
    price: 11000,
    gender: 'Boys',
    roomType: 'AC',
    sharing: 'Single',
    rating: 4.9,
    reviews: 302,
    verified: true,
    amenities: ['Wi-Fi', 'Gym', 'AC', 'Housekeeping'],
    images: ['/hostels/hostel-3a.png', '/hostels/hostel-3b.png'],
    owner: 'Amit Deshmukh',
    mapX: 45,
    mapY: 58,
  },
  {
    id: 'nst-04',
    name: 'Bloom Girls Hostel',
    area: 'Karve Nagar',
    college: 'Fergusson College',
    distanceKm: 0.5,
    price: 7400,
    gender: 'Girls',
    roomType: 'Non-AC',
    sharing: 'Triple',
    rating: 4.7,
    reviews: 188,
    verified: true,
    amenities: ['Wi-Fi', 'Warden', 'CCTV', 'Meals'],
    images: ['/hostels/hostel-4a.png', '/hostels/hostel-4b.png'],
    owner: 'Sunita Rao',
    mapX: 18,
    mapY: 68,
  },
  {
    id: 'nst-05',
    name: 'Skyline Suites',
    area: 'Baner',
    college: 'MIT-WPU',
    distanceKm: 3.0,
    price: 12500,
    gender: 'Co-ed',
    roomType: 'AC',
    sharing: 'Single',
    rating: 4.6,
    reviews: 97,
    verified: true,
    amenities: ['Wi-Fi', 'Balcony', 'AC', 'Cafe'],
    images: ['/hostels/hostel-5a.png', '/hostels/hostel-5b.png'],
    owner: 'Vikram Shah',
    mapX: 74,
    mapY: 48,
  },
  {
    id: 'nst-06',
    name: 'BudgetStay Commons',
    area: 'Warje',
    college: 'COEP Technological University',
    distanceKm: 2.6,
    price: 4800,
    gender: 'Boys',
    roomType: 'Non-AC',
    sharing: 'Dorm',
    rating: 4.2,
    reviews: 143,
    verified: false,
    amenities: ['Wi-Fi', 'Lockers', 'Terrace'],
    images: ['/hostels/hostel-6a.png', '/hostels/hostel-6b.png'],
    owner: 'Nikhil Pawar',
    mapX: 52,
    mapY: 80,
  },
]
