import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Clean existing data
  await prisma.booking.deleteMany();
  await prisma.review.deleteMany();
  await prisma.favoriteTour.deleteMany();
  await prisma.tourPackage.deleteMany();
  await prisma.user.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.newsletter.deleteMany();

  // Create admin user
  const admin = await prisma.user.create({
    data: {
      name: 'Admin',
      email: 'admin@gogreentours.com',
      password: 'admin123',
      phone: '+8801712345678',
      role: 'admin',
      isVerified: true,
    },
  });

  // Create test users
  const user1 = await prisma.user.create({
    data: {
      name: 'Rahim Uddin',
      email: 'rahim@gmail.com',
      password: 'user123',
      phone: '+8801898765432',
      role: 'user',
      isVerified: true,
    },
  });

  const user2 = await prisma.user.create({
    data: {
      name: 'Fatima Akter',
      email: 'fatima@gmail.com',
      password: 'user123',
      phone: '+8801654321098',
      role: 'user',
      isVerified: true,
    },
  });

  // Create tour packages
  const packages = await Promise.all([
    prisma.tourPackage.create({
      data: {
        title: "Cox's Bazar Beach Paradise",
        slug: 'coxs-bazar-beach-paradise',
        description: "Experience the world's longest natural sea beach at Cox's Bazar. This 3-day tour takes you through the golden sandy beaches, stunning sunsets, and vibrant local culture. Visit Inani Beach, Himchari National Park, and enjoy fresh seafood while staying at premium beachfront resorts. Perfect for families, couples, and solo travelers seeking relaxation and adventure.",
        shortDesc: "World's longest natural sea beach - 3 days of sun, sand, and serenity",
        location: "Cox's Bazar",
        country: "Bangladesh",
        duration: "3 Days / 2 Nights",
        durationDays: 3,
        category: "beach",
        difficulty: "Easy",
        maxTravelers: 25,
        pricePerPerson: 8500,
        groupPrice: 7200,
        discount: 10,
        featured: true,
        popular: true,
        seasonalOffer: true,
        seasonalDiscount: 15,
        image: '/images/tour-coxs-bazar.jpg',
        images: JSON.stringify(['/images/tour-coxs-bazar.jpg', '/images/gallery-hotel.jpg', '/images/gallery-banner.jpg']),
        includes: JSON.stringify(['Hotel Accommodation (2 nights)', 'Breakfast & Dinner', 'Airport/Bus Station Transfer', 'Inani Beach Visit', 'Himchari National Park', 'Sea Shell Market Tour', 'Professional Tour Guide', 'Travel Insurance']),
        excludes: JSON.stringify(['Lunch', 'Personal Expenses', 'Camera/Video Fee', 'Any Additional Activities']),
        itinerary: JSON.stringify([
          { day: 1, title: 'Arrival & Beach Exploration', description: 'Arrive at Cox\'s Bazar, check into your beachfront resort. Afternoon visit to Laboni Beach, enjoy sunset at the longest sea beach. Evening seafood dinner at a local restaurant.' },
          { day: 2, title: 'Himchari & Inani Beach', description: 'Morning trip to Himchari National Park for nature trails and waterfall views. Afternoon at Inani Beach with its unique coral boulders. Evening free for shopping at Burmese Market.' },
          { day: 3, title: 'Marine Drive & Departure', description: 'Morning drive along the scenic Marine Drive to Teknaf. Visit the colorful seafood market. Afternoon departure with unforgettable memories.' },
        ]),
        highlights: JSON.stringify(["World's Longest Natural Sea Beach (120km)", 'Stunning Golden Sunsets', 'Himchari National Park Waterfall', 'Inani Beach Coral Boulders', 'Fresh Seafood Dining', 'Marine Drive Scenic Route']),
        rating: 4.8,
        reviewCount: 124,
        bookedCount: 856,
        status: 'active',
      },
    }),
    prisma.tourPackage.create({
      data: {
        title: 'Sundarbans Mangrove Adventure',
        slug: 'sundarbans-mangrove-adventure',
        description: "Venture into the world's largest mangrove forest, a UNESCO World Heritage Site. This 4-day expedition takes you deep into the Sundarbans to spot the Royal Bengal Tiger, diverse bird species, and explore the unique ecosystem. Cruise through narrow canals, visit watchtowers, and experience the raw beauty of nature.",
        shortDesc: "UNESCO World Heritage mangrove forest - Royal Bengal Tiger territory",
        location: 'Sundarbans',
        country: "Bangladesh",
        duration: "4 Days / 3 Nights",
        durationDays: 4,
        category: 'adventure',
        difficulty: 'Moderate',
        maxTravelers: 15,
        pricePerPerson: 15000,
        groupPrice: 12500,
        discount: 15,
        featured: true,
        popular: true,
        image: '/images/tour-sundarbans.jpg',
        images: JSON.stringify(['/images/tour-sundarbans.jpg', '/images/gallery-river.jpg']),
        includes: JSON.stringify(['Cabin Accommodation on Launch', 'All Meals (3 days)', 'Khalashi Guide & Boat', 'Forest Permission Fees', 'Harbaria & Jamtola Visit', 'Watchtower Entry', 'Binoculars for Wildlife Viewing', 'Travel Insurance']),
        excludes: JSON.stringify(['Personal Medicines', 'Camera Fee', 'Tips & Gratuities', 'Extra Beverages', 'Emergency Evacuation Cost']),
        itinerary: JSON.stringify([
          { day: 1, title: 'Journey to Sundarbans', description: 'Depart from Khulna in the morning. Board the luxury launch and cruise through the rivers. Evening anchoring near Harbaria forest station. Dinner onboard with traditional Bengali cuisine.' },
          { day: 2, title: 'Wildlife Exploration', description: 'Morning walk through the Harbaria trail. Visit Katka wildlife sanctuary. Afternoon boat safari through narrow canals. Evening at Jamtola beach, a pristine beach inside the mangrove forest.' },
          { day: 3, title: 'Deep Forest Safari', description: 'Early morning tiger tracking expedition. Visit Harintana and Dublar Chor. Afternoon bird watching tour. Evening cultural program onboard with local folk music.' },
          { day: 4, title: 'Return Journey', description: 'Morning visit to a local village to experience the lifestyle of Sundarbans dwellers. Afternoon cruise back to Khulna. Evening arrival at Khulna.' },
        ]),
        highlights: JSON.stringify(['UNESCO World Heritage Site', 'Royal Bengal Tiger Habitat', 'Over 260 Bird Species', 'Unique Mangrove Ecosystem', 'Luxury Launch Cruise', 'Traditional Folk Music Evening']),
        rating: 4.9,
        reviewCount: 89,
        bookedCount: 534,
        status: 'active',
      },
    }),
    prisma.tourPackage.create({
      data: {
        title: 'Rangamati Lake & Hill Tracts',
        slug: 'rangamati-lake-hill-tracts',
        description: "Discover the enchanting beauty of Rangamati, the heart of the Chittagong Hill Tracts. Cruise on the emerald Kaptai Lake, visit tribal villages, explore Buddhist temples, and shop for indigenous handicrafts. This 3-day tour offers a perfect blend of nature, culture, and adventure in the lush green hills of Bangladesh.",
        shortDesc: "Emerald Kaptai Lake cruise & tribal cultural experience",
        location: 'Rangamati',
        country: "Bangladesh",
        duration: "3 Days / 2 Nights",
        durationDays: 3,
        category: 'cultural',
        difficulty: 'Easy',
        maxTravelers: 20,
        pricePerPerson: 7200,
        groupPrice: 6000,
        discount: 5,
        featured: true,
        popular: true,
        image: '/images/tour-rangamati.jpg',
        images: JSON.stringify(['/images/tour-rangamati.jpg']),
        includes: JSON.stringify(['Hotel Accommodation (2 nights)', 'Breakfast & Dinner', 'Kaptai Lake Boat Cruise', 'Tribal Village Visit', 'Buddhist Temple Tour', 'Hanging Bridge Visit', 'Handicraft Market', 'Tour Guide']),
        excludes: JSON.stringify(['Lunch', 'Personal Shopping', 'Boat Riding (extra)', 'Camera Fee', 'Personal Expenses']),
        itinerary: JSON.stringify([
          { day: 1, title: 'Arrival & Lake Cruise', description: 'Arrive at Rangamati, check into lakeside resort. Afternoon boat cruise on Kaptai Lake. Visit Shuvolong Waterfall. Evening free to explore the local market.' },
          { day: 2, title: 'Cultural Exploration', description: 'Morning visit to tribal villages (Chakma, Marma). Explore Buddhist temples and monasteries. Afternoon visit to the Hanging Bridge and Tribal Cultural Institute.' },
          { day: 3, title: 'Nature & Departure', description: 'Morning visit to Tribal Museum and handicraft shopping. Afternoon departure with beautiful memories of the hill tracts.' },
        ]),
        highlights: JSON.stringify(['Kaptai Lake - Largest Man-made Lake in Bangladesh', 'Tribal Cultural Experience', 'Shuvolong Waterfall', 'Buddhist Heritage Sites', 'Indigenous Handicraft Shopping', 'Hanging Bridge']),
        rating: 4.6,
        reviewCount: 76,
        bookedCount: 423,
        status: 'active',
      },
    }),
    prisma.tourPackage.create({
      data: {
        title: "Saint Martin's Island Escape",
        slug: 'saint-martins-island-escape',
        description: "Escape to Bangladesh's only coral island, Saint Martin's. This 3-day tropical getaway offers pristine beaches, crystal-clear turquoise waters, coconut groves, and the chance to see dolphins. Snorkel through vibrant coral reefs, enjoy fresh seafood, and experience the ultimate island paradise.",
        shortDesc: "Bangladesh's only coral island - turquoise waters & coral reefs",
        location: "Saint Martin's Island",
        country: "Bangladesh",
        duration: "3 Days / 2 Nights",
        durationDays: 3,
        category: 'beach',
        difficulty: 'Easy',
        maxTravelers: 18,
        pricePerPerson: 9500,
        groupPrice: 8000,
        discount: 12,
        featured: true,
        popular: true,
        seasonalOffer: true,
        seasonalDiscount: 20,
        image: '/images/tour-saint-martin.jpg',
        images: JSON.stringify(['/images/tour-saint-martin.jpg', '/images/gallery-adventure.jpg']),
        includes: JSON.stringify(['Resort/Cottage Accommodation (2 nights)', 'All Meals', 'Ship/Launch Tickets', 'Beach Bonfire Night', 'Snorkeling Gear', 'Glass Boat Ride', 'Coconut Water', 'Tour Guide']),
        excludes: JSON.stringify(['Personal Expenses', 'Camera Fee', 'Extra Water Activities', 'Shopping', 'Motorbike Rent']),
        itinerary: JSON.stringify([
          { day: 1, title: 'Island Arrival', description: 'Morning ship departure from Teknaf. Arrive at Saint Martin Island by afternoon. Check into beachfront cottage. Evening beach walk and sunset viewing. Beach bonfire with BBQ dinner.' },
          { day: 2, title: 'Coral Reef Exploration', description: 'Morning snorkeling at Chera Dwip (separated island). Glass boat ride to see coral reefs. Afternoon dolphin watching boat trip. Evening stargazing on the beach.' },
          { day: 3, title: 'Leisure & Departure', description: 'Free morning for swimming, sunbathing, or coconut grove walk. Afternoon ship departure back to Teknaf. Evening arrival at Teknaf.' },
        ]),
        highlights: JSON.stringify(["Bangladesh's Only Coral Island", 'Crystal Clear Turquoise Water', 'Vibrant Coral Reefs', 'Dolphin Watching', 'Chera Dwip Exploration', 'Beach Bonfire Night']),
        rating: 4.7,
        reviewCount: 98,
        bookedCount: 612,
        status: 'active',
      },
    }),
    prisma.tourPackage.create({
      data: {
        title: 'Sajek Valley Cloud Adventure',
        slug: 'sajek-valley-cloud-adventure',
        description: "Touch the clouds at Sajek Valley, known as the 'Roof of Rangamati.' This 2-day adventure takes you to one of the highest and most beautiful places in Bangladesh. Wake up above the clouds, hike through verdant hills, interact with indigenous Lusai and Chakma communities, and witness breathtaking sunrises and sunsets.",
        shortDesc: "Above the clouds - Bangladesh's highest tourist destination",
        location: 'Sajek Valley',
        country: "Bangladesh",
        duration: "2 Days / 1 Night",
        durationDays: 2,
        category: 'adventure',
        difficulty: 'Moderate',
        maxTravelers: 12,
        pricePerPerson: 5500,
        groupPrice: 4800,
        discount: 8,
        featured: false,
        popular: true,
        image: '/images/tour-sajek.jpg',
        images: JSON.stringify(['/images/tour-sajek.jpg']),
        includes: JSON.stringify(['Cottage/Resort Stay (1 night)', 'Breakfast & Dinner', '4WD Jeep Transfer', 'Ruillui Para Visit', 'Konglak Hill Viewpoint', 'Local Guide', 'Travel Insurance']),
        excludes: JSON.stringify(['Lunch', 'Personal Expenses', 'Camera Fee', 'Tips', 'Extra Snacks']),
        itinerary: JSON.stringify([
          { day: 1, title: 'Journey to the Clouds', description: 'Early morning departure from Khagrachhari. Scenic 4WD jeep ride through mountain roads. Arrive at Sajek by afternoon. Visit Ruillui Para (Lusai village). Evening sunset from the helipad viewpoint.' },
          { day: 2, title: 'Sunrise & Return', description: 'Wake up early for the spectacular sunrise above the clouds. Morning hike to Konglak Hill viewpoint. Breakfast with panoramic views. Afternoon departure to Khagrachhari.' },
        ]),
        highlights: JSON.stringify(['Above the Clouds Experience', 'Spectacular Sunrise & Sunset', 'Konglak Hill Viewpoint', 'Indigenous Lusai Village', '4WD Mountain Jeep Ride', 'Panoramic Hill Views']),
        rating: 4.8,
        reviewCount: 67,
        bookedCount: 389,
        status: 'active',
      },
    }),
    prisma.tourPackage.create({
      data: {
        title: 'Sylhet Tea Garden & Nature',
        slug: 'sylhet-tea-garden-nature',
        description: "Immerse yourself in the lush green tea gardens of Sylhet. This 3-day tour takes you through endless tea estates, the Ratargul freshwater swamp forest (only one in South Asia), Jaflong stone collection area, and the stunning Bisnakandi. Experience the harmony of nature and Bengali culture.",
        shortDesc: "Endless tea gardens, Ratargul swamp forest & Jaflong stones",
        location: 'Sylhet',
        country: "Bangladesh",
        duration: "3 Days / 2 Nights",
        durationDays: 3,
        category: 'nature',
        difficulty: 'Easy',
        maxTravelers: 20,
        pricePerPerson: 7800,
        groupPrice: 6500,
        discount: 10,
        featured: true,
        popular: true,
        image: '/images/tour-sylhet.jpg',
        images: JSON.stringify(['/images/tour-sylhet.jpg']),
        includes: JSON.stringify(['Hotel Accommodation (2 nights)', 'Breakfast & Dinner', 'Tea Garden Visit', 'Ratargul Swamp Forest Boat', 'Jaflong Visit', 'Bisnakandi Trip', 'Local Transport', 'Tour Guide']),
        excludes: JSON.stringify(['Lunch', 'Boat Fee (additional)', 'Personal Expenses', 'Camera Fee', 'Shopping']),
        itinerary: JSON.stringify([
          { day: 1, title: 'Tea Garden Exploration', description: 'Arrive at Sylhet, check into resort. Afternoon visit to Sreemangal tea estates. Explore the Lawachara National Park. Evening at the resort.' },
          { day: 2, title: 'Ratargul & Jaflong', description: 'Early morning boat ride through Ratargul Swamp Forest. Afternoon visit to Jaflong stone collection area by the Piain River. Evening return to hotel.' },
          { day: 3, title: 'Bisnakandi & Departure', description: 'Morning trip to Bisnakandi for stunning rock formations and water views. Afternoon shopping for Sylheti specialties. Evening departure.' },
        ]),
        highlights: JSON.stringify(['Endless Green Tea Gardens', 'Ratargul - Only Freshwater Swamp Forest in South Asia', 'Jaflong Stone Collection', 'Bisnakandi Rock Formations', 'Lawachara National Park', 'Seven-layer Tea at Sreemangal']),
        rating: 4.7,
        reviewCount: 93,
        bookedCount: 567,
        status: 'active',
      },
    }),
    prisma.tourPackage.create({
      data: {
        title: 'Bandarban Hill Trekking',
        slug: 'bandarban-hill-trekking',
        description: "Challenge yourself with the ultimate hill trekking experience in Bandarban. This 4-day adventure covers Nilgiri Hills, Nafakhum Waterfall, Boga Lake, and tribal villages. Perfect for adventure enthusiasts who want to experience the raw beauty of Bangladesh's Chittagong Hill Tracts.",
        shortDesc: "Ultimate hill trekking - Nilgiri, Nafakhum & Boga Lake",
        location: 'Bandarban',
        country: "Bangladesh",
        duration: "4 Days / 3 Nights",
        durationDays: 4,
        category: 'adventure',
        difficulty: 'Hard',
        maxTravelers: 10,
        pricePerPerson: 12000,
        groupPrice: 10000,
        discount: 10,
        featured: false,
        popular: true,
        image: '/images/tour-bandarban.jpg',
        images: JSON.stringify(['/images/tour-bandarban.jpg', '/images/gallery-adventure.jpg']),
        includes: JSON.stringify(['Tent/Cottage Stay (3 nights)', 'All Meals', 'Trekking Guide', 'Local Porters', 'Nilgiri Hills Visit', 'Nafakhum Waterfall', 'Boga Lake', 'Tribal Village Tours', 'First Aid Kit']),
        excludes: JSON.stringify(['Personal Trekking Gear', 'Snacks & Beverages', 'Camera Fee', 'Insurance (additional)', 'Emergency Evacuation']),
        itinerary: JSON.stringify([
          { day: 1, title: 'Bandarban to Nilgiri', description: 'Arrive at Bandarban, brief orientation. Travel to Nilgiri Hills (highest resort in Bangladesh). Evening sunset from the hilltop. Night stay at Nilgiri resort.' },
          { day: 2, title: 'Trek to Nafakhum', description: 'Early morning trek through lush hills. Cross rivers and bamboo bridges. Arrive at the majestic Nafakhum Waterfall. Evening camping near the waterfall.' },
          { day: 3, title: 'Boga Lake & Tribal Villages', description: 'Morning trek to Boga Lake (natural lake at 3000ft). Visit Bawm and Mru tribal villages. Evening cultural exchange with locals.' },
          { day: 4, title: 'Return & Exploration', description: 'Morning visit to Shoilopropat waterfall. Afternoon return to Bandarban town. Visit Buddhist temples. Evening departure.' },
        ]),
        highlights: JSON.stringify(['Nilgiri - Highest Resort in Bangladesh', 'Nafakhum Waterfall Trek', 'Boga Lake at 3000ft', 'Tribal Village Experience', 'Bamboo Bridge Adventure', 'Shoilopropat Waterfall']),
        rating: 4.9,
        reviewCount: 54,
        bookedCount: 312,
        status: 'active',
      },
    }),
    prisma.tourPackage.create({
      data: {
        title: 'Historic Paharpur Heritage Tour',
        slug: 'historic-paharpur-heritage',
        description: "Explore Bangladesh's rich heritage with visits to ancient archaeological sites. This 2-day tour covers the UNESCO World Heritage Site of Paharpur (Somapura Mahavihara), Mahasthangarh (oldest city in Bangladesh), and traditional Bengali rural life. A perfect blend of history, culture, and education.",
        shortDesc: "UNESCO Heritage Sites - ancient Buddhist civilization",
        location: 'Paharpur / Bogra',
        country: "Bangladesh",
        duration: "2 Days / 1 Night",
        durationDays: 2,
        category: 'heritage',
        difficulty: 'Easy',
        maxTravelers: 25,
        pricePerPerson: 4500,
        groupPrice: 3800,
        discount: 5,
        featured: false,
        popular: false,
        image: '/images/tour-paharpur.jpg',
        images: JSON.stringify(['/images/tour-paharpur.jpg']),
        includes: JSON.stringify(['Hotel Stay (1 night)', 'Breakfast', 'All Transport', 'Paharpur Entry Fee', 'Mahasthangarh Visit', 'Local Guide', 'Heritage Booklet']),
        excludes: JSON.stringify(['Lunch & Dinner', 'Personal Expenses', 'Camera Fee', 'Shopping']),
        itinerary: JSON.stringify([
          { day: 1, title: 'Paharpur UNESCO Site', description: 'Depart from Dhaka. Arrive at Paharpur and explore Somapura Mahavihara, one of the largest Buddhist monasteries south of the Himalayas. Afternoon visit to nearby sites. Evening check-in at hotel.' },
          { day: 2, title: 'Mahasthangarh & Return', description: 'Morning visit to Mahasthangarh, the ancient capital of Pundravardhana. Explore the archaeological museum and fortress walls. Afternoon visit to traditional village. Evening return to Dhaka.' },
        ]),
        highlights: JSON.stringify(['UNESCO World Heritage Site', 'Somapura Mahavihara - Ancient Buddhist Monastery', 'Mahasthangarh - Oldest City', 'Archaeological Museum', 'Traditional Rural Life', 'Educational Heritage Tour']),
        rating: 4.5,
        reviewCount: 42,
        bookedCount: 198,
        status: 'active',
      },
    }),
  ]);

  // Create reviews
  await Promise.all([
    prisma.review.create({
      data: {
        userId: user1.id,
        tourPackageId: packages[0].id,
        rating: 5,
        title: "Absolutely Amazing Experience!",
        comment: "The Cox's Bazar tour was beyond my expectations. The beach was stunning, the food was delicious, and our guide was incredibly knowledgeable. The sunset at Himchari was the highlight of my trip. Highly recommended!",
        isVerified: true,
      },
    }),
    prisma.review.create({
      data: {
        userId: user2.id,
        tourPackageId: packages[1].id,
        rating: 5,
        title: "Once in a Lifetime Adventure",
        comment: "The Sundarbans trip was magical. We spotted a Royal Bengal Tiger from the watchtower! The boat cruise through the mangroves was serene, and the folk music evening onboard was a beautiful touch. Will definitely come again!",
        isVerified: true,
      },
    }),
    prisma.review.create({
      data: {
        userId: user1.id,
        tourPackageId: packages[3].id,
        rating: 4,
        title: "Island Paradise",
        comment: "Saint Martin's Island is truly a paradise. The water was crystal clear, and snorkeling at Chera Dwip was an unforgettable experience. The only suggestion would be to improve the cottage facilities slightly. Overall, a wonderful trip!",
        isVerified: true,
      },
    }),
    prisma.review.create({
      data: {
        userId: user2.id,
        tourPackageId: packages[5].id,
        rating: 5,
        title: "Tea Garden Heaven",
        comment: "Sylhet exceeded all my expectations. The tea gardens looked like something out of a movie. Ratargul Swamp Forest was a unique experience - floating through the forest in a boat was magical. The seven-layer tea at Sreemangal was a delightful surprise!",
        isVerified: true,
      },
    }),
    prisma.review.create({
      data: {
        userId: user1.id,
        tourPackageId: packages[4].id,
        rating: 5,
        title: "Above the Clouds!",
        comment: "Waking up above the clouds at Sajek Valley was a surreal experience. The sunrise was breathtaking, and the Lusai village visit was very insightful. The jeep ride through the mountains was thrilling. A must-visit destination!",
        isVerified: true,
      },
    }),
    prisma.review.create({
      data: {
        userId: user2.id,
        tourPackageId: packages[6].id,
        rating: 5,
        title: "Ultimate Adventure",
        comment: "The Bandarban trekking was challenging but incredibly rewarding. Nafakhum Waterfall was majestic, and camping under the stars near the waterfall was a once-in-a-lifetime experience. The guides were professional and supportive throughout!",
        isVerified: true,
      },
    }),
  ]);

  // Create blog posts
  await Promise.all([
    prisma.blogPost.create({
      data: {
        title: "Top 10 Must-Visit Destinations in Bangladesh",
        slug: "top-10-must-visit-destinations-bangladesh",
        excerpt: "Discover the hidden gems of Bangladesh from the world's longest beach to mystical mangrove forests.",
        content: `Bangladesh is a land of incredible natural beauty and rich cultural heritage. From the golden beaches of Cox's Bazar to the mystical mangrove forests of the Sundarbans, this country offers a diverse range of experiences for every type of traveler.\n\n## 1. Cox's Bazar\nThe world's longest natural sea beach stretching over 120 kilometers of golden sand.\n\n## 2. Sundarbans\nA UNESCO World Heritage Site and home to the majestic Royal Bengal Tiger.\n\n## 3. Sylhet Tea Gardens\nEndless green tea estates that look like a green carpet rolling over hills.\n\n## 4. Rangamati Hill Tracts\nEmerald lakes surrounded by lush green mountains and tribal culture.\n\n## 5. Saint Martin's Island\nBangladesh's only coral island with crystal clear turquoise waters.\n\n## 6. Sajek Valley\nKnown as the 'Roof of Rangamati' where you can literally touch the clouds.\n\n## 7. Bandarban\nAdventure capital with trekking trails, waterfalls, and tribal villages.\n\n## 8. Paharpur\nUNESCO World Heritage Site with ancient Buddhist monastery ruins.\n\n## 9. Old Dhaka\nA vibrant maze of streets, street food, and centuries-old architecture.\n\n## 10. Kuakata\nA rare beach where you can see both sunrise and sunset over the Bay of Bengal.`,
        image: '/images/gallery-banner.jpg',
        author: 'Go Green Tours Team',
        category: 'Travel Guide',
        tags: JSON.stringify(['Bangladesh', 'Travel', 'Destinations', 'Guide']),
        viewCount: 2340,
      },
    }),
    prisma.blogPost.create({
      data: {
        title: "Complete Guide to Cox's Bazar Travel",
        slug: "complete-guide-coxs-bazar-travel",
        excerpt: "Everything you need to know before planning your Cox's Bazar trip - best time to visit, where to stay, and what to do.",
        content: `Planning a trip to Cox's Bazar? Here's your complete guide to making the most of your visit to the world's longest natural sea beach.\n\n## Best Time to Visit\nThe ideal time to visit Cox's Bazar is from October to March when the weather is pleasant and humidity is low.\n\n## Where to Stay\nFrom luxury beachfront resorts to budget-friendly guesthouses, Cox's Bazar offers accommodation for every budget.\n\n## Top Activities\n- Beach walks and swimming\n- Surfing lessons\n- Marine Drive road trip\n- Himchari National Park\n- Inani Beach exploration\n- Seafood dining\n- Burmese Market shopping\n\n## Local Cuisine\nDon't miss the fresh seafood, especially the grilled fish, prawns, and traditional Bangladeshi dishes.\n\n## Travel Tips\n- Carry sunscreen and light cotton clothing\n- Bargain at local markets\n- Try to catch the sunset at Laboni Point\n- Book hotels in advance during peak season`,
        image: '/images/tour-coxs-bazar.jpg',
        author: 'Go Green Tours Team',
        category: 'Travel Tips',
        tags: JSON.stringify(['Cox\'s Bazar', 'Guide', 'Beach', 'Travel Tips']),
        viewCount: 1890,
      },
    }),
    prisma.blogPost.create({
      data: {
        title: "Sundarbans: The Magical Mangrove Forest",
        slug: "sundarbans-magical-mangrove-forest",
        excerpt: "Explore the world's largest mangrove forest and its incredible biodiversity including the Royal Bengal Tiger.",
        content: `The Sundarbans is the world's largest mangrove forest spanning across Bangladesh and India. It's a UNESCO World Heritage Site and one of the most biodiverse regions on Earth.\n\n## Wildlife\n- Royal Bengal Tiger (approximately 114 in Bangladesh Sundarbans)\n- Saltwater Crocodiles\n- Irrawaddy Dolphins\n- Over 260 species of birds\n- Monitor Lizards\n- Various species of fish and crustaceans\n\n## Why Visit\nThe Sundarbans offers a unique ecosystem that cannot be found anywhere else in the world. The dense mangrove forest, winding rivers, and abundant wildlife make it a paradise for nature lovers and photographers.\n\n## Best Time to Visit\nNovember to February is the ideal time when the weather is dry and wildlife spotting is easier.\n\n## Conservation\nLearn about ongoing conservation efforts and how sustainable tourism is helping protect this fragile ecosystem.`,
        image: '/images/tour-sundarbans.jpg',
        author: 'Go Green Tours Team',
        category: 'Nature',
        tags: JSON.stringify(['Sundarbans', 'Nature', 'Wildlife', 'Mangrove']),
        viewCount: 1567,
      },
    }),
  ]);

  console.log('Seed data created successfully!');
  console.log(`Created ${packages.length} tour packages`);
  console.log('Created 3 users');
  console.log('Created 6 reviews');
  console.log('Created 3 blog posts');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
