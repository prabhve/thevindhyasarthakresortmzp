export interface Room {
  id: string;
  name: string;
  tagline: string;
  priceINR: number;
  priceUSD: number;
  sizeSqFt: number;
  occupancy: {
    adults: number;
    children: number;
  };
  bed: string;
  image: string;
  gallery: string[];
  description: string;
  features: string[];
  amenities: string[];
  popular?: boolean;
}

export interface AmenityHighlight {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: string;
  badge?: string;
  image: string;
}

export interface Attraction {
  id: string;
  name: string;
  distance: string;
  driveTime: string;
  category: 'Spiritual' | 'Waterfall' | 'Heritage' | 'Campus';
  description: string;
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'all' | 'rooms' | 'banquet' | 'dining' | 'lounge' | 'outdoors';
  categoryLabel: string;
  src: string;
  originalSrc: string;
  caption: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  occasion: string;
  rating: number;
  date: string;
  comment: string;
}

export const RESORT_INFO = {
  name: "The Vindhyasarthak Resort & Banquet",
  legalName: "The Vindhyasarthak Resort Hotel & Banquet",
  googleMapsName: "The Vindhya Sarthak Resort",
  shortName: "Vindhya Sarthak Resort",
  tagline: "Away From Monotonous Life · Relax Your Mind",
  motto: "A Serene Haven Nestled Amidst Nature's Splendor",
  description:
    "Located near BHU South Campus in Mirzapur at the tranquil foothills of the Vindhya mountains, The Vindhyasarthak Resort Hotel & Banquet is a 22-room luxury retreat and premier wedding destination for family vacations, royal celebrations, corporate conclaves, and pilgrimages to Maa Vindhyavasini Dham.",
  address: {
    street: "Robertganj Road, Near B.H.U South Campus, Belahra Mod, Dhanawal / Patehara Kalan",
    city: "Mirzapur",
    state: "Uttar Pradesh",
    pincode: "231001",
    country: "India",
    coordinates: {
      lat: 25.0535451,
      lng: 82.569148,
    },
    googleMapsUrl:
      "https://www.google.com/maps/place/The+Vindhya+Sarthak+Resort/@25.0535451,82.5665731,802m/data=!3m2!1e3!4b1!4m9!3m8!1s0x398fbf998eb15ce3:0xa9c873b9c0562d32!5m2!4m1!1i2!8m2!3d25.0535451!4d82.569148!16s%2Fg%2F11wtkqxwg4",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=25.0535451,82.569148+(The+Vindhya+Sarthak+Resort)&z=15&output=embed",
  },
  phones: ["+91 7753001160", "+91 7753001137"],
  whatsapp: "+917753001160",
  whatsappMessage:
    "Hello! I am interested in booking / event inquiry at The Vindhyasarthak Resort & Banquet. Please share details and availability.",
  email: "info@thevindhyasarthakresort.com",
  website: "https://thevindhyasarthakresort.com",
  timing: {
    checkIn: "12:00 PM",
    checkOut: "11:00 AM",
    frontDesk: "24/7 Front Desk & Travel Assistance",
    restaurant: "7:00 AM – 11:00 PM",
  },
  transitDistances: [
    { label: "BHU South Campus (Barkachha)", distance: "1.2 km", time: "3 mins" },
    { label: "Mirzapur Railway Station (MZP)", distance: "11 km", time: "20 mins" },
    { label: "Maa Vindhyavasini Temple", distance: "18 km", time: "25 mins" },
    { label: "Varanasi Airport (VNS)", distance: "72 km", time: "90 mins" },
  ],
  stats: [
    { value: "4.8★", label: "Guest Rating (Google & Portals)" },
    { value: "1,500+", label: "Wedding Lawn Capacity" },
    { value: "500+", label: "AC Royal Banquet Guests" },
    { value: "22", label: "Well-Appointed Rooms & Suites" },
  ],
  media: {
    logo: "/image/ResortLogo.png",
    video: "/video/resort.mp4",
    heroBg: "/image/about_bg.jpg",
    facade: "/image/gallery_optimized/33.jpg",
    lobby: "/image/blog/blog-3.jpg",
    garden: "/image/blog/blog-2.jpg",
  },
};

