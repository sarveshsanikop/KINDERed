// Shared mock data for the app
export type Person = {
  id: string;
  name: string;
  age: number;
  handle: string;
  avatar: string; // gradient class
  initial: string;
  occupation: string;
  bio: string;
  location: string;
  distance: string;
  interests: string[];
  communities: string[];
  activityScore: number;
  languages: string[];
  spotifyArtist: string;
  badges: string[];
  cover: string; // gradient
  verified?: boolean;
};

export const people: Person[] = [
  {
    id: "1", name: "Amelia Chen", age: 26, handle: "@amelia",
    avatar: "bg-gradient-to-br from-fuchsia-400 to-purple-600", initial: "A",
    occupation: "Product Designer", bio: "Sunday hiker, weekday espresso addict. Looking for a pottery buddy 🌿",
    location: "Brooklyn, NY", distance: "1.2 km away",
    interests: ["Hiking", "Pottery", "K-pop", "Film photography", "Ramen"],
    communities: ["Photography", "Anime", "Coffee Snobs"],
    activityScore: 92, languages: ["English", "Mandarin"],
    spotifyArtist: "NewJeans", badges: ["Verified", "Top Host"],
    cover: "bg-gradient-to-br from-fuchsia-500 via-purple-500 to-indigo-600",
    verified: true,
  },
  {
    id: "2", name: "Marcus Rivera", age: 29, handle: "@marcusr",
    avatar: "bg-gradient-to-br from-orange-400 to-pink-500", initial: "M",
    occupation: "iOS Engineer", bio: "Bouldering, mechanical keyboards, cold brew. 5-a-side football on Thursdays.",
    location: "Williamsburg", distance: "2.8 km away",
    interests: ["Football", "Bouldering", "Coffee", "Coding", "Vinyl"],
    communities: ["Sports", "Technology", "Music"],
    activityScore: 87, languages: ["English", "Spanish"],
    spotifyArtist: "Tame Impala", badges: ["Verified"],
    cover: "bg-gradient-to-br from-orange-400 via-rose-500 to-fuchsia-600",
  },
  {
    id: "3", name: "Sana Okafor", age: 24, handle: "@sana",
    avatar: "bg-gradient-to-br from-cyan-400 to-indigo-600", initial: "S",
    occupation: "PhD Student · Neuroscience", bio: "Reading nook enthusiast. Want to start a slow book club ☕📚",
    location: "Prospect Heights", distance: "3.5 km away",
    interests: ["Books", "Yoga", "Board games", "Cooking", "Jazz"],
    communities: ["Books", "Cooking", "Wellness"],
    activityScore: 78, languages: ["English", "French", "Yoruba"],
    spotifyArtist: "Sault", badges: ["Top Host"],
    cover: "bg-gradient-to-br from-cyan-500 via-sky-500 to-indigo-700",
    verified: true,
  },
  {
    id: "4", name: "Jonah Park", age: 27, handle: "@jonahp",
    avatar: "bg-gradient-to-br from-emerald-400 to-teal-600", initial: "J",
    occupation: "Chef · Pop-ups", bio: "Chasing the perfect dumpling. DM for supper club invites.",
    location: "Lower East Side", distance: "5.1 km away",
    interests: ["Cooking", "Travel", "Wine", "Cycling"],
    communities: ["Cooking", "Travel"],
    activityScore: 84, languages: ["English", "Korean"],
    spotifyArtist: "Peggy Gou", badges: ["Verified"],
    cover: "bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600",
  },
];

export type Post = {
  id: string;
  author: Person;
  time: string;
  text: string;
  tags: string[];
  likes: number;
  comments: number;
  kind?: "text" | "image" | "poll" | "event";
  imageGradient?: string;
  poll?: { question: string; options: { label: string; pct: number }[] };
  event?: { title: string; date: string; location: string; going: number };
};

export const posts: Post[] = [
  {
    id: "p1", author: people[0], time: "12m",
    text: "Anyone up for badminton in Prospect Park this Saturday morning? All levels welcome — I'll bring extra rackets 🏸",
    tags: ["Sports", "Weekend"],
    likes: 128, comments: 24, kind: "text",
  },
  {
    id: "p2", author: people[2], time: "42m",
    text: "Starting a slow reading club: one chapter a week, cafe in Fort Greene. First book: Piranesi. Who's in?",
    tags: ["Books", "Community"],
    likes: 341, comments: 87, kind: "image",
    imageGradient: "bg-gradient-to-br from-amber-200 via-orange-300 to-rose-400",
  },
  {
    id: "p3", author: people[1], time: "1h",
    text: "Which K-pop comeback are you playing on repeat right now? 🎧",
    tags: ["Music", "K-pop"],
    likes: 512, comments: 210, kind: "poll",
    poll: {
      question: "Best comeback of the month",
      options: [
        { label: "NewJeans — Supernatural", pct: 46 },
        { label: "aespa — Whiplash", pct: 31 },
        { label: "LE SSERAFIM — Crazy", pct: 15 },
        { label: "IVE — Accendio", pct: 8 },
      ],
    },
  },
  {
    id: "p4", author: people[3], time: "2h",
    text: "Comic Con NYC — assembling a crew for Saturday. Cosplay optional, snacks mandatory.",
    tags: ["Events", "Anime"],
    likes: 96, comments: 18, kind: "event",
    event: { title: "Comic Con NYC · Day 2", date: "Sat, Oct 12 · 11:00", location: "Javits Center", going: 34 },
  },
];

