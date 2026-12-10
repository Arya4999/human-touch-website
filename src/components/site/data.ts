export type EventCategory = "Hackathon" | "Workshop" | "Talk" | "Social";

export interface ClubEvent {
  id: string;
  title: string;
  category: EventCategory;
  date: string;
  time: string;
  place: string;
  blurb: string;
  details: string;
  seats: number;
  art: "chest" | "map" | "compass" | "anchor" | "spyglass" | "helm";
}

export const events: ClubEvent[] = [
  { id: "e1", title: "Dead Man's Chest Hackathon", category: "Hackathon", date: "Jan 17, 2027", time: "09:00 – 21:00", place: "Main Auditorium, Block C", blurb: "Twelve hours, teams of four, one locked chest of problem statements.", details: "Problem statements stay sealed until the opening bell. Mentors from the senior crew rotate through every two hours, and judging happens on working demos only — no slide decks. Food, power and stubbornness provided.", seats: 120, art: "chest" },
  { id: "e2", title: "Charting the Web: React from Zero", category: "Workshop", date: "Jan 24, 2027", time: "14:00 – 17:00", place: "Lab 204", blurb: "Hands-on session building and shipping a small React app in one afternoon.", details: "Bring a laptop with Node installed. We start with components and state, then deploy what you've built before you leave the room. Suited to first and second years.", seats: 40, art: "map" },
  { id: "e3", title: "Navigating a Career in ML", category: "Talk", date: "Feb 02, 2027", time: "18:00 – 19:30", place: "Seminar Hall 1", blurb: "An alumna working on applied ML shares what the job actually looks like.", details: "An honest hour on what research and industry ML teams do day to day, followed by open Q&A. Questions can be submitted anonymously at the door.", seats: 90, art: "compass" },
  { id: "e4", title: "Linux & Git, Below Deck", category: "Workshop", date: "Feb 09, 2027", time: "15:00 – 17:00", place: "Lab 101", blurb: "The terminal, branches and merge conflicts — without the fear.", details: "We cover the twenty shell commands you'll use daily and the Git workflow every team project needs. Each participant leaves with a configured dev setup.", seats: 35, art: "anchor" },
  { id: "e5", title: "Tavern Night: Demo & Chai", category: "Social", date: "Feb 14, 2027", time: "19:00 – 21:00", place: "Student Café Terrace", blurb: "Show what you've been building, or just come for the chai.", details: "Five-minute lightning demos, no slides needed. Sign up for a slot on arrival, or simply sit back. Open to all branches and years.", seats: 60, art: "helm" },
  { id: "e6", title: "Spyglass: Cybersecurity CTF", category: "Hackathon", date: "Mar 06, 2027", time: "10:00 – 16:00", place: "Lab 305", blurb: "Capture-the-flag challenges in web, crypto and forensics.", details: "Beginner and advanced tracks run side by side. Solo or pairs. Hints are available — at the cost of points.", seats: 50, art: "spyglass" },
];

export const crew = [
  { name: "Aarav Mehta", role: "Captain", domain: "Full-stack & Systems", initials: "AM" },
  { name: "Ishita Rao", role: "First Mate", domain: "Machine Learning", initials: "IR" },
  { name: "Kabir Singh", role: "Quartermaster", domain: "Operations & Events", initials: "KS" },
  { name: "Meera Nair", role: "Navigator", domain: "UI / UX Design", initials: "MN" },
  { name: "Rohan Das", role: "Master Gunner", domain: "Cybersecurity", initials: "RD" },
  { name: "Sana Qureshi", role: "Shipwright", domain: "IoT & Embedded", initials: "SQ" },
  { name: "Vikram Iyer", role: "Lookout", domain: "Cloud & DevOps", initials: "VI" },
  { name: "Ananya Ghosh", role: "Scribe", domain: "Content & Outreach", initials: "AG" },
];

export const projects = [
  { title: "Tidewatch", desc: "Campus air and noise sensors feeding a live public map.", tags: ["ESP32", "MQTT", "React"], art: "compass" as const },
  { title: "Parley", desc: "Peer-to-peer doubt-solving app matching juniors with seniors by subject.", tags: ["React Native", "Node", "PostgreSQL"], art: "spyglass" as const },
  { title: "Ledger of Lost Things", desc: "Lost-and-found board for the hostel blocks with photo matching.", tags: ["Next.js", "OpenCV"], art: "chest" as const },
  { title: "Crow's Nest", desc: "Attendance tracker that reads the timetable and warns before you dip below 75%.", tags: ["Flutter", "Firebase"], art: "helm" as const },
  { title: "Bilge Pump", desc: "CLI that cleans up stale Docker images and branches across lab machines.", tags: ["Go", "Docker"], art: "anchor" as const },
  { title: "Cartographer", desc: "Indoor wayfinding for the main academic block, built from floor plans.", tags: ["Three.js", "Python"], art: "map" as const },
];