export const ROOMS: Room[] = [
  {
    id: "deluxe",
    name: "Deluxe Room",
    tagline: "Serene retreat with hillside tranquility & contemporary comfort",
    priceINR: 2499,
    priceUSD: 30,
    sizeSqFt: 230,
    occupancy: {
      adults: 2,
      children: 1,
    },
    bed: "Plush King-Size Bed",
    image: "/image/deluxe.jpg",
    gallery: [
      "/image/deluxe.jpg",
      "/resort_assets/rooms/room3.jpg",
      "/image/blog/blog-3.jpg",
    ],
    description:
      "Experience restful comfort in our Deluxe Room, thoughtfully appointed with warm lighting, tufted upholstery, crisp linens, and peaceful hill-edge surroundings for couples and pilgrims visiting Mirzapur and Vindhyachal.",
    features: [
      "Stylishly finished 230 sq ft room with tufted King headboard",
      "Hypoallergenic luxury bedding and soft reading sconces",
      "En-suite modern bathroom with rainfall shower & toiletries",
      "Tranquil hill-side atmosphere away from city congestion",
      "Individual split air conditioning & blackout drapery",
      "Full wooden wardrobe, luggage bench & bedside power ports",
    ],
    amenities: [
      "Complimentary Gourmet Breakfast",
      "High-Speed Free Wi-Fi",
      "Electric Kettle & Tea/Coffee Station",
      "Flat-screen HD TV with Satellite",
      "Complimentary Packaged Drinking Water",
      "Iron & Ironing Board on Request",
      "Plush Bath Towels & Guest Slippers",
      "Dental & Shaving Amenities Kit",
      "Full Wardrobe & Hangers",
      "24-Hour Room Service & Daily Housekeeping",
    ],
  },
  {
    id: "super-deluxe",
    name: "Super Deluxe Room",
    tagline: "Spacious interior, designer wall mouldings & refined lounge comfort",
    priceINR: 3499,
    priceUSD: 42,
    sizeSqFt: 300,
    occupancy: {
      adults: 3,
      children: 1,
    },
    bed: "Plush King Bed or Twin Beds",
    image: "/resort_assets/rooms/room3.jpg",
    gallery: [
      "/resort_assets/rooms/room3.jpg",
      "/image/family_suite.jpg",
      "/image/deluxe.jpg",
    ],
    popular: true,
    description:
      "Elevate your stay in our spacious Super Deluxe Room, crafted for executives, small families, and wedding guests who value generous floor space, elegant wall framing, work desk convenience, and serene courtyard ambiance.",
    features: [
      "Expansive 300 sq ft bedroom with curated heritage wall art",
      "Comfortable lounge seating and polished coffee table",
      "Dedicated work desk for business travelers & BHU visitors",
      "Refreshing views of the Vindhya hills and landscaped lawns",
      "Plush King-size bed or twin bed configuration on request",
      "Spacious designer bathroom with 24-hour hot & cold water",
    ],
    amenities: [
      "Complimentary Buffet Breakfast",
      "High-Speed Free Wi-Fi",
      "Minibar & Premium Tea / Coffee Maker",
      "Lounge Seating & Coffee Table",
      "Dedicated Study / Work Desk",
      "Flat-screen Smart TV with Satellite",
      "Complimentary Morning Tea & Water",
      "Iron & Ironing Station",
      "Hairdryer & Premium Bath Toiletries",
      "Express Laundry & 24/7 Room Service",
    ],
  },
  {
    id: "family-suite",
    name: "Royal Family Suite",
    tagline: "Grand master suite with separate Chesterfield living lounge & study",
    priceINR: 4999,
    priceUSD: 60,
    sizeSqFt: 400,
    occupancy: {
      adults: 4,
      children: 2,
    },
    bed: "Master King Bedroom + Living Lounge",
    image: "/image/family_suite.jpg",
    gallery: [
      "/image/family_suite.jpg",
      "/image/deluxe.jpg",
      "/resort_assets/rooms/room3.jpg",
    ],
    description:
      "Indulge in spacious privacy with our grand Royal Family Suite. Featuring a dedicated living lounge with tufted Chesterfield sofa, wooden writing desk, and glass-top coffee table alongside the master King bedroom, it is ideal for families and bridal parties.",
    features: [
      "Expansive 400 sq ft suite with separate living lounge and bedroom",
      "Tufted teal Chesterfield sofa lounge & center glass coffee table",
      "Dedicated wooden workstation, dressing mirror & Smart TV",
      "Master bedroom with plush King bed & crisp hotel linens",
      "Ideal for joint families, wedding hosts & long-stay travelers",
      "Priority check-in and attentive 24/7 hospitality",
    ],
    amenities: [
      "Complimentary Royal Breakfast Buffet",
      "Welcome Drink & Fruit Basket on Arrival",
      "Separate Living Lounge with Sofa Suite",
      "Large Flat-Screen Smart TV",
      "High-Speed Free Wi-Fi",
      "Minibar, Electric Kettle & Refreshments",
      "Dedicated Executive Study Table",
      "Spacious Bath with Rainfall Shower",
      "Iron, Ironing Board & Express Laundry",
      "24/7 Dedicated Room & Butler Service",
    ],
  },
];