export const stories = [
  { id: "s0", label: "You", initial: "+", color: "bg-gradient-to-br from-primary to-primary-glow", you: true },
  { id: "s1", label: "Amelia", initial: "A", color: "bg-gradient-to-br from-fuchsia-400 to-purple-600" },
  { id: "s2", label: "Marcus", initial: "M", color: "bg-gradient-to-br from-orange-400 to-pink-500" },
  { id: "s3", label: "Sana", initial: "S", color: "bg-gradient-to-br from-cyan-400 to-indigo-600" },
  { id: "s4", label: "Jonah", initial: "J", color: "bg-gradient-to-br from-emerald-400 to-teal-600" },
  { id: "s5", label: "Priya", initial: "P", color: "bg-gradient-to-br from-rose-400 to-fuchsia-600" },
  { id: "s6", label: "Kai", initial: "K", color: "bg-gradient-to-br from-sky-400 to-indigo-600" },
  { id: "s7", label: "Zoë", initial: "Z", color: "bg-gradient-to-br from-lime-400 to-emerald-600" },
];

export type Community = {
  id: string;
  name: string;
  members: string;
  cover: string;
  emoji: string;
  desc: string;
  category: string;
};

export const communities: Community[] = [
  { id: "c1", name: "Weekend Hikers NYC", members: "12.4k", emoji: "🥾", desc: "Trails, coffee, and elevation gain.", category: "Outdoors", cover: "bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600" },
  { id: "c2", name: "Film Photography", members: "38.7k", emoji: "📷", desc: "35mm shooters and darkroom nerds.", category: "Photography", cover: "bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500" },
  { id: "c3", name: "K-pop Stans", members: "142k", emoji: "🎧", desc: "Comebacks, choreo, fandom lore.", category: "Music", cover: "bg-gradient-to-br from-fuchsia-400 via-purple-500 to-indigo-600" },
  { id: "c4", name: "Indie Devs", members: "8.9k", emoji: "💻", desc: "Ship small, ship often.", category: "Technology", cover: "bg-gradient-to-br from-sky-400 via-indigo-500 to-purple-600" },
  { id: "c5", name: "Board Games", members: "21.2k", emoji: "🎲", desc: "Meetups every Thursday.", category: "Gaming", cover: "bg-gradient-to-br from-rose-400 via-red-500 to-orange-500" },
  { id: "c6", name: "Slow Reads", members: "6.1k", emoji: "📚", desc: "One chapter a week, together.", category: "Books", cover: "bg-gradient-to-br from-yellow-300 via-amber-400 to-orange-500" },
];

export type EventItem = {
  id: string;
  title: string;
  organizer: string;
  date: string;
  time: string;
  location: string;
  attendees: number;
  category: string;
  cover: string;
  emoji: string;
  weather: string;
};

export const events: EventItem[] = [
  { id: "e1", title: "Sunrise Yoga at Domino Park", organizer: "Weekend Wellness", date: "Sat · Oct 12", time: "6:30 AM", location: "Domino Park, BK", attendees: 42, category: "Fitness", emoji: "🧘", weather: "☀ 68°", cover: "bg-gradient-to-br from-amber-300 via-orange-400 to-rose-500" },
  { id: "e2", title: "Analog Photo Walk", organizer: "Film Photography", date: "Sun · Oct 13", time: "10:00 AM", location: "Dumbo → Brooklyn Bridge", attendees: 28, category: "Photography", emoji: "📷", weather: "⛅ 65°", cover: "bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500" },
  { id: "e3", title: "Board Games Night", organizer: "Board Games", date: "Thu · Oct 17", time: "7:00 PM", location: "The Uncommons, MHT", attendees: 61, category: "Gaming", emoji: "🎲", weather: "🌙 62°", cover: "bg-gradient-to-br from-rose-500 via-red-500 to-orange-500" },
  { id: "e4", title: "Ramen Crawl · East Village", organizer: "Jonah Park", date: "Fri · Oct 18", time: "6:30 PM", location: "Meet @ Ippudo", attendees: 14, category: "Food", emoji: "🍜", weather: "🌤 64°", cover: "bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600" },
];

export type ChatItem = {
  id: string;
  person: Person;
  last: string;
  time: string;
  unread?: number;
  online?: boolean;
  pinned?: boolean;
  typing?: boolean;
};

export const chats: ChatItem[] = [
  { id: "1", person: people[0], last: "See you at Prospect Park! 🏸", time: "2m", unread: 2, online: true, pinned: true, typing: true },
  { id: "2", person: people[2], last: "Voice message · 0:34", time: "18m", unread: 1, online: true },
  { id: "3", person: people[1], last: "Sent a photo", time: "1h", online: false },
  { id: "4", person: people[3], last: "Supper club RSVP is up 🍜", time: "3h", pinned: true },
];

export const notifications = [
  { id: "n1", type: "like", who: people[0], text: "liked your post about badminton", time: "4m" },
  { id: "n2", type: "match", who: people[3], text: "you matched — say hi 👋", time: "22m" },
  { id: "n3", type: "follow", who: people[2], text: "started following you", time: "1h" },
  { id: "n4", type: "comment", who: people[1], text: "commented: “Count me in for Saturday.”", time: "2h" },
  { id: "n5", type: "event", who: people[3], text: "Comic Con NYC starts in 2 days", time: "5h" },
  { id: "n6", type: "community", who: people[2], text: "New pinned post in Slow Reads", time: "1d" },
];
