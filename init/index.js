const mongoose = require("mongoose");
require("dotenv").config({ path: "../.env" });
const Post = require("../models/posts.js");

const samplePosts = [
    {
        title: "Sunday Morning Highway Blast",
        description: "Woke up at 5 AM and hit the Mumbai-Pune Expressway before traffic. The mist, the empty roads, and the roar of the engine — pure therapy. Nothing beats an early morning ride with zero traffic and full throttle freedom.",
        image: {
            url: "https://images.unsplash.com/photo-1673357688094-b8224b1b8200?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed1"
        },
        bikeName: "Royal Enfield Himalayan 411",
        bikeCC: 411,
        rideTags: ["Highway", "Sunday Cruise", "Early Morning"],
        location: "Mumbai-Pune Expressway",
        country: "India",
    },
    {
        title: "Ladakh Calling — Day 3 at Khardung La",
        description: "Crossed Khardung La at 18,380 ft. The air was thin, the road was brutal, and my Himalayan loved every second of it. This is what we ride for — moments that make you feel alive on top of the world.",
        image: {
            url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed2"
        },
        bikeName: "Royal Enfield Himalayan 450",
        bikeCC: 450,
        rideTags: ["Mountain", "Adventure", "Ladakh", "Offroad"],
        location: "Khardung La, Ladakh",
        country: "India",
    },
    {
        title: "Ghat Roads of Mahabaleshwar",
        description: "Twisted ghat roads, dense fog, and hairpin bends that test your cornering skills. Rode up to Mahabaleshwar with the crew last weekend. The view from the top was absolutely worth every corner.",
        image: {
            url: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed3"
        },
        bikeName: "Royal Enfield Classic 350",
        bikeCC: 350,
        rideTags: ["Ghat Road", "Group Ride", "Weekend"],
        location: "Mahabaleshwar, Maharashtra",
        country: "India",
    },
    {
        title: "Track Day at Kari Motor Speedway",
        description: "First ever track day experience at Kari Motor Speedway, Coimbatore. Pushed the Duke to its limits on a proper circuit. Knee down at turn 3 — best feeling ever. Already booked the next slot!",
        image: {
            url: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed4"
        },
        bikeName: "KTM Duke 390",
        bikeCC: 390,
        rideTags: ["Track Day", "Racing", "Sportsbike"],
        location: "Kari Motor Speedway, Coimbatore",
        country: "India",
    },
    {
        title: "Night Ride Through Pune City",
        description: "Empty roads at 2 AM, city lights reflecting on the wet asphalt after rain. Just me, my bike, and the city in its most peaceful form. Sometimes the best rides are unplanned.",
        image: {
            url: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed5"
        },
        bikeName: "Bajaj Pulsar NS160",
        bikeCC: 160,
        rideTags: ["Night Ride", "City", "Solo"],
        location: "Pune, Maharashtra",
        country: "India",
    },
    {
        title: "Coastal Ride — Konkan Highway",
        description: "Rode the entire Konkan coastline from Alibaug to Goa over 3 days. Sea on one side, coconut trees on the other, and perfect tarmac all the way. This route is criminally underrated by most riders.",
        image: {
            url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed6"
        },
        bikeName: "Royal Enfield Thunderbird 500",
        bikeCC: 500,
        rideTags: ["Coastal", "Road Trip", "Long Ride"],
        location: "Konkan Highway, Maharashtra",
        country: "India",
    },
    {
        title: "Spiti Valley Expedition",
        description: "14 days, 2400 km, and memories that will last a lifetime. Spiti Valley is not just a ride — it is a test of your will, your bike, and your soul. Every broken road was worth it for the views.",
        image: {
            url: "https://images.unsplash.com/photo-1673357688094-b8224b1b8200?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed7"
        },
        bikeName: "KTM Adventure 390",
        bikeCC: 390,
        rideTags: ["Adventure", "Offroad", "Mountain", "Long Ride"],
        location: "Spiti Valley, Himachal Pradesh",
        country: "India",
    },
    {
        title: "First Ride on the New R15",
        description: "Just picked up the new R15 V4 from the showroom. Did a quick 200 km shakedown run on the expressway. The slipper clutch, the quick shifter, the aerodynamics — this machine is absolutely insane for the price.",
        image: {
            url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed8"
        },
        bikeName: "Yamaha R15 V4",
        bikeCC: 155,
        rideTags: ["Sportsbike", "New Bike", "Highway"],
        location: "Nashik Highway, Maharashtra",
        country: "India",
    },
    {
        title: "Backroads of Coorg",
        description: "Coffee plantations, misty hills, and winding roads through Coorg. This is the kind of riding that reminds you why you fell in love with motorcycles in the first place. No rush, no destination, just the ride.",
        image: {
            url: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed9"
        },
        bikeName: "Honda CB500X",
        bikeCC: 500,
        rideTags: ["Backroads", "Nature", "Weekend", "Solo"],
        location: "Coorg, Karnataka",
        country: "India",
    },
    {
        title: "Sunrise at Tiger Hill — Darjeeling Ride",
        description: "Rode up to Tiger Hill in pitch darkness to catch the sunrise over Kanchenjunga. The cold was brutal but watching the first light hit the snow-capped peaks from the saddle of my bike was absolutely priceless.",
        image: {
            url: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed10"
        },
        bikeName: "Royal Enfield Bullet 350",
        bikeCC: 350,
        rideTags: ["Mountain", "Solo", "Sunrise", "Adventure"],
        location: "Tiger Hill, Darjeeling",
        country: "India",
    },
    {
        title: "Group Ride to Rann of Kutch",
        description: "15 riders, 3 days, and the vast white salt desert of Kutch. Riding across the Rann at sunset with your crew is an experience no words can fully describe. The silence of the desert is deafening.",
        image: {
            url: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed11"
        },
        bikeName: "Royal Enfield Meteor 350",
        bikeCC: 350,
        rideTags: ["Group Ride", "Desert", "Road Trip"],
        location: "Rann of Kutch, Gujarat",
        country: "India",
    },
    {
        title: "Delhi to Manali in 2 Days",
        description: "Pushed hard — Delhi to Manali in two days straight. Night riding through UP, then the climb through Kullu valley as the sun rose. Every muscle ached but the smile never left my face.",
        image: {
            url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed12"
        },
        bikeName: "Bajaj Dominar 400",
        bikeCC: 373,
        rideTags: ["Long Ride", "Highway", "Mountain", "Solo"],
        location: "Manali, Himachal Pradesh",
        country: "India",
    },
    {
        title: "Monsoon Ride Through Sahyadri",
        description: "Everyone says don't ride in the monsoon. We say they are missing out. The Sahyadri range during peak monsoon is a different world — waterfalls everywhere, green like you've never seen, and roads all to yourself.",
        image: {
            url: "https://images.unsplash.com/photo-1673357688094-b8224b1b8200?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed13"
        },
        bikeName: "KTM Duke 250",
        bikeCC: 250,
        rideTags: ["Monsoon", "Ghat Road", "Group Ride"],
        location: "Sahyadri Range, Maharashtra",
        country: "India",
    },
    {
        title: "Zero Traffic — 4 AM Expressway Run",
        description: "Set the alarm for 3:30 AM, geared up in the dark, and hit the expressway by 4. Clocked 140 kmph on an empty road with just the headlight cutting through the dark. This is the purest form of riding.",
        image: {
            url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed14"
        },
        bikeName: "Suzuki Gixxer SF 250",
        bikeCC: 250,
        rideTags: ["Night Ride", "Highway", "Solo", "Speed"],
        location: "Pune-Solapur Expressway",
        country: "India",
    },
    {
        title: "Riding the Old Silk Route — Sikkim",
        description: "The Old Silk Route in Sikkim is one of India's most scenic and underrated riding routes. Ancient trade paths now serve as motorcycle heaven — remote villages, Buddhist monasteries, and views that stop your breath.",
        image: {
            url: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed15"
        },
        bikeName: "Royal Enfield Himalayan 411",
        bikeCC: 411,
        rideTags: ["Adventure", "Offroad", "Mountain", "Long Ride"],
        location: "Old Silk Route, Sikkim",
        country: "India",
    },
    {
        title: "Evening Ride Along Marine Drive",
        description: "Nothing beats an evening cruise along Marine Drive in Mumbai. The sea breeze, the setting sun over the Arabian Sea, and the Queen's Necklace lighting up as dusk falls. Simple ride, unforgettable evening.",
        image: {
            url: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed16"
        },
        bikeName: "Honda CB Shine 125",
        bikeCC: 125,
        rideTags: ["City", "Coastal", "Evening", "Casual"],
        location: "Marine Drive, Mumbai",
        country: "India",
    },
    {
        title: "Leh to Pangong — The Blue Lake Ride",
        description: "The road from Leh to Pangong Tso is pure madness — rocky trails, river crossings, and altitude that makes your head spin. But the moment that electric blue lake comes into view, every struggle disappears instantly.",
        image: {
            url: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed17"
        },
        bikeName: "Royal Enfield Scram 411",
        bikeCC: 411,
        rideTags: ["Adventure", "Ladakh", "Offroad", "Mountain"],
        location: "Pangong Tso, Ladakh",
        country: "India",
    },
    {
        title: "Café Racer Weekend Build Ride",
        description: "Finally took out my custom café racer build for a proper weekend run after 3 months of garage work. New clip-ons, rear-set footpegs, and a fresh tune on the carb. She runs like a dream and turns every head on the road.",
        image: {
            url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed18"
        },
        bikeName: "Royal Enfield Thunderbird 350 Custom",
        bikeCC: 350,
        rideTags: ["Custom Build", "Café Racer", "Weekend"],
        location: "Bengaluru Outskirts, Karnataka",
        country: "India",
    },
    {
        title: "Rajasthan Desert Highway Cruise",
        description: "Straight roads that stretch to the horizon, golden sand dunes on both sides, and the afternoon sun blazing overhead. Rajasthan's desert highways are a completely different riding experience — raw, vast, and humbling.",
        image: {
            url: "https://images.unsplash.com/photo-1673357688094-b8224b1b8200?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed19"
        },
        bikeName: "Bajaj Dominar 250",
        bikeCC: 248,
        rideTags: ["Desert", "Highway", "Road Trip", "Cruise"],
        location: "Jaisalmer, Rajasthan",
        country: "India",
    },
    {
        title: "Chasing Waterfalls in Northeast India",
        description: "Meghalaya's living root bridges, Cherrapunji's waterfalls, and roads that barely exist on maps. Rode solo through Northeast India for 10 days and came back a completely different person. Highly recommend to every rider.",
        image: {
            url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed20"
        },
        bikeName: "Royal Enfield Classic 350",
        bikeCC: 350,
        rideTags: ["Adventure", "Solo", "Offroad", "Long Ride"],
        location: "Cherrapunji, Meghalaya",
        country: "India",
    },
    {
        title: "First Superbike Ride — CBR650R",
        description: "A friend let me ride his CBR650R for an hour on an empty stretch. Four cylinders screaming at 10,000 RPM, front wheel wanting to lift at every gear — I have never felt anything like it. Now I know what I am saving up for.",
        image: {
            url: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed21"
        },
        bikeName: "Honda CBR650R",
        bikeCC: 649,
        rideTags: ["Superbike", "Highway", "Speed", "First Ride"],
        location: "Hyderabad Outskirts, Telangana",
        country: "India",
    },
    {
        title: "Valley of Flowers — Uttarakhand Ride",
        description: "Rode up to the Valley of Flowers region during bloom season. The road from Joshimath to Govindghat is narrow, scenic, and absolutely magical. Parked the bike and trekked in — a combination every adventure rider must try.",
        image: {
            url: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed22"
        },
        bikeName: "KTM Adventure 390",
        bikeCC: 390,
        rideTags: ["Adventure", "Mountain", "Nature", "Offroad"],
        location: "Valley of Flowers, Uttarakhand",
        country: "India",
    },
    {
        title: "Midnight Run to Lonavala",
        description: "Spontaneous midnight plan with two friends — Pune to Lonavala at 11 PM. Empty expressway, cool mountain air, and maggi at a dhaba at 1 AM. These unplanned rides always end up being the best ones.",
        image: {
            url: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed23"
        },
        bikeName: "Yamaha FZ25",
        bikeCC: 249,
        rideTags: ["Night Ride", "Group Ride", "Spontaneous", "Weekend"],
        location: "Lonavala, Maharashtra",
        country: "India",
    },
    {
        title: "Bike Modding Reveal — Street Fighter Build",
        description: "6 months of work. New headlight cowl, fender eliminator, aftermarket exhaust, and a full custom paint job in matte black with gold accents. Finally revealing the street fighter build. Drop your thoughts in the comments!",
        image: {
            url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed24"
        },
        bikeName: "Bajaj Pulsar NS200 Custom",
        bikeCC: 199,
        rideTags: ["Custom Build", "Street Fighter", "Mod Reveal"],
        location: "Nagpur, Maharashtra",
        country: "India",
    },
    {
        title: "Ride to Hampi — Ancient Roads",
        description: "Hampi's boulder-strewn landscape looks like it was made for motorcycles. Rode down from Pune in two days, explored the ruins on the bike, and camped by the Tungabhadra river. History, culture, and riding all in one trip.",
        image: {
            url: "https://images.unsplash.com/photo-1673357688094-b8224b1b8200?q=80&w=687&auto=format&fit=crop",
            filename: "seed/seed25"
        },
        bikeName: "Royal Enfield Meteor 350",
        bikeCC: 350,
        rideTags: ["Road Trip", "Cultural", "Weekend", "Group Ride"],
        location: "Hampi, Karnataka",
        country: "India",
    },
];

async function seedDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected");

        await Post.deleteMany({});
        console.log("Old posts cleared");

        // samplePosts = samplePosts.map((obj) => ({...obj, author: "6a3a14ec8ed5a5e37ea1b89c"}));

        await Post.insertMany(samplePosts);
        console.log("Sample posts inserted successfully!");

        mongoose.connection.close();
    } catch (err) {
        console.error("Seeding error:", err);
        mongoose.connection.close();
    }
}

seedDB();