export const AMENITIES: AmenityHighlight[] = [
  {
    id: "restaurant",
    title: "Desi & Multicuisine Dining",
    category: "Culinary",
    description:
      "Home to our celebrated Baati Chokha & Desi Traditional village-theme dining hall alongside North Indian, Tandoori, South Indian, Chinese, and Continental dishes prepared fresh.",
    icon: "Utensils",
    badge: "Famous Baati Chokha",
    image: "/image/gallery_optimized/26.jpg",
  },
  {
    id: "banquet",
    title: "Royal Banquet & Wedding Lawns",
    category: "Celebrations",
    description:
      "Host grand destination weddings, sangeet nights, and conferences in our chandelier-lit pillar-less AC Banquet Hall (500+ guests) and sprawling 1,500+ guest celebration lawns.",
    icon: "Sparkles",
    badge: "500–1,500+ Guests",
    image: "/image/about_bg.jpg",
  },
  {
    id: "swimming-pool",
    title: "Hillview Pool & Kids Play Garden",
    category: "Recreation",
    description:
      "Unwind by our scenic hillview swimming pool or spend relaxed afternoons in our manicured green lawn garden featuring swings, slides, and a dedicated children's play park.",
    icon: "Waves",
    badge: "Family & Kids Friendly",
    image: "/image/blog/blog-2.jpg",
  },
  {
    id: "game-club",
    title: "Desi Lounge & Indoor Game Club",
    category: "Leisure",
    description:
      "Gather with family inside our rustic mud-art village lounge for friendly rounds of Carrom, Chess, and traditional khatiya-style relaxation with freshly brewed kulhad chai.",
    icon: "Gamepad2",
    badge: "Carrom · Chess · Tea",
    image: "/image/gallery_optimized/10.jpg",
  },
  {
    id: "lobby-wellness",
    title: "Grand Atrium, Gym & 24/7 Desk",
    category: "Hospitality",
    description:
      "Step into our double-height crystal chandelier reception atrium with 24/7 front desk support, fitness area, free private parking, and high-speed resort Wi-Fi.",
    icon: "Dumbbell",
    badge: "24/7 Concierge & Parking",
    image: "/image/blog/blog-3.jpg",
  },
  {
    id: "car-rental",
    title: "Sightseeing & Chauffeur Fleet",
    category: "Travel Desk",
    description:
      "Book sanitized AC sedans and SUVs straight from our front porch for Maa Vindhyavasini darshan, Wyndham Falls, Sirsi Dam, Chunar Fort, and Varanasi Airport transfers.",
    icon: "Car",
    badge: "Temples & Waterfalls",
    image: "/image/gallery_optimized/33.jpg",
  },
];

