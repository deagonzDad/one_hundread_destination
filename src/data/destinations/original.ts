import type { DestinationEntry } from "./types";

export const ORIGINAL: DestinationEntry[] = [
  // Africa
  {
    continent: "Africa",
    city: "Cairo",
    country: "Egypt",
    interest: ["History", "Culture"],
    tripTime: 7,
    stayTime: 5,
    weather: "desert",
    farForMe: "3",
    lat: 30.0444,
    lon: 31.2357,
    rank: 1,
    placesToVisit: [
      {
        placeName: "Pyramids of Giza",
        description:
          "Witness the last remaining wonder of the ancient world, an iconic symbol of Egypt's rich history.",
      },
      {
        placeName: "Khan el-Khalili",
        description:
          "Immerse yourself in a vibrant, bustling bazaar, perfect for finding unique souvenirs and experiencing local culture.",
      },
      {
        placeName: "The Egyptian Museum",
        description:
          "Explore a vast collection of ancient artifacts, including the treasures of Tutankhamun.",
      },
    ],
  },
  {
    continent: "Africa",
    city: "Cape Town",
    country: "South Africa",
    interest: ["Nature", "Adventure"],
    tripTime: 10,
    stayTime: 7,
    weather: "mediterranean",
    farForMe: "4",
    lat: -33.9249,
    lon: 18.4241,
    rank: 2,
    placesToVisit: [
      {
        placeName: "Table Mountain",
        description:
          "Take a cable car to the top for breathtaking panoramic views of the city and surrounding coastline.",
      },
      {
        placeName: "Robben Island",
        description:
          "Visit the infamous prison where Nelson Mandela was held, a powerful reminder of South Africa's history.",
      },
      {
        placeName: "Boulders Beach",
        description:
          "Get up close with a colony of African penguins in a beautiful, sheltered cove.",
      },
    ],
  },
  {
    continent: "Africa",
    city: "Marrakech",
    country: "Morocco",
    interest: ["Culture", "Markets"],
    tripTime: 5,
    stayTime: 4,
    weather: "arid",
    farForMe: "2",
    lat: 31.6295,
    lon: -7.9811,
    rank: 3,
    placesToVisit: [
      {
        placeName: "Jardin Majorelle",
        description:
          "Escape to a stunning botanical garden with vibrant blue accents, formerly owned by Yves Saint Laurent.",
      },
      {
        placeName: "Djemaa el-Fna",
        description:
          "Experience the heart of the medina, a bustling square filled with storytellers, musicians, and food stalls.",
      },
      {
        placeName: "Bahia Palace",
        description:
          "Admire the intricate Islamic and Moroccan architecture in this stunning 19th-century palace.",
      },
    ],
  },
  {
    continent: "Africa",
    city: "Nairobi",
    country: "Kenya",
    interest: ["Wildlife", "Safari"],
    tripTime: 8,
    stayTime: 6,
    weather: "savanna",
    farForMe: "4",
    lat: -1.2921,
    lon: 36.8219,
    rank: 4,
    placesToVisit: [
      {
        placeName: "Nairobi National Park",
        description:
          "Enjoy a unique safari experience with a backdrop of the city skyline, home to lions, rhinos, and giraffes.",
      },
      {
        placeName: "David Sheldrick Wildlife Trust",
        description:
          "Visit an orphan elephant rescue and rehabilitation center and see the baby elephants during their feeding time.",
      },
      {
        placeName: "Giraffe Centre",
        description:
          "Feed and interact with endangered Rothschild's giraffes from a raised platform.",
      },
    ],
  },
  {
    continent: "Africa",
    city: "Lagos",
    country: "Nigeria",
    interest: ["Culture", "Music"],
    tripTime: 6,
    stayTime: 4,
    weather: "tropical",
    farForMe: "3",
    lat: 6.5244,
    lon: 3.3792,
    rank: 5,
    placesToVisit: [
      {
        placeName: "Lekki Conservation Centre",
        description:
          "Walk on the longest canopy walkway in Africa and spot monkeys and other wildlife in this urban nature reserve.",
      },
      {
        placeName: "Nike Art Gallery",
        description:
          "Discover a stunning collection of Nigerian art, from traditional to contemporary, in a massive four-story gallery.",
      },
      {
        placeName: "Tarkwa Bay Beach",
        description:
          "Relax on a sheltered, artificial beach that is popular with swimmers and water sports enthusiasts.",
      },
    ],
  },

  // Asia
  {
    continent: "Asia",
    city: "Tokyo",
    country: "Japan",
    interest: ["Culture", "Technology", "Food"],
    tripTime: 9,
    stayTime: 7,
    weather: "temperate",
    farForMe: "5",
    lat: 35.6762,
    lon: 139.6503,
    rank: 1,
    placesToVisit: [
      {
        placeName: "Senso-ji Temple",
        description:
          "Visit Tokyo's oldest temple, a vibrant and popular Buddhist temple in the heart of Asakusa.",
      },
      {
        placeName: "Shibuya Crossing",
        description:
          "Experience the world's busiest intersection, a dazzling example of organized chaos and modern Tokyo.",
      },
      {
        placeName: "Tsukiji Outer Market",
        description:
          "Explore a bustling market filled with fresh seafood, street food, and culinary treasures.",
      },
    ],
  },
  {
    continent: "Asia",
    city: "Mumbai",
    country: "India",
    interest: ["Culture", "History", "Food"],
    tripTime: 8,
    stayTime: 6,
    weather: "tropical",
    farForMe: "4",
    lat: 19.076,
    lon: 72.8777,
    rank: 2,
    placesToVisit: [
      {
        placeName: "Gateway of India",
        description:
          "An iconic arch-monument overlooking the Arabian Sea, a symbol of the city.",
      },
      {
        placeName: "Marine Drive",
        description:
          "Stroll along this scenic promenade, also known as the Queen's Necklace, for beautiful coastal views.",
      },
      {
        placeName: "Elephanta Caves",
        description:
          "Take a ferry to this UNESCO World Heritage site to see ancient cave temples dedicated to the Hindu god Shiva.",
      },
    ],
  },
  {
    continent: "Asia",
    city: "Beijing",
    country: "China",
    interest: ["History", "Culture", "Architecture"],
    tripTime: 7,
    stayTime: 5,
    weather: "continental",
    farForMe: "4",
    lat: 39.9042,
    lon: 116.4074,
    rank: 3,
    placesToVisit: [
      {
        placeName: "Forbidden City",
        description:
          "Explore the magnificent imperial palace, the political and ceremonial center of China for over 500 years.",
      },
      {
        placeName: "Great Wall of China",
        description:
          "Visit a section of this incredible man-made wonder, stretching thousands of kilometers.",
      },
      {
        placeName: "Temple of Heaven",
        description:
          "A masterpiece of architecture and landscape design where emperors prayed for good harvests.",
      },
    ],
  },
  {
    continent: "Asia",
    city: "Dubai",
    country: "UAE",
    interest: ["Luxury", "Modern Architecture", "Shopping"],
    tripTime: 6,
    stayTime: 4,
    weather: "desert",
    farForMe: "3",
    lat: 25.2048,
    lon: 55.2708,
    rank: 4,
    placesToVisit: [
      {
        placeName: "Burj Khalifa",
        description:
          "Ascend the world's tallest building for breathtaking views of the city and surrounding desert.",
      },
      {
        placeName: "The Dubai Mall",
        description:
          "Shop at one of the world's largest shopping malls, which also features an aquarium and an ice rink.",
      },
      {
        placeName: "The Dubai Fountain",
        description:
          "Watch a spectacular choreographed fountain show at the base of the Burj Khalifa.",
      },
    ],
  },
  {
    continent: "Asia",
    city: "Bangkok",
    country: "Thailand",
    interest: ["Food", "Culture", "Nightlife"],
    tripTime: 7,
    stayTime: 5,
    weather: "tropical",
    farForMe: "4",
    lat: 13.7563,
    lon: 100.5018,
    rank: 5,
    placesToVisit: [
      {
        placeName: "The Grand Palace",
        description:
          "A stunning complex of buildings that served as the official residence of the Kings of Siam.",
      },
      {
        placeName: "Wat Arun",
        description:
          "Known as the Temple of Dawn, this riverside temple is one of Thailand's most famous landmarks.",
      },
      {
        placeName: "Wat Pho",
        description:
          "Home to the giant reclining Buddha, this temple is a must-see for its impressive scale and beauty.",
      },
    ],
  },

  // Oceania
  {
    continent: "Oceania",
    city: "Sydney",
    country: "Australia",
    interest: ["Beaches", "City Life", "Landmarks"],
    tripTime: 10,
    stayTime: 7,
    weather: "temperate",
    farForMe: "5",
    lat: -33.8688,
    lon: 151.2093,
    rank: 1,
    placesToVisit: [
      {
        placeName: "Sydney Opera House",
        description:
          "An architectural masterpiece and one of the most recognizable buildings in the world.",
      },
      {
        placeName: "Sydney Harbour Bridge",
        description:
          "Climb this iconic bridge for stunning panoramic views of the harbor and city.",
      },
      {
        placeName: "Bondi Beach",
        description:
          "One of the world's most famous beaches, perfect for surfing, swimming, or relaxing.",
      },
    ],
  },
  {
    continent: "Oceania",
    city: "Melbourne",
    country: "Australia",
    interest: ["Culture", "Food", "Sports"],
    tripTime: 9,
    stayTime: 6,
    weather: "temperate",
    farForMe: "5",
    lat: -37.8136,
    lon: 144.9631,
    rank: 2,
    placesToVisit: [
      {
        placeName: "Federation Square",
        description:
          "A modern piazza and cultural hub, home to museums, galleries, and restaurants.",
      },
      {
        placeName: "Queen Victoria Market",
        description:
          "A historic landmark and bustling market with a huge variety of fresh produce and goods.",
      },
      {
        placeName: "Royal Botanic Gardens",
        description:
          "A beautiful and peaceful oasis in the heart of the city, perfect for a relaxing stroll.",
      },
    ],
  },
  {
    continent: "Oceania",
    city: "Brisbane",
    country: "Australia",
    interest: ["Nature", "Relaxation", "Wildlife"],
    tripTime: 8,
    stayTime: 5,
    weather: "subtropical",
    farForMe: "4",
    lat: -27.4698,
    lon: 153.0251,
    rank: 3,
    placesToVisit: [
      {
        placeName: "Lone Pine Koala Sanctuary",
        description:
          "The world's first and largest koala sanctuary, where you can hold a koala and feed kangaroos.",
      },
      {
        placeName: "South Bank Parklands",
        description:
          "A vibrant riverside park with a man-made beach, restaurants, and entertainment.",
      },
      {
        placeName: "Story Bridge",
        description:
          "An iconic bridge offering adventure climbs and stunning views of the city.",
      },
    ],
  },
  {
    continent: "Oceania",
    city: "Perth",
    country: "Australia",
    interest: ["Beaches", "Outdoor Activities", "Wine"],
    tripTime: 11,
    stayTime: 7,
    weather: "mediterranean",
    farForMe: "5",
    lat: -31.9505,
    lon: 115.8605,
    rank: 4,
    placesToVisit: [
      {
        placeName: "Kings Park and Botanic Garden",
        description:
          "One of the world's largest inner-city parks, with stunning views and unique flora.",
      },
      {
        placeName: "Cottesloe Beach",
        description:
          "A popular and picturesque beach, perfect for swimming, surfing, and watching the sunset.",
      },
      {
        placeName: "Fremantle Prison",
        description:
          "A former maximum-security prison that offers fascinating and spooky tours.",
      },
    ],
  },
  {
    continent: "Oceania",
    city: "Adelaide",
    country: "Australia",
    interest: ["Wine", "Culture", "Festivals"],
    tripTime: 8,
    stayTime: 5,
    weather: "mediterranean",
    farForMe: "4",
    lat: -34.9285,
    lon: 138.6007,
    rank: 5,
    placesToVisit: [
      {
        placeName: "Adelaide Central Market",
        description:
          "A vibrant market with a huge variety of fresh produce, gourmet food, and local products.",
      },
      {
        placeName: "Glenelg Beach",
        description:
          "A popular seaside destination with a beautiful beach, shops, and restaurants.",
      },
      {
        placeName: "Barossa Valley",
        description:
          "One of Australia's most famous wine regions, with world-class wineries and stunning scenery.",
      },
    ],
  },

  // Europe
  {
    continent: "Europe",
    city: "Paris",
    country: "France",
    interest: ["Culture", "Art", "Romance"],
    tripTime: 7,
    stayTime: 5,
    weather: "temperate",
    farForMe: "2",
    lat: 48.8566,
    lon: 2.3522,
    rank: 1,
    placesToVisit: [
      {
        placeName: "Eiffel Tower",
        description:
          "An iconic symbol of Paris, offering breathtaking views of the city from its observation decks.",
      },
      {
        placeName: "Louvre Museum",
        description:
          "Home to thousands of works of art, including the Mona Lisa and the Venus de Milo.",
      },
      {
        placeName: "Notre-Dame Cathedral",
        description:
          "A masterpiece of French Gothic architecture, with stunning stained glass windows and intricate sculptures.",
      },
    ],
  },
  {
    continent: "Europe",
    city: "Rome",
    country: "Italy",
    interest: ["History", "Food", "Architecture"],
    tripTime: 6,
    stayTime: 4,
    weather: "mediterranean",
    farForMe: "2",
    lat: 41.9028,
    lon: 12.4964,
    rank: 2,
    placesToVisit: [
      {
        placeName: "Colosseum",
        description:
          "The largest amphitheater ever built, a testament to the power and engineering of the Roman Empire.",
      },
      {
        placeName: "Roman Forum",
        description:
          "The heart of ancient Rome, with ruins of temples, basilicas, and public spaces.",
      },
      {
        placeName: "Vatican City",
        description:
          "The smallest independent state in the world, home to St. Peter's Basilica and the Vatican Museums.",
      },
    ],
  },
  {
    continent: "Europe",
    city: "London",
    country: "UK",
    interest: ["History", "Culture", "Shopping"],
    tripTime: 8,
    stayTime: 6,
    weather: "temperate",
    farForMe: "1",
    lat: 51.5074,
    lon: -0.1278,
    rank: 3,
    placesToVisit: [
      {
        placeName: "Tower of London",
        description:
          "A historic castle that has served as a royal palace, prison, and treasury.",
      },
      {
        placeName: "Buckingham Palace",
        description:
          "The official residence of the Queen, where you can watch the famous Changing of the Guard ceremony.",
      },
      {
        placeName: "The British Museum",
        description:
          "A vast collection of world art and artifacts, including the Rosetta Stone and the Elgin Marbles.",
      },
    ],
  },
  {
    continent: "Europe",
    city: "Berlin",
    country: "Germany",
    interest: ["History", "Art", "Nightlife"],
    tripTime: 5,
    stayTime: 4,
    weather: "temperate",
    farForMe: "2",
    lat: 52.52,
    lon: 13.405,
    rank: 4,
    placesToVisit: [
      {
        placeName: "Brandenburg Gate",
        description:
          "An iconic symbol of Berlin and a reminder of the city's tumultuous history.",
      },
      {
        placeName: "Reichstag Building",
        description:
          "The seat of the German parliament, with a modern glass dome offering panoramic views of the city.",
      },
      {
        placeName: "East Side Gallery",
        description:
          "The longest remaining section of the Berlin Wall, now an open-air gallery with murals by artists from all over the world.",
      },
    ],
  },
  {
    continent: "Europe",
    city: "Amsterdam",
    country: "Netherlands",
    interest: ["Canals", "Art", "Cycling"],
    tripTime: 4,
    stayTime: 3,
    weather: "temperate",
    farForMe: "1",
    lat: 52.3676,
    lon: 4.9041,
    rank: 5,
    placesToVisit: [
      {
        placeName: "Anne Frank House",
        description:
          "The house where Anne Frank and her family hid from the Nazis during World War II.",
      },
      {
        placeName: "Rijksmuseum",
        description:
          "The national museum of the Netherlands, with a vast collection of Dutch art and history.",
      },
      {
        placeName: "Van Gogh Museum",
        description:
          "The largest collection of works by Vincent van Gogh in the world.",
      },
    ],
  },

  // NorthAmerica
  {
    continent: "NorthAmerica",
    city: "New York City",
    country: "USA",
    interest: ["City Life", "Culture", "Shopping"],
    tripTime: 7,
    stayTime: 5,
    weather: "temperate",
    farForMe: "3",
    lat: 40.7128,
    lon: -74.006,
    rank: 1,
    placesToVisit: [
      {
        placeName: "Statue of Liberty",
        description:
          "A symbol of freedom and democracy, a gift from France to the United States.",
      },
      {
        placeName: "Central Park",
        description:
          "A vast urban park with a variety of attractions, including a zoo, a carousel, and a castle.",
      },
      {
        placeName: "Times Square",
        description:
          "A vibrant and bustling commercial intersection, famous for its bright lights and billboards.",
      },
    ],
  },
  {
    continent: "NorthAmerica",
    city: "Mexico City",
    country: "Mexico",
    interest: ["History", "Food", "Culture"],
    tripTime: 6,
    stayTime: 4,
    weather: "subtropical",
    farForMe: "2",
    lat: 19.4326,
    lon: -99.1332,
    rank: 2,
    placesToVisit: [
      {
        placeName: "Zocalo",
        description:
          "The main square in central Mexico City, surrounded by historic buildings.",
      },
      {
        placeName: "Teotihuacan",
        description:
          "An ancient Mesoamerican city with impressive pyramids and temples.",
      },
      {
        placeName: "Frida Kahlo Museum",
        description:
          "The former home of the famous Mexican artist, now a museum dedicated to her life and work.",
      },
    ],
  },
  {
    continent: "NorthAmerica",
    city: "Toronto",
    country: "Canada",
    interest: ["Multiculturalism", "City Life", "Food"],
    tripTime: 5,
    stayTime: 4,
    weather: "continental",
    farForMe: "2",
    lat: 43.6532,
    lon: -79.3832,
    rank: 3,
    placesToVisit: [
      {
        placeName: "CN Tower",
        description:
          "An iconic observation tower with panoramic views of the city and Lake Ontario.",
      },
      {
        placeName: "Royal Ontario Museum",
        description:
          "Canada's largest museum, with a diverse collection of art, culture, and natural history.",
      },
      {
        placeName: "Ripley's Aquarium of Canada",
        description:
          "A popular attraction with a variety of marine life, including sharks, turtles, and jellyfish.",
      },
    ],
  },
  {
    continent: "NorthAmerica",
    city: "Los Angeles",
    country: "USA",
    interest: ["Beaches", "Entertainment", "Culture"],
    tripTime: 7,
    stayTime: 5,
    weather: "mediterranean",
    farForMe: "4",
    lat: 34.0522,
    lon: -118.2437,
    rank: 4,
    placesToVisit: [
      {
        placeName: "Hollywood Walk of Fame",
        description:
          "A famous sidewalk with more than 2,600 stars embedded in the pavement.",
      },
      {
        placeName: "Santa Monica Pier",
        description:
          "A popular destination with an amusement park, an aquarium, and a variety of restaurants.",
      },
      {
        placeName: "Griffith Observatory",
        description:
          "An observatory with stunning views of the city and the Hollywood Sign.",
      },
    ],
  },
  {
    continent: "NorthAmerica",
    city: "Vancouver",
    country: "Canada",
    interest: ["Nature", "Outdoor Activities", "City Life"],
    tripTime: 6,
    stayTime: 4,
    weather: "oceanic",
    farForMe: "4",
    lat: 49.2827,
    lon: -123.1207,
    rank: 5,
    placesToVisit: [
      {
        placeName: "Stanley Park",
        description:
          "A large urban park with a variety of attractions, including a seawall, a totem pole display, and an aquarium.",
      },
      {
        placeName: "Granville Island",
        description:
          "A vibrant arts and crafts community with a public market, theaters, and galleries.",
      },
      {
        placeName: "Capilano Suspension Bridge",
        description:
          "A suspension bridge that crosses the Capilano River, with stunning views of the surrounding forest.",
      },
    ],
  },

  // SouthAmerica
  {
    continent: "SouthAmerica",
    city: "Rio de Janeiro",
    country: "Brazil",
    interest: ["Beaches", "Carnival", "Nature"],
    tripTime: 8,
    stayTime: 6,
    weather: "tropical",
    farForMe: "4",
    lat: -22.9068,
    lon: -43.1729,
    rank: 1,
    placesToVisit: [
      {
        placeName: "Christ the Redeemer",
        description:
          "An iconic statue of Jesus Christ, located at the top of Corcovado Mountain.",
      },
      {
        placeName: "Sugarloaf Mountain",
        description:
          "A peak that offers stunning views of the city and the surrounding bay.",
      },
      {
        placeName: "Copacabana Beach",
        description:
          "One of the most famous beaches in the world, with a lively atmosphere and beautiful scenery.",
      },
    ],
  },
  {
    continent: "SouthAmerica",
    city: "Buenos Aires",
    country: "Argentina",
    interest: ["Tango", "Culture", "Food"],
    tripTime: 7,
    stayTime: 5,
    weather: "temperate",
    farForMe: "3",
    lat: -34.6037,
    lon: -58.3816,
    rank: 2,
    placesToVisit: [
      {
        placeName: "La Boca",
        description:
          "A colorful neighborhood with a rich history and a vibrant arts scene.",
      },
      {
        placeName: "Recoleta Cemetery",
        description:
          "A famous cemetery with elaborate mausoleums and the tomb of Eva Perón.",
      },
      {
        placeName: "Teatro Colón",
        description:
          "One of the world's most famous opera houses, with stunning architecture and acoustics.",
      },
    ],
  },
  {
    continent: "SouthAmerica",
    city: "Machu Picchu",
    country: "Peru",
    interest: ["History", "Hiking", "Archaeology"],
    tripTime: 5,
    stayTime: 3,
    weather: "mountain",
    farForMe: "4",
    lat: -13.1631,
    lon: -72.545,
    rank: 3,
    placesToVisit: [
      {
        placeName: "Huayna Picchu",
        description:
          "A mountain that offers stunning views of Machu Picchu and the surrounding landscape.",
      },
      {
        placeName: "Sun Gate",
        description:
          "The main entrance to Machu Picchu, with breathtaking views of the ancient city.",
      },
      {
        placeName: "Temple of the Sun",
        description:
          "A sacred temple dedicated to the sun god, with impressive stonework and astronomical alignments.",
      },
    ],
  },
  {
    continent: "SouthAmerica",
    city: "Santiago",
    country: "Chile",
    interest: ["Mountains", "Wine", "City Life"],
    tripTime: 6,
    stayTime: 4,
    weather: "mediterranean",
    farForMe: "3",
    lat: -33.4489,
    lon: -70.6693,
    rank: 4,
    placesToVisit: [
      {
        placeName: "Cerro San Cristobal",
        description:
          "A hill that offers panoramic views of the city and the Andes Mountains.",
      },
      {
        placeName: "Costanera Center",
        description:
          "The tallest building in Latin America, with an observation deck offering stunning views.",
      },
      {
        placeName: "Valparaiso",
        description:
          "A colorful port city with a rich history and a vibrant arts scene.",
      },
    ],
  },
  {
    continent: "SouthAmerica",
    city: "Cartagena",
    country: "Colombia",
    interest: ["History", "Beaches", "Colonial Architecture"],
    tripTime: 5,
    stayTime: 4,
    weather: "tropical",
    farForMe: "2",
    lat: 10.391,
    lon: -75.4794,
    rank: 5,
    placesToVisit: [
      {
        placeName: "Walled City",
        description:
          "A historic walled city with colorful colonial buildings, charming streets, and a vibrant atmosphere.",
      },
      {
        placeName: "Castillo San Felipe de Barajas",
        description:
          "A massive fortress that offers stunning views of the city and the Caribbean Sea.",
      },
      {
        placeName: "Rosario Islands",
        description:
          "A group of islands with beautiful beaches, clear waters, and a variety of marine life.",
      },
    ],
  },
];
