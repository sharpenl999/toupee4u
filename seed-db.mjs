import { initializeApp } from "firebase/app";
import { getFirestore, collection, doc, setDoc } from "firebase/firestore";

// --- ⚠️ PASTE YOUR FIREBASE CONFIG KEYS HERE ⚠️ ---
// Go to Firebase Console -> Project Settings -> Your apps -> SDK setup and configuration
const firebaseConfig = {
  apiKey: "AIzaSyA5rbrR8wV_siyYTNhpGEsm0xEeKs1g2QkM",
  authDomain: "toupee4u-1a71c.firebaseapp.com",
  projectId: "toupee4u-1a71c",
  storageBucket: "toupee4u-1a71c.firebasestorage.app",
  messagingSenderId: "629882568812",
  appId: "1:629882568812:web:94807e697e8c153bff9849"
};

// Initialize Firebase for this script
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Ideally this matches what you set in App.jsx, but 'default-app-id' is fine for prototype
const APP_ID = "default-app-id"; 

// --- DATA TO SEED ---

const EXPERTS = [
  {
    id: "elena",
    name: "Elena Rossi",
    role: "Master System Stylist",
    initials: "ER",
    color: "bg-purple-100 text-purple-800",
    status: "online",
    latestActivity: "New Tutorial: 'Fading the Temples'",
    bio: "Specializes in hairline recreation and invisible blending techniques."
  },
  {
    id: "chen",
    name: "Dr. Marcus Chen",
    role: "Dermatologist (Consultant)",
    initials: "MC",
    color: "bg-blue-100 text-blue-800",
    status: "offline",
    latestActivity: "Published: 'Water-Based vs. Acrylic Adhesives'",
    bio: "Ensures all recommended adhesives are safe for long-term skin contact."
  },
  {
    id: "james",
    name: "James Ford",
    role: "Lead Technician",
    initials: "JF",
    color: "bg-emerald-100 text-emerald-800",
    status: "busy",
    latestActivity: "Replied to: 'Can I swim with Ghost Bond?'",
    bio: "Focuses on the practical, day-to-day realities of active lifestyles."
  }
];

const ARTICLES = [
  {
    id: "art_01",
    type: "article",
    category: "Foundations",
    title: "The Ultimate Guide to Base Materials: Swiss Lace vs. Ultra-Thin Skin",
    author: "David G.",
    readTime: "8 min read",
    image: "bg-gray-200"
  },
  {
    id: "art_02",
    type: "article",
    category: "Adhesives",
    title: "Water-Based Bonding: Why It's Replacing Acrylics in 2025",
    author: "Dr. Marcus Chen",
    readTime: "5 min read",
    image: "bg-gray-300"
  },
  {
    id: "art_03",
    type: "article",
    category: "Maintenance",
    title: "The 'Mirror Slide' Technique: Removing Your System Without Residue",
    author: "Elena Rossi",
    readTime: "6 min read",
    image: "bg-gray-200"
  },
  {
    id: "art_04",
    type: "article",
    category: "Styling",
    title: "Creating the Perfect Undetectable Hairline",
    author: "Elena Rossi",
    readTime: "12 min read",
    image: "bg-gray-300"
  }
];

const THREADS = [
  {
    id: "thread_01",
    type: "thread",
    title: "My first install: hairline looks detectable? Need help ASAP.",
    author: "HairKing99",
    rank: "New Particle",
    replies: 12,
    views: 340,
    category: "Securement",
    tags: ["Help", "Newbie"]
  },
  {
    id: "thread_02",
    type: "thread",
    title: "Ghost Bond vs. Walker Tape for sweaty gym goers",
    author: "SystemMaster",
    rank: "Theoretical Expert",
    replies: 45,
    views: 1205,
    category: "Adhesive Tech",
    tags: ["Review", "Sport"]
  },
  {
    id: "thread_03",
    type: "thread",
    title: "Understanding Swiss Lace vs. French Lace",
    author: "Admin",
    rank: "Super-Symmetry",
    replies: 8,
    views: 890,
    category: "Base Quality",
    tags: ["Educational", "Pinned"]
  }
];

async function seed() {
  console.log("🌱 Starting Database Seed...");

  try {
    // Seed Experts
    for (const expert of EXPERTS) {
      // Path: artifacts -> {APP_ID} -> public -> data -> experts -> {expert.id}
      await setDoc(doc(db, 'artifacts', APP_ID, 'public', 'data', 'experts', expert.id), expert);
      console.log(`Created Expert: ${expert.name}`);
    }

    // Seed Articles
    for (const article of ARTICLES) {
      await setDoc(doc(db, 'artifacts', APP_ID, 'public', 'data', 'kb_articles', article.id), article);
      console.log(`Created Article: ${article.title}`);
    }

    // Seed Threads
    for (const thread of THREADS) {
      await setDoc(doc(db, 'artifacts', APP_ID, 'public', 'data', 'forum_threads', thread.id), thread);
      console.log(`Created Thread: ${thread.title}`);
    }

    console.log("✅ Database Seeding Complete!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seed();