export const SIGHTSEEING: Attraction[] = [
  {
    id: "vindhyachal",
    name: "Maa Vindhyavasini Temple (Vindhyachal)",
    distance: "18 km",
    driveTime: "25 mins",
    category: "Spiritual",
    description:
      "One of the sacred Shaktipeeths of India situated on the banks of the holy Ganga. Devotees from across the nation visit for darshan and the Trikon Parikrama of Vindhyavasini, Ashtabhuja, and Kali Khoh.",
    highlights: [
      "Sacred Shaktipeeth",
      "Evening Ganga Aarti",
      "Trikon Parikrama Circuit",
    ],
  },
  {
    id: "wyndham-falls",
    name: "Wyndham Falls",
    distance: "14 km",
    driveTime: "20 mins",
    category: "Waterfall",
    description:
      "A scenic terraced waterfall surrounded by sandstone cliffs and quiet forest greenery, cherished for morning nature drives, photography, and peaceful family picnics.",
    highlights: [
      "Sandstone Cascades",
      "Forest Viewpoints",
      "Family Picnic Spot",
    ],
  },
  {
    id: "sirsi-dam",
    name: "Sirsi Dam & Waterfalls",
    distance: "32 km",
    driveTime: "40 mins",
    category: "Waterfall",
    description:
      "Expansive reservoir and seasonal waterfall plunging across dramatic rocky steps amid the tranquil Vindhya plateau.",
    highlights: [
      "Panoramic Reservoir",
      "Seasonal Cascades",
      "Sunset Photography",
    ],
  },
  {
    id: "lakhaniya-dari",
    name: "Lakhaniya Dari Falls",
    distance: "38 km",
    driveTime: "50 mins",
    category: "Waterfall",
    description:
      "A breathtaking jungle gorge and 100-foot waterfall renowned for nature trails, misty monsoon vistas, and unspoiled hillside wilderness.",
    highlights: [
      "Forest Trekking Trail",
      "100ft Waterfall Drop",
      "Vindhya Wilderness",
    ],
  },
  {
    id: "chunar-fort",
    name: "Historic Chunar Fort",
    distance: "42 km",
    driveTime: "55 mins",
    category: "Heritage",
    description:
      "Centuries-old sandstone fort perched above a sweeping bend of the River Ganga, linked with heritage architecture and panoramic river bluffs.",
    highlights: [
      "Historic Architecture",
      "Bhartrihari Samadhi",
      "Ganga River Overlook",
    ],
  },
  {
    id: "bhu-south-campus",
    name: "BHU South Campus (Barkachha)",
    distance: "1.2 km",
    driveTime: "3 mins",
    category: "Campus",
    description:
      "Our immediate neighbor: the sprawling 2,700-acre green satellite campus of Banaras Hindu University, ideal for visiting faculty, parents, students, and conference delegates.",
    highlights: [
      "3 Mins From Resort",
      "2,700 Acres Greenery",
      "Academic Conference Hub",
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Grand AC Royal Banquet Hall",
    category: "banquet",
    categoryLabel: "Royal Banquet",
    src: "/image/about_bg.jpg",
    originalSrc: "/image/about_bg.jpg",
    caption:
      "Pillar-less chandelier-lit hall with plush tufted seating for weddings & 500+ guest summits",
  },
  {
    id: "g2",
    title: "Resort Facade & Baati Chokha Wall",
    category: "outdoors",
    categoryLabel: "Resort Exterior",
    src: "/image/gallery_optimized/33.jpg",
    originalSrc: "/image/gallery_optimized/33.jpg",
    caption:
      "Crisp white arched facade and iconic 'I ♥ बाटी चोखा' culinary courtyard on Robertganj Road",
  },
  {
    id: "g3",
    title: "Grand Chandelier Reception Atrium",
    category: "rooms",
    categoryLabel: "Lobby & Atrium",
    src: "/image/blog/blog-3.jpg",
    originalSrc: "/image/blog/blog-3.jpg",
    caption:
      "Double-height cascading crystal chandelier welcoming guests to 24/7 hospitality",
  },
  {
    id: "g4",
    title: "Authentic Baati Chokha Thali",
    category: "dining",
    categoryLabel: "Desi Dining",
    src: "/image/gallery_optimized/26.jpg",
    originalSrc: "/image/gallery_optimized/26.jpg",
    caption:
      "Traditional wood-fired Baati, roasted Chokha, Dal Tadka, Raita & pure desi ghee served on leaf platters",
  },
  {
    id: "g5",
    title: "Desi Mud-Art Restaurant Hall",
    category: "dining",
    categoryLabel: "Desi Dining",
    src: "/image/gallery_optimized/18.jpg",
    originalSrc: "/image/gallery_optimized/18.jpg",
    caption:
      "Hand-painted Warli & folk mud walls with bamboo roofing and low-seating gaddi bolsters",
  },
  {
    id: "g6",
    title: "Royal Family Suite Living Lounge",
    category: "rooms",
    categoryLabel: "Suites & Rooms",
    src: "/image/family_suite.jpg",
    originalSrc: "/image/family_suite.jpg",
    caption:
      "Spacious suite lounge featuring tufted teal Chesterfield sofa, study desk & Smart TV",
  },
  {
    id: "g7",
    title: "Deluxe King Bedroom",
    category: "rooms",
    categoryLabel: "Suites & Rooms",
    src: "/image/deluxe.jpg",
    originalSrc: "/image/deluxe.jpg",
    caption:
      "Plush King bed, quilted velvet headboard and warm reading sconces for restful sleep",
  },
  {
    id: "g8",
    title: "Kids Play Park & Green Garden",
    category: "outdoors",
    categoryLabel: "Garden & Lawn",
    src: "/image/blog/blog-2.jpg",
    originalSrc: "/image/blog/blog-2.jpg",
    caption:
      "Lush landscaped lawn with slides, swings and safe family recreation zones",
  },
  {
    id: "g9",
    title: "Charcoal Paneer Tikka Platter",
    category: "dining",
    categoryLabel: "Multicuisine Food",
    src: "/image/gallery_optimized/131.jpg",
    originalSrc: "/image/gallery_optimized/131.jpg",
    caption:
      "Smoky tandoori marinated cottage cheese skewers served fresh with mint chutney",
  },
  {
    id: "g10",
    title: "Village-Theme Carrom Lounge",
    category: "lounge",
    categoryLabel: "Game Club",
    src: "/image/gallery_optimized/10.jpg",
    originalSrc: "/image/gallery_optimized/10.jpg",
    caption:
      "Handcrafted mandala mural & woven bamboo mudha seating for indoor carrom matches",
  },
  {
    id: "g11",
    title: "Chess & Khatiya Lounge Corner",
    category: "lounge",
    categoryLabel: "Game Club",
    src: "/image/gallery_optimized/22.jpg",
    originalSrc: "/image/gallery_optimized/22.jpg",
    caption:
      "Traditional woven khatiya cots and wooden chessboard corner inside the Desi lounge",
  },
  {
    id: "g12",
    title: "Crispy Golden Masala Dosa",
    category: "dining",
    categoryLabel: "Multicuisine Food",
    src: "/image/gallery_optimized/141.jpg",
    originalSrc: "/image/gallery_optimized/141.jpg",
    caption:
      "Fresh South Indian golden crepe served with hot sambar and coconut-tomato chutneys",
  },
  {
    id: "g13",
    title: "Super Deluxe Suite Bedroom",
    category: "rooms",
    categoryLabel: "Suites & Rooms",
    src: "/resort_assets/rooms/room3.jpg",
    originalSrc: "/resort_assets/rooms/room3.jpg",
    caption:
      "Bright contemporary double room with framed botanical art and crisp hotel linens",
  },
  {
    id: "g14",
    title: "Crispy Cutlet & Vegetable Platter",
    category: "dining",
    categoryLabel: "Multicuisine Food",
    src: "/image/gallery_optimized/1.jpg",
    originalSrc: "/image/gallery_optimized/1.jpg",
    caption:
      "Golden herb-crusted vegetable cutlets garnished with hand-carved garden salad",
  },
  {
    id: "g15",
    title: "Traditional Gaddi & Free Wi-Fi Zone",
    category: "dining",
    categoryLabel: "Desi Dining",
    src: "/image/gallery_optimized/23.jpg",
    originalSrc: "/image/gallery_optimized/23.jpg",
    caption:
      "Air-conditioned rural-heritage dining hall ideal for family feasts and group lunches",
  },
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    author: "Dr. Anirudh Srivastava",
    location: "Varanasi, UP",
    occasion: "Family Weekend & Vindhyachal Darshan",
    rating: 5,
    date: "October 2026",
    comment:
      "The Vindhyasarthak Resort is a peaceful retreat away from city traffic! Very clean and spacious rooms, courteous hospitality staff, and the authentic Baati Chokha in the Desi restaurant was unforgettable. Ideal base for Maa Vindhyavasini & Wyndham Falls.",
  },
  {
    id: "r2",
    author: "Pooja & Saurabh Mishra",
    location: "Prayagraj, UP",
    occasion: "Destination Wedding & Sangeet",
    rating: 5,
    date: "December 2025",
    comment:
      "We hosted our sister's wedding across their grand lawn and chandelier banquet hall. For 900+ guests, the catering, stage decor, parking, and room blocks were managed smoothly. Every guest complimented the ambience!",
  },
  {
    id: "r3",
    author: "Vikramaditya Rathore",
    location: "Lucknow, UP",
    occasion: "Corporate Conclave & Retreat",
    rating: 5,
    date: "February 2026",
    comment:
      "Impressive pillar-less AC banquet hall for our 2-day company summit near BHU South Campus. Comfortable suites, quick service, and relaxed evenings playing carrom and chess in the village lounge.",
  },
  {
    id: "r4",
    author: "Shalini Tripathi",
    location: "BHU South Campus / Mirzapur",
    occasion: "Family Celebration Dinner",
    rating: 5,
    date: "January 2026",
    comment:
      "Super convenient right near Barkachha Campus! Both the multicuisine dishes and the Desi Baati Chokha corner are top-notch, and kids absolutely loved the green garden play area.",
  },
];

