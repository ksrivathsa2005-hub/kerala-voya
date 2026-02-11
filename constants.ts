
import { ItineraryDay } from './types';

export const TRIP_INFO = {
  title: 'Kerala Family Trip',
  subtitle: "God's Own Country",
  dates: '29 April – 4 May',
  totalDays: 6,
  totalDistance: '~500 km',
};

export const ITINERARY: ItineraryDay[] = [
  {
    id: 'day-0',
    dayNumber: 0,
    date: '29 April',
    dayLabel: 'Tuesday',
    title: 'Ernakulam & Fort Kochi',
    tagline: 'Where History Meets the Sea',
    description:
      'Arrival at Ernakulam in the morning. Transfer to Fort Kochi and check-in. Afternoon visit to the Water Metro — India\'s first water metro system. Evening heritage walk at Fort Kochi including the iconic Chinese Fishing Nets and a stunning beach sunset. Relaxed dinner and overnight stay at Fort Kochi.',
    image:
      'https://cdn.londonerinsydney.com/wp-content/uploads/2018/04/12180006/Kochi-12.jpg?strip=all',
    location: 'Fort Kochi',
    overnight: 'Fort Kochi',
    activities: [
      { time: 'Morning', title: 'Arrival at Ernakulam', description: 'Reach Ernakulam and transfer to Fort Kochi. Check-in to hotel and freshen up.', icon: '🚂' },
      { time: 'Afternoon', title: 'Water Metro Experience', description: "Ride the Kochi Water Metro — India's first water metro system across the backwaters.", icon: '🚢' },
      { time: 'Evening', title: 'Heritage Walk & Sunset', description: 'Walk through Fort Kochi — Chinese Fishing Nets, St. Francis Church, and golden beach sunset.', icon: '🌅' },
      { time: 'Night', title: 'Kerala Dinner', description: 'Authentic Malabari seafood dinner at a heritage cafe. Rest at Fort Kochi.', icon: '🍽️' },
    ],
    highlights: ['Chinese Fishing Nets', 'Water Metro', 'Beach Sunset', 'Heritage Walk'],
  },
  {
    id: 'day-1',
    dayNumber: 1,
    date: '30 April',
    dayLabel: 'Wednesday',
    title: 'Alleppey Backwaters',
    tagline: 'Venice of the East',
    description:
      'Morning transfer to Alleppey. Late morning to afternoon houseboat cruise through Kerala backwaters. Observe village life, coconut groves, and serene canals — the heart of Kerala. Evening visit to Alleppey Beach for a golden sunset over the Arabian Sea. Overnight stay at Alleppey.',
    image:
      'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&q=80&w=1200',
    location: 'Alleppey',
    overnight: 'Alleppey',
    activities: [
      { time: 'Morning', title: 'Transfer to Alleppey', description: 'Scenic drive from Fort Kochi to the backwater capital of Kerala.', icon: '🚗' },
      { time: 'Late Morning', title: 'Houseboat Cruise', description: 'Board houseboat and cruise through palm-fringed canals and Vembanad Lake.', icon: '🛶' },
      { time: 'Afternoon', title: 'Village Life & Coconut Groves', description: 'Observe traditional village life, toddy tapping, coir making, and lush groves.', icon: '🌴' },
      { time: 'Evening', title: 'Alleppey Beach Sunset', description: 'Walk along Alleppey Beach pier and watch the sun melt into the Arabian Sea.', icon: '🌅' },
    ],
    highlights: ['Houseboat Cruise', 'Coconut Groves', 'Village Life', 'Beach Sunset'],
  },
  {
    id: 'day-2',
    dayNumber: 2,
    date: '1 May',
    dayLabel: 'Thursday',
    title: 'Athirapalli & Thrissur',
    tagline: 'The Niagara of India',
    description:
      'Early morning departure from Alleppey. Visit the majestic Athirapalli Waterfalls — the largest waterfall in Kerala, famous as the "Bahubali waterfall." Explore surrounding viewpoints and nature trails. Proceed to Thrissur, the cultural capital. Visit the ancient Vadakkunnathan Temple. Evening rest and overnight stay at Thrissur.',
    image:
      'https://photographylife.com/wp-content/uploads/2015/06/AJT_8595-Edit.jpg',
    location: 'Athirapalli → Thrissur',
    overnight: 'Thrissur',
    activities: [
      { time: 'Early Morning', title: 'Depart from Alleppey', description: 'Early start for the drive to Athirapalli through scenic Kerala countryside.', icon: '🚗' },
      { time: 'Mid Morning', title: 'Athirapalli Waterfalls', description: 'Witness the thundering 80-foot cascade surrounded by lush rainforest.', icon: '💧' },
      { time: 'Afternoon', title: 'Viewpoints & Nature Trails', description: 'Explore surrounding viewpoints and enjoy the misty forest atmosphere.', icon: '🥾' },
      { time: 'Evening', title: 'Vadakkunnathan Temple', description: 'Visit the ancient 1000-year-old Shiva temple in the heart of Thrissur city.', icon: '🛕' },
    ],
    highlights: ['Athirapalli Falls', 'Nature Trails', 'Vadakkunnathan Temple', 'Scenic Drive'],
  },
  {
    id: 'day-3',
    dayNumber: 3,
    date: '2 May',
    dayLabel: 'Friday',
    title: 'Guruvayur & Kozhikode',
    tagline: 'Sacred Shores & Malabar Flavors',
    description:
      "Morning travel to Guruvayur Temple for darshan — one of India's most sacred Krishna temples. Post darshan, depart to Kozhikode (Calicut). Enjoy the famous Kozhikode Beach in the evening with its historic pier. Explore the lively SM Street food streets for authentic Malabar biryani, halwa, and banana chips. Overnight stay at Kozhikode.",
    image:
      'https://i.pinimg.com/736x/cd/1d/db/cd1ddb62607af1361b1f29b8d4c291fc.jpg',
    location: 'Guruvayur → Kozhikode',
    overnight: 'Kozhikode',
    activities: [
      { time: 'Morning', title: 'Guruvayur Temple Darshan', description: 'Seek blessings at the sacred Sri Krishna Temple — one of the holiest in South India.', icon: '🙏' },
      { time: 'Afternoon', title: 'Drive to Kozhikode', description: 'Scenic coastal drive along the Malabar coast to the historic city of Kozhikode.', icon: '🚗' },
      { time: 'Evening', title: 'Kozhikode Beach', description: 'Enjoy the famous beach with its iconic pier, lighthouse, and ocean breeze.', icon: '🏖️' },
      { time: 'Night', title: 'SM Street Food Exploration', description: 'Dive into Malabar biryani, Kozhikode halwa, banana chips, and street-side chai.', icon: '🍛' },
    ],
    highlights: ['Guruvayur Temple', 'Kozhikode Beach', 'Malabar Cuisine', 'SM Street'],
  },
  {
    id: 'day-4',
    dayNumber: 4,
    date: '3 May',
    dayLabel: 'Saturday',
    title: 'Wayanad Hills',
    tagline: 'Into the Misty Highlands',
    description:
      'Morning departure to the enchanting Wayanad hill district. Wind through the legendary Thamarassery Ghat Pass with its 9 hairpin bends as the landscape transforms from coastal plains to emerald peaks. Visit lush tea plantations, enjoy scenic viewpoints, and relax in the cool 22°C mountain climate. Overnight stay at Wayanad.',
    image:
      'https://api.theindia.co.in/storage/image/places/Wayanad_Churam_thamarasseri_380.jpg',
    location: 'Wayanad',
    overnight: 'Wayanad',
    activities: [
      { time: 'Morning', title: 'Ascend Thamarassery Ghat', description: 'Navigate the famous 9 hairpin bends — landscapes shift from coast to misty peaks.', icon: '🏔️' },
      { time: 'Late Morning', title: 'Tea Plantations', description: 'Walk through emerald tea estates stretching across rolling hills. Fresh tea tasting.', icon: '🍵' },
      { time: 'Afternoon', title: 'Scenic Viewpoints', description: 'Visit Lakkidi viewpoint for panoramic views of the Western Ghats valleys.', icon: '🌄' },
      { time: 'Evening', title: 'Mountain Relaxation', description: 'Enjoy the cool 22°C climate, misty air, and peaceful mountain evening.', icon: '🌿' },
    ],
    highlights: ['Thamarassery Ghat', 'Tea Plantations', 'Mountain Views', 'Cool Climate'],
  },
  {
    id: 'day-5',
    dayNumber: 5,
    date: '4 May',
    dayLabel: 'Sunday',
    title: 'Wayanad & Return',
    tagline: 'The Grand Finale',
    description:
      "Visit the magnificent Banasura Sagar Dam — the largest earth dam in India and Asia's second largest, surrounded by stunning mountain scenery. Try the optional Glass Bridge for a thrilling walk above the valley. Enjoy a farewell traditional Kerala lunch in Wayanad. Return to Kozhikode by evening and board the night train for the return journey.",
    image:
      'https://static.vecteezy.com/system/resources/previews/020/438/476/non_2x/children-returning-home-from-school-vector.jpg',
    location: 'Wayanad → Kozhikode',
    overnight: 'Night Train',
    activities: [
      { time: 'Morning', title: 'Banasura Sagar Dam', description: "Visit India's largest earth dam — crystal blue waters amid mountains and mist.", icon: '🏞️' },
      { time: 'Late Morning', title: 'Glass Bridge (Optional)', description: 'Experience the thrilling glass-bottom bridge with views of the valley below.', icon: '🌉' },
      { time: 'Afternoon', title: 'Farewell Kerala Lunch', description: 'Traditional Kerala sadhya on banana leaf — the perfect goodbye meal.', icon: '🍽️' },
      { time: 'Evening', title: 'Return & Board Train', description: 'Drive back to Kozhikode. Board the night train for the journey home.', icon: '🚂' },
    ],
    highlights: ['Banasura Dam', 'Glass Bridge', 'Kerala Sadhya', 'Night Train Home'],
  },
];

export const ROUTE_STOPS = [
  'Tirupati',
  'Ernakulam',
  'Alleppey',
  'Athirapalli',
  'Thrissur',
  'Guruvayur',
  'Kozhikode',
  'Wayanad',
  'Kozhikode',
  'Chennai',
  'Vizag',
];
