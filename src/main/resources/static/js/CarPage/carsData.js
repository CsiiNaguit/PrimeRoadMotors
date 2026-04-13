const carDatabase = [
    // FORD
    {
        id: 1,
        brand: "Ford",
        name: "Everest",
        model: "Ford Everest",
        seats: 7,
        topSpeed: 180,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Diesel",
        images: [
            
            "../Assets/CarPage/ford/ford-everest (1).png",
            "../Assets/CarPage/ford/ford-everest (2).png",
            "../Assets/CarPage/ford/ford-everest (3).png",
            "../Assets/CarPage/ford/ford-everest (4).png",
            "../Assets/CarPage/ford/ford-everest (5).png"
        ],
        price: 52000,
        year: 2024,
        condition: "New",
        rating: 4.5,
        description: "The Ford Everest is a premium 7-seater SUV built for adventure and family comfort. With robust off-road capabilities and refined on-road manners, it's the perfect companion for both city drives and weekend escapes.",
        reviews: [
            { username: "AdventureSeeker99", rating: 5, comment: "Perfect family SUV! Handles both city and off-road like a champ." },
            { username: "JohnDriver", rating: 4, comment: "Great features and comfortable ride. Could be more fuel efficient." },
            { username: "SarahMom", rating: 5, comment: "Love the space and safety features. Best purchase this year!" }
        ],
        inGarage: false
    },
    {
        id: 2,
        brand: "Ford",
        name: "Explorer",
        model: "Ford Explorer",
        seats: 7,
        topSpeed: 210,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/ford/ford-explorer (1).png",
            "../Assets/CarPage/ford/ford-explorer (2).png",
            "../Assets/CarPage/ford/ford-explorer (3).png",
            "../Assets/CarPage/ford/ford-explorer (4).png",
            "../Assets/CarPage/ford/ford-explorer (5).png"
        ],
        price: 48000,
        year: 2024,
        condition: "New",
        rating: 4.3,
        description: "The Ford Explorer combines American muscle with modern technology. This full-size SUV offers spacious interiors, advanced safety features, and powerful performance for the whole family.",
        reviews: [
            { username: "MikeTexas", rating: 4, comment: "Solid SUV with plenty of power. Interior is very comfortable." },
            { username: "FamilyFirst", rating: 5, comment: "Amazing for road trips! Kids love the entertainment system." }
        ],
        inGarage: false
    },
    {
        id: 3,
        brand: "Ford",
        name: "Mustang",
        model: "Ford Mustang",
        seats: 4,
        topSpeed: 250,
        transmission: "Manual",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/ford/ford-mustang (1).png",
            "../Assets/CarPage/ford/ford-mustang (2).png",
            "../Assets/CarPage/ford/ford-mustang (3).png",
            "../Assets/CarPage/ford/ford-mustang (4).png",
            "../Assets/CarPage/ford/ford-mustang (5).png"
        ],
        price: 65000,
        year: 2024,
        condition: "New",
        rating: 4.8,
        description: "An American icon. The Ford Mustang delivers raw power, stunning design, and an unforgettable driving experience. This muscle car is engineered for those who live life in the fast lane.",
        reviews: [
            { username: "SpeedDemon", rating: 5, comment: "Dream car! The sound alone is worth it. Pure driving pleasure." },
            { username: "ClassicCarLover", rating: 5, comment: "Modern performance meets timeless design. Absolutely love it!" },
            { username: "RaceTrackJunkie", rating: 4, comment: "Incredible performance but fuel consumption is high as expected." }
        ],
        inGarage: false
    },
    {
        id: 4,
        brand: "Ford",
        name: "Ranger",
        model: "Ford Ranger",
        seats: 5,
        topSpeed: 170,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Diesel",
        images: [
            "../Assets/CarPage/ford/ford-ranger (1).png",
            "../Assets/CarPage/ford/ford-ranger (2).png",
            "../Assets/CarPage/ford/ford-ranger (3).png",
            "../Assets/CarPage/ford/ford-ranger (4).png",
            "../Assets/CarPage/ford/ford-ranger (5).png"
        ],
        price: 38000,
        year: 2023,
        condition: "Used",
        rating: 4.6,
        description: "The Ford Ranger is a rugged and capable pickup truck that's equally at home on the worksite and on weekend adventures. Built tough with modern comfort and technology.",
        reviews: [
            { username: "WorkHorse", rating: 5, comment: "Best work truck I've owned. Reliable and powerful." },
            { username: "OutdoorGuy", rating: 4, comment: "Great for camping trips. Handles rough terrain well." }
        ],
        inGarage: false
    },
    {
        id: 5,
        brand: "Ford",
        name: "Transit",
        model: "Ford Transit",
        seats: 12,
        topSpeed: 140,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Diesel",
        images: [
            "../Assets/CarPage/ford/ford-transit (1).png",
            "../Assets/CarPage/ford/ford-transit (2).png",
            "../Assets/CarPage/ford/ford-transit (3).png",
            "../Assets/CarPage/ford/ford-transit (4).png",
            "../Assets/CarPage/ford/ford-transit (5).png"
        ],
        price: 42000,
        year: 2024,
        condition: "New",
        rating: 4.4,
        description: "The Ford Transit is the ultimate commercial van solution. With customizable configurations, exceptional cargo space, and advanced safety features, it's perfect for businesses and large families.",
        reviews: [
            { username: "BusinessOwner", rating: 5, comment: "Perfect for my delivery business. Very reliable!" },
            { username: "VanLife", rating: 4, comment: "Great platform for conversion. Spacious and well-built." }
        ],
        inGarage: false
    },

    // HONDA
    {
        id: 6,
        brand: "Honda",
        name: "Accord",
        model: "Honda Accord",
        seats: 5,
        topSpeed: 200,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/honda/honda-accord (1).png",
            "../Assets/CarPage/honda/honda-accord (2).png",
            "../Assets/CarPage/honda/honda-accord (3).png",
            "../Assets/CarPage/honda/honda-accord (4).png",
            "../Assets/CarPage/honda/honda-accord (5).png"
        ],
        price: 32000,
        year: 2024,
        condition: "New",
        rating: 4.7,
        description: "The Honda Accord is a refined midsize sedan that balances performance, comfort, and efficiency. With cutting-edge technology and Honda's legendary reliability, it's the smart choice for discerning drivers.",
        reviews: [
            { username: "DailyCommuter", rating: 5, comment: "Smooth, reliable, and fuel-efficient. Perfect daily driver!" },
            { username: "TechSavvy", rating: 4, comment: "Love the tech features. Very comfortable for long drives." },
            { username: "HondaFan", rating: 5, comment: "Another great Accord! Never disappoints." }
        ],
        inGarage: false
    },
    {
        id: 7,
        brand: "Honda",
        name: "Brio",
        model: "Honda Brio",
        seats: 5,
        topSpeed: 160,
        transmission: "Manual",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/honda/honda-brio (1).png",
            "../Assets/CarPage/honda/honda-brio (2).png",
            "../Assets/CarPage/honda/honda-brio (3).png",
            "../Assets/CarPage/honda/honda-brio (4).png",
            "../Assets/CarPage/honda/honda-brio (5).png"
        ],
        price: 15000,
        year: 2023,
        condition: "Used",
        rating: 4.2,
        description: "The Honda Brio is a compact hatchback that's perfect for city driving. With excellent fuel economy, nimble handling, and surprising interior space, it's the ideal urban companion.",
        reviews: [
            { username: "CityDriver", rating: 4, comment: "Great for parking in tight spaces. Very economical!" },
            { username: "FirstTimeBuyer", rating: 5, comment: "Perfect first car! Easy to drive and maintain." }
        ],
        inGarage: false
    },
    {
        id: 8,
        brand: "Honda",
        name: "City",
        model: "Honda City",
        seats: 5,
        topSpeed: 180,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/honda/honda-city (1).png",
            "../Assets/CarPage/honda/honda-city (2).png",
            "../Assets/CarPage/honda/honda-city (3).png",
            "../Assets/CarPage/honda/honda-city (4).png",
            "../Assets/CarPage/honda/honda-city (5).png"
        ],
        price: 22000,
        year: 2024,
        condition: "New",
        rating: 4.5,
        description: "The Honda City is a stylish compact sedan that offers premium features at an accessible price point. With a spacious cabin, advanced safety systems, and Honda's proven reliability.",
        reviews: [
            { username: "YoungProfessional", rating: 5, comment: "Looks great and drives even better. Very happy with my purchase!" },
            { username: "PracticalBuyer", rating: 4, comment: "Good value for money. Spacious and comfortable." }
        ],
        inGarage: false
    },
    {
        id: 9,
        brand: "Honda",
        name: "Civic",
        model: "Honda Civic",
        seats: 5,
        topSpeed: 220,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/honda/honda-civic (1).png",
            "../Assets/CarPage/honda/honda-civic (2).png",
            "../Assets/CarPage/honda/honda-civic (3).png",
            "../Assets/CarPage/honda/honda-civic (4).png",
            "../Assets/CarPage/honda/honda-civic (5).png"
        ],
        price: 28000,
        year: 2024,
        condition: "New",
        rating: 4.8,
        description: "The Honda Civic is a legendary compact car that sets the standard for its class. With sporty styling, engaging performance, and cutting-edge technology, it's fun to drive every day.",
        reviews: [
            { username: "CarEnthusiast", rating: 5, comment: "Best Civic generation yet! Fun to drive and practical." },
            { username: "ReliabilityFirst", rating: 5, comment: "You can't go wrong with a Civic. Proven track record." },
            { username: "ModderLife", rating: 4, comment: "Great platform for modifications. Tons of aftermarket support." }
        ],
        inGarage: false
    },
    {
        id: 10,
        brand: "Honda",
        name: "CR-V",
        model: "Honda CR-V",
        seats: 7,
        topSpeed: 190,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/honda/honda-crv (1).png",
            "../Assets/CarPage/honda/honda-crv (2).png",
            "../Assets/CarPage/honda/honda-crv (3).png",
            "../Assets/CarPage/honda/honda-crv (4).png",
            "../Assets/CarPage/honda/honda-crv (5).png"
        ],
        price: 35000,
        year: 2024,
        condition: "New",
        rating: 4.6,
        description: "The Honda CR-V is a versatile crossover SUV that excels in comfort, space, and practicality. Perfect for families who need room without compromising on driving dynamics.",
        reviews: [
            { username: "SuburbanParent", rating: 5, comment: "Perfect family car! Spacious, safe, and reliable." },
            { username: "WeekendWarrior", rating: 4, comment: "Good cargo space for all our outdoor gear. Drives well too." }
        ],
        inGarage: false
    },

    // MITSUBISHI
    {
        id: 11,
        brand: "Mitsubishi",
        name: "Lancer",
        model: "Mitsubishi Lancer",
        seats: 5,
        topSpeed: 200,
        transmission: "Manual",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/mitsubishi/mitsubishi-lancer (1).png",
            "../Assets/CarPage/mitsubishi/mitsubishi-lancer (2).png",
            "../Assets/CarPage/mitsubishi/mitsubishi-lancer (3).png",
            "../Assets/CarPage/mitsubishi/mitsubishi-lancer (4).png",
            "../Assets/CarPage/mitsubishi/mitsubishi-lancer (5).png"
        ],
        price: 18000,
        year: 2022,
        condition: "Used",
        rating: 4.3,
        description: "The Mitsubishi Lancer is a sporty compact sedan with a racing heritage. Offering agile handling and reliable performance, it's a favorite among driving enthusiasts.",
        reviews: [
            { username: "RallyFan", rating: 5, comment: "Love the sporty feel! Reminds me of the Evo heritage." },
            { username: "BudgetRacer", rating: 4, comment: "Great value for a fun car. Handles corners well." }
        ],
        inGarage: false
    },
    {
        id: 12,
        brand: "Mitsubishi",
        name: "Mirage",
        model: "Mitsubishi Mirage",
        seats: 5,
        topSpeed: 150,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/mitsubishi/mitsubishi-mirage (1).png",
            "../Assets/CarPage/mitsubishi/mitsubishi-mirage (2).png",
            "../Assets/CarPage/mitsubishi/mitsubishi-mirage (3).png",
            "../Assets/CarPage/mitsubishi/mitsubishi-mirage (4).png",
            "../Assets/CarPage/mitsubishi/mitsubishi-mirage (5).png"
        ],
        price: 14000,
        year: 2023,
        condition: "Used",
        rating: 4.0,
        description: "The Mitsubishi Mirage is an ultra-efficient subcompact car that's perfect for budget-conscious drivers. With excellent fuel economy and easy maneuverability, it's ideal for city commuting.",
        reviews: [
            { username: "EcoDriver", rating: 4, comment: "Amazing fuel economy! Pays for itself in gas savings." },
            { username: "StudentLife", rating: 4, comment: "Affordable and reliable. Perfect for my needs." }
        ],
        inGarage: false
    },
    {
        id: 13,
        brand: "Mitsubishi",
        name: "Montero",
        model: "Mitsubishi Montero",
        seats: 7,
        topSpeed: 175,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Diesel",
        images: [
            "../Assets/CarPage/mitsubishi/mitsubishi-montero (1).png",
            "../Assets/CarPage/mitsubishi/mitsubishi-montero (2).png",
            "../Assets/CarPage/mitsubishi/mitsubishi-montero (3).png",
            "../Assets/CarPage/mitsubishi/mitsubishi-montero (4).png",
            "../Assets/CarPage/mitsubishi/mitsubishi-montero (5).png"
        ],
        price: 45000,
        year: 2024,
        condition: "New",
        rating: 4.5,
        description: "The Mitsubishi Montero is a legendary off-road SUV with superior 4WD capabilities. Built to conquer any terrain while providing comfort and luxury for seven passengers.",
        reviews: [
            { username: "OffRoadKing", rating: 5, comment: "Beast off-road! Nothing can stop this machine." },
            { username: "FamilyAdventurer", rating: 4, comment: "Perfect for our outdoor lifestyle. Tough and spacious." }
        ],
        inGarage: false
    },
    {
        id: 14,
        brand: "Mitsubishi",
        name: "Triton",
        model: "Mitsubishi Triton",
        seats: 5,
        topSpeed: 165,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Diesel",
        images: [
            "../Assets/CarPage/mitsubishi/mitsubishi-triton (1).png",
            "../Assets/CarPage/mitsubishi/mitsubishi-triton (2).png",
            "../Assets/CarPage/mitsubishi/mitsubishi-triton (3).png",
            "../Assets/CarPage/mitsubishi/mitsubishi-triton (4).png",
            "../Assets/CarPage/mitsubishi/mitsubishi-triton (5).png"
        ],
        price: 32000,
        year: 2024,
        condition: "New",
        rating: 4.4,
        description: "The Mitsubishi Triton is a rugged pickup truck that combines work capability with everyday drivability. Perfect for those who need a truck that's as tough as they are.",
        reviews: [
            { username: "Contractor", rating: 5, comment: "Reliable workhorse. Hauls everything I need." },
            { username: "WeekendBuilder", rating: 4, comment: "Great for DIY projects and weekend getaways." }
        ],
        inGarage: false
    },
    {
        id: 15,
        brand: "Mitsubishi",
        name: "Xpander",
        model: "Mitsubishi Xpander",
        seats: 7,
        topSpeed: 170,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/mitsubishi/mitsubishi-xpander (1).png",
            "../Assets/CarPage/mitsubishi/mitsubishi-xpander (2).png",
            "../Assets/CarPage/mitsubishi/mitsubishi-xpander (3).png",
            "../Assets/CarPage/mitsubishi/mitsubishi-xpander (4).png",
            "../Assets/CarPage/mitsubishi/mitsubishi-xpander (5).png"
        ],
        price: 25000,
        year: 2024,
        condition: "New",
        rating: 4.6,
        description: "The Mitsubishi Xpander is a versatile MPV that offers exceptional space and flexibility. Perfect for growing families who need room to expand without breaking the bank.",
        reviews: [
            { username: "BigFamily", rating: 5, comment: "So much space! Easy to fit everyone and their stuff." },
            { username: "PracticalParent", rating: 5, comment: "Best value for a 7-seater. Very satisfied!" }
        ],
        inGarage: false
    },

    // NISSAN
    {
        id: 16,
        brand: "Nissan",
        name: "Almera",
        model: "Nissan Almera",
        seats: 5,
        topSpeed: 175,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/nissan/nissan-almera (1).png",
            "../Assets/CarPage/nissan/nissan-almera (2).png",
            "../Assets/CarPage/nissan/nissan-almera (3).png",
            "../Assets/CarPage/nissan/nissan-almera (4).png",
            "../Assets/CarPage/nissan/nissan-almera (5).png"
        ],
        price: 19000,
        year: 2024,
        condition: "New",
        rating: 4.3,
        description: "The Nissan Almera is a practical sedan that offers comfort, efficiency, and modern features at an attractive price. Perfect for first-time buyers and practical families.",
        reviews: [
            { username: "SmartBuyer", rating: 4, comment: "Good value sedan. Comfortable and fuel-efficient." },
            { username: "NewDriver", rating: 5, comment: "Easy to drive and park. Great first car!" }
        ],
        inGarage: false
    },
    {
        id: 17,
        brand: "Nissan",
        name: "Altima",
        model: "Nissan Altima",
        seats: 5,
        topSpeed: 210,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/nissan/nissan-altima (1).png",
            "../Assets/CarPage/nissan/nissan-altima (2).png",
            "../Assets/CarPage/nissan/nissan-altima (3).png",
            "../Assets/CarPage/nissan/nissan-altima (4).png",
            "../Assets/CarPage/nissan/nissan-altima (5).png"
        ],
        price: 30000,
        year: 2024,
        condition: "New",
        rating: 4.5,
        description: "The Nissan Altima is a sophisticated midsize sedan with premium features and refined driving dynamics. Blending performance with efficiency and style.",
        reviews: [
            { username: "ExecutiveDrive", rating: 5, comment: "Luxurious feel without the luxury price tag. Love it!" },
            { username: "HighwayWarrior", rating: 4, comment: "Smooth highway cruiser. Very comfortable on long trips." }
        ],
        inGarage: false
    },
    {
        id: 18,
        brand: "Nissan",
        name: "Armada",
        model: "Nissan Armada",
        seats: 8,
        topSpeed: 195,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/nissan/nissan-armada (1).png",
            "../Assets/CarPage/nissan/nissan-armada (2).png",
            "../Assets/CarPage/nissan/nissan-armada (3).png",
            "../Assets/CarPage/nissan/nissan-armada (4).png",
            "../Assets/CarPage/nissan/nissan-armada (5).png"
        ],
        price: 58000,
        year: 2024,
        condition: "New",
        rating: 4.6,
        description: "The Nissan Armada is a full-size luxury SUV that commands attention. With powerful performance, premium comfort, and advanced technology for up to 8 passengers.",
        reviews: [
            { username: "LuxurySeeker", rating: 5, comment: "Feels like a luxury vehicle. Spacious and powerful!" },
            { username: "LargeFamilyDad", rating: 5, comment: "Finally, room for everyone! Great for road trips." }
        ],
        inGarage: false
    },
    {
        id: 19,
        brand: "Nissan",
        name: "Rogue",
        model: "Nissan Rogue",
        seats: 7,
        topSpeed: 185,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/nissan/nissan-rogue (1).png",
            "../Assets/CarPage/nissan/nissan-rogue (2).png",
            "../Assets/CarPage/nissan/nissan-rogue (3).png",
            "../Assets/CarPage/nissan/nissan-rogue (4).png",
            "../Assets/CarPage/nissan/nissan-rogue (5).png"
        ],
        price: 33000,
        year: 2024,
        condition: "New",
        rating: 4.4,
        description: "The Nissan Rogue is a versatile compact SUV that's perfect for active lifestyles. With innovative safety features, comfortable seating, and impressive fuel economy.",
        reviews: [
            { username: "SafetyFirst", rating: 5, comment: "ProPILOT Assist is amazing! Feels so safe." },
            { username: "ActiveFamily", rating: 4, comment: "Perfect size for our needs. Not too big, not too small." }
        ],
        inGarage: false
    },
    {
        id: 20,
        brand: "Nissan",
        name: "Sentra",
        model: "Nissan Sentra",
        seats: 5,
        topSpeed: 190,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/nissan/nissan-sentra (1).png",
            "../Assets/CarPage/nissan/nissan-sentra (2).png",
            "../Assets/CarPage/nissan/nissan-sentra (3).png",
            "../Assets/CarPage/nissan/nissan-sentra (4).png",
            "../Assets/CarPage/nissan/nissan-sentra (5).png"
        ],
        price: 21000,
        year: 2024,
        condition: "New",
        rating: 4.4,
        description: "The Nissan Sentra is a stylish compact sedan that delivers impressive value. With a premium interior, advanced tech, and sporty handling, it punches above its weight.",
        reviews: [
            { username: "ValueHunter", rating: 5, comment: "Can't believe how much car you get for the price!" },
            { username: "UrbanCommuter", rating: 4, comment: "Great for city driving. Handles traffic well." }
        ],
        inGarage: false
    },

    // SUZUKI
    {
        id: 21,
        brand: "Suzuki",
        name: "APV",
        model: "Suzuki APV",
        seats: 7,
        topSpeed: 145,
        transmission: "Manual",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/suzuki/suzuki-apv (1).png",
            "../Assets/CarPage/suzuki/suzuki-apv (2).png",
            "../Assets/CarPage/suzuki/suzuki-apv (3).png",
            "../Assets/CarPage/suzuki/suzuki-apv (4).png",
            "../Assets/CarPage/suzuki/suzuki-apv (5).png"
        ],
        price: 16000,
        year: 2023,
        condition: "Used",
        rating: 4.1,
        description: "The Suzuki APV is a practical and affordable MPV perfect for families and businesses. Offering spacious seating for seven and remarkable fuel efficiency.",
        reviews: [
            { username: "BusinessVan", rating: 4, comment: "Great for transporting goods and passengers. Very practical!" },
            { username: "BudgetFamily", rating: 4, comment: "Affordable and spacious. Does what we need." }
        ],
        inGarage: false
    },
    {
        id: 22,
        brand: "Suzuki",
        name: "Celerio",
        model: "Suzuki Celerio",
        seats: 5,
        topSpeed: 155,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/suzuki/suzuki-celerio (1).png",
            "../Assets/CarPage/suzuki/suzuki-celerio (2).png",
            "../Assets/CarPage/suzuki/suzuki-celerio (3).png",
            "../Assets/CarPage/suzuki/suzuki-celerio (4).png",
            "../Assets/CarPage/suzuki/suzuki-celerio (5).png"
        ],
        price: 12000,
        year: 2024,
        condition: "New",
        rating: 4.2,
        description: "The Suzuki Celerio is a compact city car that's big on efficiency and practicality. Perfect for navigating urban environments with ease and economy.",
        reviews: [
            { username: "CitySlicker", rating: 5, comment: "Perfect city car! Easy to park anywhere." },
            { username: "FuelSaver", rating: 4, comment: "Incredible fuel economy. Barely need to fill up!" }
        ],
        inGarage: false
    },
    {
        id: 23,
        brand: "Suzuki",
        name: "Jimny",
        model: "Suzuki Jimny",
        seats: 4,
        topSpeed: 145,
        transmission: "Manual",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/suzuki/suzuki-jimmy (1).png",
            "../Assets/CarPage/suzuki/suzuki-jimmy (2).png",
            "../Assets/CarPage/suzuki/suzuki-jimmy (3).png",
            "../Assets/CarPage/suzuki/suzuki-jimmy (4).png",
            "../Assets/CarPage/suzuki/suzuki-jimmy (5).png"
        ],
        price: 28000,
        year: 2024,
        condition: "New",
        rating: 4.7,
        description: "The Suzuki Jimny is a compact off-road legend. With genuine 4WD capability in a charming small package, it's perfect for adventure seekers who don't need a massive SUV.",
        reviews: [
            { username: "OffRoadCutie", rating: 5, comment: "So fun! Looks adorable but is seriously capable off-road." },
            { username: "TrailBlazer", rating: 5, comment: "Don't let the size fool you. This thing goes anywhere!" },
            { username: "RetroFan", rating: 4, comment: "Love the classic boxy design. Instant classic!" }
        ],
        inGarage: false
    },
    {
        id: 24,
        brand: "Suzuki",
        name: "Maruti",
        model: "Suzuki Maruti",
        seats: 7,
        topSpeed: 160,
        transmission: "Manual",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/suzuki/suzuki-maruti (1).png",
            "../Assets/CarPage/suzuki/suzuki-maruti (2).png",
            "../Assets/CarPage/suzuki/suzuki-maruti (3).png",
            "../Assets/CarPage/suzuki/suzuki-maruti (4).png",
            "../Assets/CarPage/suzuki/suzuki-maruti (5).png"
        ],
        price: 17000,
        year: 2023,
        condition: "Used",
        rating: 4.0,
        description: "The Suzuki Maruti is a reliable MPV that offers practical transportation for larger families. Known for its durability and low running costs.",
        reviews: [
            { username: "PracticalChoice", rating: 4, comment: "Reliable and economical. Gets the job done." },
            { username: "FamilyVan", rating: 4, comment: "Good space for the price. Easy to maintain." }
        ],
        inGarage: false
    },
    {
        id: 25,
        brand: "Suzuki",
        name: "Swift",
        model: "Suzuki Swift",
        seats: 5,
        topSpeed: 175,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/suzuki/suzuki-swift (1).png",
            "../Assets/CarPage/suzuki/suzuki-swift (2).png",
            "../Assets/CarPage/suzuki/suzuki-swift (3).png",
            "../Assets/CarPage/suzuki/suzuki-swift (4).png",
            "../Assets/CarPage/suzuki/suzuki-swift (5).png"
        ],
        price: 18000,
        year: 2024,
        condition: "New",
        rating: 4.5,
        description: "The Suzuki Swift is a sporty hatchback that's fun to drive and economical to run. With peppy performance and stylish design, it's perfect for enthusiastic drivers.",
        reviews: [
            { username: "ZippyDriver", rating: 5, comment: "So much fun to drive! Nimble and responsive." },
            { username: "HatchbackLover", rating: 4, comment: "Great little car. Sporty feel without the sports car price." }
        ],
        inGarage: false
    },

    // TOYOTA
    {
        id: 26,
        brand: "Toyota",
        name: "Camry",
        model: "Toyota Camry",
        seats: 5,
        topSpeed: 210,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/toyota/toyota-camry (1).png",
            "../Assets/CarPage/toyota/toyota-camry (2).png",
            "../Assets/CarPage/toyota/toyota-camry (3).png",
            "../Assets/CarPage/toyota/toyota-camry (4).png",
            "../Assets/CarPage/toyota/toyota-camry (5).png"
        ],
        price: 34000,
        year: 2024,
        condition: "New",
        rating: 4.7,
        description: "The Toyota Camry is a benchmark midsize sedan known for reliability, comfort, and value. With refined driving dynamics and premium features, it's a smart choice for any driver.",
        reviews: [
            { username: "ReliableRide", rating: 5, comment: "Can't go wrong with a Camry. Smooth, quiet, reliable." },
            { username: "LongTermOwner", rating: 5, comment: "Had three Camrys. Never let me down. Best sedan!" },
            { username: "ComfortSeeker", rating: 4, comment: "Very comfortable for long drives. Great highway car." }
        ],
        inGarage: false
    },
    {
        id: 27,
        brand: "Toyota",
        name: "Corolla",
        model: "Toyota Corolla",
        seats: 5,
        topSpeed: 185,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Gasoline",
        images: [
            "../Assets/CarPage/toyota/toyota-corolla (1).png",
            "../Assets/CarPage/toyota/toyota-corolla (2).png",
            "../Assets/CarPage/toyota/toyota-corolla (3).png",
            "../Assets/CarPage/toyota/toyota-corolla (4).png",
            "../Assets/CarPage/toyota/toyota-corolla (5).png"
        ],
        price: 23000,
        year: 2024,
        condition: "New",
        rating: 4.6,
        description: "The Toyota Corolla is the world's best-selling car for good reason. Offering legendary reliability, excellent fuel economy, and modern features at an accessible price.",
        reviews: [
            { username: "WiseBuyer", rating: 5, comment: "Best value in its class. Will last forever!" },
            { username: "EfficientDriver", rating: 5, comment: "Amazing MPG! And Toyota reliability is unbeatable." }
        ],
        inGarage: false
    },
    {
        id: 28,
        brand: "Toyota",
        name: "Fortuner",
        model: "Toyota Fortuner",
        seats: 7,
        topSpeed: 175,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Diesel",
        images: [
            "../Assets/CarPage/toyota/toyota-fortuner (1).png",
            "../Assets/CarPage/toyota/toyota-fortuner (2).png",
            "../Assets/CarPage/toyota/toyota-fortuner (3).png",
            "../Assets/CarPage/toyota/toyota-fortuner (4).png",
            "../Assets/CarPage/toyota/toyota-fortuner (5).png"
        ],
        price: 49000,
        year: 2024,
        condition: "New",
        rating: 4.8,
        description: "The Toyota Fortuner is a premium 7-seater SUV built on legendary reliability. Combining rugged capability with refined comfort, it's the ultimate family adventure vehicle.",
        reviews: [
            { username: "SUVKing", rating: 5, comment: "Best SUV in its class! Tough, reliable, and comfortable." },
            { username: "AdventureDad", rating: 5, comment: "Takes us anywhere we want to go. Absolute beast!" },
            { username: "LuxurySeeker", rating: 4, comment: "Premium feel with Toyota reliability. Perfect combo." }
        ],
        inGarage: false
    },
    {
        id: 29,
        brand: "Toyota",
        name: "Hilux",
        model: "Toyota Hilux",
        seats: 5,
        topSpeed: 170,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Diesel",
        images: [
            "../Assets/CarPage/toyota/toyota-hilux (1).png",
            "../Assets/CarPage/toyota/toyota-hilux (2).png",
            "../Assets/CarPage/toyota/toyota-hilux (3).png",
            "../Assets/CarPage/toyota/toyota-hilux (4).png",
            "../Assets/CarPage/toyota/toyota-hilux (5).png"
        ],
        price: 40000,
        year: 2024,
        condition: "New",
        rating: 4.9,
        description: "The Toyota Hilux is the indestructible pickup truck. Famous for its unbreakable reliability and go-anywhere capability, it's the truck that legends are made of.",
        reviews: [
            { username: "UnbreakableTruck", rating: 5, comment: "Nothing can kill a Hilux! Best truck ever made." },
            { username: "WorkWarrior", rating: 5, comment: "Absolute workhorse. Handles everything I throw at it." },
            { username: "GlobalTraveler", rating: 5, comment: "See these everywhere in the world. There's a reason!" }
        ],
        inGarage: false
    },
    {
        id: 30,
        brand: "Toyota",
        name: "Innova",
        model: "Toyota Innova",
        seats: 8,
        topSpeed: 165,
        transmission: "Automatic",
        kwh: "N/A",
        fuelType: "Diesel",
        images: [
            "../Assets/CarPage/toyota/toyota-innova (1).png",
            "../Assets/CarPage/toyota/toyota-innova (2).png",
            "../Assets/CarPage/toyota/toyota-innova (3).png",
            "../Assets/CarPage/toyota/toyota-innova (4).png",
            "../Assets/CarPage/toyota/toyota-innova (5).png"
        ],
        price: 35000,
        year: 2024,
        condition: "New",
        rating: 4.7,
        description: "The Toyota Innova is a versatile MPV that's perfect for large families. With comfortable seating for eight, excellent reliability, and Toyota's proven quality.",
        reviews: [
            { username: "BigFamilyLife", rating: 5, comment: "Finally, everyone fits comfortably! Great for long trips." },
            { username: "ReliableMPV", rating: 5, comment: "Toyota quality in an MPV. Can't ask for more!" },
            { username: "ComfortRide", rating: 4, comment: "Very comfortable middle row. Kids love it!" }
        ],
        inGarage: false
    }
];