export const FAQS = [
  {
    q: "Where is The Vindhyasarthak Resort located?",
    a: "The resort is situated on Robertganj Road near BHU South Campus (Barkachha), Belahra Mod, Dhanawal / Patehara Kalan, Mirzapur, Uttar Pradesh - 231001. It is ~3 minutes from BHU South Campus, ~20 minutes from Mirzapur Railway Station (11 km), and ~25 minutes from Maa Vindhyavasini Temple.",
  },
  {
    q: "What are the check-in and check-out timings?",
    a: "Standard check-in starts from 12:00 PM – 1:00 PM and check-out is at 11:00 AM. Valid government photo ID (Aadhaar, Passport, or Driving License) is required at check-in. Early check-in or late check-out is accommodated subject to room availability.",
  },
  {
    q: "Can the resort arrange cabs for Vindhyachal Temple & Waterfalls?",
    a: "Yes! Our 24/7 front office and travel desk arranges sanitized chauffeur-driven Sedans and SUVs for Maa Vindhyavasini Temple darshan, Wyndham Falls (14 km), Sirsi Dam (32 km), Lakhaniya Dari (38 km), Chunar Fort (42 km), Mirzapur Railway Station, and Varanasi Airport transfers.",
  },
  {
    q: "What wedding, banquet, and conference facilities do you offer?",
    a: "We offer a sprawling open wedding lawn accommodating 1,500+ guests alongside our grand chandelier-lit pillar-less AC banquet hall for 500+ guests, complete with custom floral mandap decor, DJ/sound setup, bridal suites, 100% power backup, valet parking, and multi-cuisine catering.",
  },
  {
    q: "What recreation facilities are available for families and children?",
    a: "Guests enjoy complimentary access to our scenic swimming pool, manicured garden and children's play park, indoor Game Club (Carrom, Chess, board games) inside our Desi lounge, fitness area, and free private on-site parking.",
  },
  {
    q: "What dining options are available at the resort?",
    a: "Enjoy authentic Purvanchali specialties (including our signature Baati Chokha and Handi dishes) in our themed Desi Traditional Restaurant, alongside North Indian, Tandoori, South Indian, Chinese, and Continental cuisine in our Multicuisine & Poolside Dining area (7:00 AM – 11:00 PM).",
  },
];
