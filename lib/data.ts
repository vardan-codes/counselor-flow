import { initials, mulberry32 } from "./utils";

export const counselor = {
  name: "Priya Sharma",
  username: "priya.sharma",
  role: "Counselor",
  location: "Bandra West, Mumbai, Maharashtra",
  email: "priya.sharma@gmail.com",
  countries: ["USA", "UK", "Canada"],
  studentsServed: 120,
  admitsSecured: 85,
  headline: "Helping students map pathways into top universities.",
  initials: "PS",
};

export const dateRangeLabel = "25 Aug – 23 Sept";

const FIRST = [
  "Isha", "Aisha", "Naina", "Kabira", "Kiara", "Tara", "Diya", "Tanvi", "Sohan",
  "Ravi", "Priya", "Manav", "Dhruv", "Anvi", "Dev", "Aarav", "Yash", "Kavita",
  "Ayaan", "Myra", "Om", "Jia", "Vikram", "Veer", "Reyansh", "Sahil", "Zara",
  "Arnav", "Nisha", "Rohan", "Sana", "Nikhil", "Rahul", "Arjun", "Vivaan",
  "Meera", "Aisha", "Pooja", "Harsh", "Neel", "Leela", "Kriti", "Anika", "Ananya",
  "Riya", "Sneha", "Karan", "Kabir", "Ishaan",
];

const LAST = [
  "Chawla", "Singh", "Jain", "Saxena", "Banerjee", "Reddy", "Mehta", "Nanda",
  "Nair", "Das", "Ghosh", "Malhotra", "Khan", "Rao", "Verma", "Iyer", "Ahuja",
  "Bose", "Patel", "Sharma", "Kapoor", "Trivedi", "Menon", "Kulkarni", "Pillai",
  "Desai", "Gupta", "Bhat", "Joshi", "Agarwal",
];

export type Student = {
  id: string;
  name: string;
  initials: string;
  kind: "Student" | "Parent";
};

function makeId(rng: () => number) {
  return "p" + Math.floor(rng() * 0xffffffff).toString(16).padStart(8, "0");
}

export function buildStudents(count: number, seed = 7): Student[] {
  const rng = mulberry32(seed);
  const out: Student[] = [];
  for (let i = 0; i < count; i++) {
    const f = FIRST[Math.floor(rng() * FIRST.length)];
    const l = LAST[Math.floor(rng() * LAST.length)];
    const suffix = rng() > 0.8 ? " " + (Math.floor(rng() * 98) + 1) : "";
    const name = `${f} ${l}${suffix}`;
    out.push({
      id: makeId(rng),
      name,
      initials: initials(name),
      kind: rng() > 0.78 ? "Parent" : "Student",
    });
  }
  return out;
}

// Stable avatar color from a string
const AVATAR_COLORS = [
  "bg-violet-500", "bg-indigo-500", "bg-blue-500", "bg-sky-500", "bg-cyan-600",
  "bg-teal-500", "bg-emerald-500", "bg-amber-500", "bg-orange-500", "bg-rose-500",
  "bg-fuchsia-500", "bg-purple-500",
];
export function avatarColor(key: string): string {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return AVATAR_COLORS[h % AVATAR_COLORS.length];
}

// ---------- Funnel ----------
export const funnel = [
  { key: "impressions", label: "Impressions", value: 1468, pct: null, delta: 90, tone: "#3b82f6" },
  { key: "profile", label: "Profile open", value: 587, pct: 40, delta: 90, tone: "#7c3aed" },
  { key: "booking", label: "Booking started", value: 176, pct: 30, delta: 89, tone: "#c2410c" },
  { key: "session", label: "Session booked", value: 106, pct: 60, delta: 89, tone: "#16a34a" },
] as const;

/** A smooth-ish sparkline series. */
export function sparkline(seed: number, points = 40, trend = 0.25): number[] {
  const rng = mulberry32(seed);
  const out: number[] = [];
  let v = 0.4;
  for (let i = 0; i < points; i++) {
    v += (rng() - 0.5) * 0.18 + trend / points;
    v = Math.max(0.05, Math.min(0.95, v));
    out.push(v);
  }
  return out;
}

// ---------- Student connects (dashboard) ----------
export type Connect = { student: Student; amount: string; when: string };
const TIMES = [
  "Today, 11:10 PM", "Today, 4:00 PM", "Today, 10:05 AM", "Today, 6:15 AM",
  "Today, 3:20 AM", "Today, 1:20 AM", "Yesterday, 12:00 PM", "Yesterday, 10:30 AM",
  "Yesterday, 6:10 AM", "21 Sep, 9:05 PM", "21 Sep, 5:00 PM", "21 Sep, 4:30 PM",
  "20 Sep, 9:35 AM", "19 Sep, 8:35 PM", "19 Sep, 9:15 AM", "18 Sep, 10:35 PM",
  "18 Sep, 5:30 PM", "16 Sep, 1:10 PM", "15 Sep, 9:50 AM", "14 Sep, 8:15 AM",
];
export function buildConnects(count = 40): Connect[] {
  const students = buildStudents(count, 11);
  return students.map((student, i) => ({
    student,
    amount: "₹1,999",
    when: TIMES[i % TIMES.length],
  }));
}

// ---------- Recent activity ----------
export type Activity = {
  name: string | null;
  initials: string | null;
  action: "From Community" | "Visited profile" | "From chat share" | "Recommended match";
  when: string;
};
const ACTIONS: Activity["action"][] = [
  "From Community", "Visited profile", "From chat share", "Recommended match",
];
export function buildActivity(count = 24, seed = 23): Activity[] {
  const rng = mulberry32(seed);
  const students = buildStudents(count, 29);
  const out: Activity[] = [];
  let mins = 10;
  for (let i = 0; i < count; i++) {
    const named = rng() > 0.55;
    const s = students[i];
    mins += Math.floor(rng() * 40) + 5;
    const hh = 9 + Math.floor(mins / 60);
    const mm = mins % 60;
    const when = `Today, ${((hh - 1) % 12) + 1}:${mm.toString().padStart(2, "0")} ${hh >= 12 ? "PM" : "AM"}`;
    out.push({
      name: named ? s.name : "Profile visitor",
      initials: named ? s.initials : null,
      action: ACTIONS[Math.floor(rng() * ACTIONS.length)],
      when: i < 2 ? `Today, 9:5${i} PM` : when,
    });
  }
  return out;
}

// ---------- Meets ----------
export type Meet = {
  time: string;
  student: Student;
  duration: string;
  status: "ongoing" | "upcoming" | "done" | "missed";
  note?: string;
};

export const ongoingMeet: Meet = {
  time: "5:45 PM",
  student: { id: "aarav", name: "Aarav Reddy", initials: "AR", kind: "Student" },
  duration: "60 min",
  status: "ongoing",
  note: "Ending in 41:10 minutes",
};

export const upcomingMeets: Meet[] = [
  { time: "6:00 PM", student: { id: "p1", name: "Sohan Malhotra", initials: "SM", kind: "Parent" }, duration: "30 min", status: "upcoming", note: "Starts soon" },
  { time: "6:45 PM", student: { id: "p2", name: "Manav Banerjee 91", initials: "M9", kind: "Student" }, duration: "45 min", status: "upcoming", note: "Starts in 45 min" },
  { time: "7:30 PM", student: { id: "p3", name: "Kiara Nair 40", initials: "K4", kind: "Parent" }, duration: "60 min", status: "upcoming", note: "Starts in 1 hr 30 min" },
  { time: "8:15 PM", student: { id: "p4", name: "Meera Kapoor", initials: "MK", kind: "Student" }, duration: "30 min", status: "upcoming", note: "Starts in 2 hr 15 min" },
  { time: "9:00 PM", student: { id: "p5", name: "Kabir Malhotra", initials: "KM", kind: "Student" }, duration: "45 min", status: "upcoming", note: "Starts in 3 hr" },
  { time: "9:45 PM", student: { id: "p6", name: "Jia Das", initials: "JD", kind: "Student" }, duration: "30 min", status: "upcoming", note: "Starts in 3 hr 45 min" },
];

export function buildMeetHistory(seed = 41) {
  const rng = mulberry32(seed);
  const students = buildStudents(120, 53);
  const groups: { label: string; items: Meet[] }[] = [];
  const dayLabels = ["Today", "Yesterday", "21 Sept", "20 Sept", "19 Sept", "18 Sept", "17 Sept", "16 Sept"];
  let si = 0;
  for (const label of dayLabels) {
    const n = 4 + Math.floor(rng() * 5);
    const items: Meet[] = [];
    let h = 10;
    for (let i = 0; i < n; i++) {
      h += Math.floor(rng() * 2) + 1;
      const hr = ((h - 1) % 12) + 1;
      const ampm = h >= 12 ? "PM" : "AM";
      const s = students[si++ % students.length];
      const missed = label === "Today" && rng() > 0.6;
      const dur = [30, 45, 60][Math.floor(rng() * 3)];
      items.push({
        time: `${hr}:${["00", "15", "30", "45"][Math.floor(rng() * 4)]} ${ampm}`,
        student: s,
        duration: `${dur} min`,
        status: missed ? "missed" : "done",
        note: missed ? "Didn’t join" : undefined,
      });
    }
    groups.push({ label, items });
  }
  return groups;
}

export const meetStats = [
  { label: "Total meets", value: "206", delta: "↑ 587% vs previous period" },
  { label: "Completed", value: "194", delta: "↑ 547% vs previous period" },
  { label: "Today’s meets", value: "25", delta: "↑ 213% vs yesterday" },
  { label: "Avg. duration", value: "45m", delta: "↑ 0% vs previous period" },
];

// ---------- Transactions ----------
export type Txn = {
  date: string;
  type: "Connect fee" | "Refund" | "Payout";
  detail: string;
  initials: string;
  txnId: string;
  method: string;
  amount: string;
  status: "Success" | "Processing" | "Failed" | "Refunded" | "Paid out";
  negative?: boolean;
};

export const txnStats = [
  { label: "Total earnings", value: "₹2,13,893", sub: "From 107 successful connects" },
  { label: "Total withdrawn", value: "₹1,51,800", sub: "3 payouts to bank" },
  { label: "Available earnings", value: "₹92,096", sub: "Left to withdraw", highlight: true },
];

export function buildTxns(seed = 61): Txn[] {
  const rng = mulberry32(seed);
  const students = buildStudents(60, 67);
  const methods = ["Net banking · HDFC", "UPI · Google Pay", "UPI · Paytm", "UPI · PhonePe", "Card · Visa"];
  const statuses: Txn["status"][] = ["Success", "Success", "Success", "Processing", "Failed"];
  const out: Txn[] = [];
  const hex = () => Math.floor(rng() * 0xffff).toString(16).toUpperCase().padStart(4, "0");
  let mins = 0;
  for (let i = 0; i < 40; i++) {
    const s = students[i];
    mins += Math.floor(rng() * 40) + 10;
    const isRefund = rng() > 0.9;
    out.push({
      date: i < 6 ? `Today, ${11 - Math.floor(i / 2)}:${["10", "50", "30", "10"][i % 4]} PM` : `${22 - Math.floor(i / 3)} Sep, ${1 + (i % 9)}:15 PM`,
      type: isRefund ? "Refund" : "Connect fee",
      detail: s.name,
      initials: s.initials,
      txnId: `${isRefund ? "RFN" : "GRC"}-${hex()}-${hex()}`,
      method: methods[Math.floor(rng() * methods.length)],
      amount: isRefund ? "−₹1,999" : "₹1,999",
      status: isRefund ? "Refunded" : statuses[Math.floor(rng() * statuses.length)],
      negative: isRefund,
    });
  }
  return out;
}

// ---------- Reviews ----------
export type Review = {
  name: string;
  initials: string;
  when: string;
  topic: string;
  rating: number;
  body: string;
};

export const reviewStats = [
  { label: "Average rating", value: "4.0", star: true, sub: "From 52 reviews" },
  { label: "Reviews", value: "52", sub: "In this period" },
  { label: "Would recommend", value: "81%", sub: "Rated 4 stars or higher" },
];

const REVIEW_TOPICS = ["Profile review", "College shortlisting", "Essay workshop", "SOP review", "Visa guidance", "Scholarship help"];
const REVIEW_BODIES = [
  "GPA and GRE sat in context. Two safer matches were added and one reach got a stronger SOP angle. Priya helped me connect my research experience to the courses I want to study, with specific examples to include.",
  "Clear shortlist logic for USA CS. Explained reach vs match in a way my parents understood too. We reviewed course fit, overall costs, and the strength of my projects before narrowing down the options.",
  "Cut the generic opening and the essay finally sounded like me. We worked through the structure paragraph by paragraph and picked examples that show what I actually contributed.",
  "Really practical session. Walked me through timelines, documents and what each university weighs most, so I knew exactly what to prepare next.",
  "Helped me prioritise applications by deadline and fit. I left with a realistic list and a clear order for working on my essays.",
];
export function buildReviews(seed = 83): Review[] {
  const rng = mulberry32(seed);
  const students = buildStudents(52, 89);
  const whens = ["Today, 4:36 PM", "Yesterday, 3:00 PM", "Yesterday, 1:00 PM", "21 Sep, 6:20 PM", "20 Sep, 11:10 AM", "19 Sep, 5:45 PM", "18 Sep, 2:30 PM", "17 Sep, 7:05 PM"];
  return students.map((s, i) => ({
    name: s.name,
    initials: s.initials,
    when: whens[i % whens.length],
    topic: REVIEW_TOPICS[Math.floor(rng() * REVIEW_TOPICS.length)],
    rating: rng() > 0.78 ? 4 : 5 - (rng() > 0.92 ? 2 : 0),
    body: REVIEW_BODIES[i % REVIEW_BODIES.length],
  }));
}

// ---------- Community ----------
export type Post = {
  author: string;
  initials: string;
  when: string;
  topic: string;
  body: string;
  likes: number;
  questions: number;
  comments: number;
  image?: boolean;
};

export const posts: Post[] = [
  { author: "Priya Sharma", initials: "PS", when: "Yesterday, 4:00 PM", topic: "Application planning", body: "Before you shortlist universities, write down your goals, budget and preferred course structure. A balanced list starts with what matters to you.", likes: 12, questions: 0, comments: 0, image: true },
  { author: "Priya Sharma", initials: "PS", when: "21 Sept, 4:00 PM", topic: "SOP tips", body: "Your SOP should connect what you have done with what you want to learn next. Choose two specific experiences and explain what changed your thinking.", likes: 19, questions: 0, comments: 0 },
  { author: "Priya Sharma", initials: "PS", when: "20 Sept, 4:00 PM", topic: "Application planning", body: "Working toward the next intake? Keep transcripts, references and test results in one checklist. Give your referees enough time and check each university's requirements.", likes: 26, questions: 0, comments: 0 },
  { author: "Priya Sharma", initials: "PS", when: "18 Sept, 4:00 PM", topic: "Portfolio", body: "For design and architecture programs, quality beats quantity. Six to eight strong pieces with a short note on your role tell a clearer story than twenty thumbnails.", likes: 14, questions: 1, comments: 2 },
];

export const forYou = [
  { name: "Meera Kapoor", initials: "MK", when: "Yesterday, 11:15 AM", topic: "SOP help", body: 'Stuck on the "why this program" section for Warwick Business. Everything I write sounds gene…' },
  { name: "Aarav Reddy", initials: "AR", when: "20 Sept, 4:00 PM", topic: "US STEM", body: "How many safety schools should I keep if I only want California CS programs? My counselor su…" },
];

export const trending = [
  { topic: "Application planning", count: "2 posts" },
  { topic: "SOP help", count: "1 post" },
  { topic: "SOP craft", count: "1 post" },
  { topic: "Portfolio", count: "1 post" },
  { topic: "Canada pathways", count: "1 post" },
  { topic: "SOP tips", count: "1 post" },
];

// ---------- Home page (dashboard redesign) ----------
export const greeting = {
  title: "Good evening, Priya",
  subtitle: "Your session with Aarav Reddy is on now, with 3 more later today",
  lastVisit: "Since your last visit on Sat 19 Dec",
};

export type WhatsNew = { label: string; value: string; action: string; icon: "eye" | "user" | "calendar" | "message" };
export const whatsNew: WhatsNew[] = [
  { label: "Profile impressions", value: "214", action: "View trend", icon: "eye" },
  { label: "Profile visits", value: "86", action: "See visitors", icon: "user" },
  { label: "Sessions booked", value: "6", action: "View", icon: "calendar" },
  { label: "Chat messages", value: "5", action: "Reply", icon: "message" },
];

// Funnel figures per time range, matching the Design canvas
export const funnelRanges: Record<string, number[]> = {
  "7": [382, 149, 47, 29],
  "30": [1468, 587, 176, 106],
  "90": [3210, 1252, 363, 211],
};
export const funnelLabels = ["Profile impressions", "Profile viewed", "Bookings started", "Bookings completed"];

export type HomeMeet = { time: string; name: string; meta: string; live?: boolean };
export type MeetDay = { title: string; meets: HomeMeet[] };
export const upcomingDays: MeetDay[] = [
  {
    title: "Today, Tue 22 Dec",
    meets: [
      { time: "5:45 PM", name: "Aarav Reddy", meta: "Student, 45 min left", live: true },
      { time: "7:00 PM", name: "Sohan Malhotra", meta: "Parent, 30 min" },
      { time: "7:45 PM", name: "Manav Banerjee", meta: "Student, 45 min" },
      { time: "8:45 PM", name: "Kiara Nair", meta: "Parent, 60 min" },
    ],
  },
  {
    title: "Tomorrow, Wed 23 Dec",
    meets: [
      { time: "10:00 AM", name: "Meera Kapoor", meta: "Student, 30 min" },
      { time: "11:30 AM", name: "Isha Chawla", meta: "Student, 45 min" },
      { time: "4:00 PM", name: "Ravi Das", meta: "Parent, 30 min" },
    ],
  },
];

export const journey = {
  rating: "4.8",
  reviews: "126 reviews",
  impressions: "12,840",
  connects: "412",
};

export type LatestPost = { initials: string; name: string; when: string; text: string; stats: string };
export const latestPosts: LatestPost[] = [
  { initials: "NJ", name: "Naina Jain", when: "20 min ago", text: "Is it too late to apply for Fall 2027 if my IELTS is in January?", stats: "4 replies" },
  { initials: "KS", name: "Kabira Saxena", when: "1 hr ago", text: "Got my first admit today. How do I compare the scholarship with a loan offer?", stats: "12 replies" },
  { initials: "AS", name: "Aisha Singh", when: "3 hr ago", text: "Can someone review how I have framed my career gap in my SOP?", stats: "7 replies" },
  { initials: "RD", name: "Ravi Das", when: "Yesterday", text: "Which documents should parents keep ready for the education loan?", stats: "9 replies" },
];

// ---------- Chats ----------
export type ChatMsg = { from: "me" | "them"; text: string; time: string };
export type Conversation = {
  id: string;
  name: string;
  initials: string;
  kind: "Student" | "Parent";
  time: string;
  preview: string;
  unread?: boolean;
  via: string;
};

export function buildConversations(seed = 97): Conversation[] {
  const rng = mulberry32(seed);
  const students = buildStudents(28, 101);
  const vias = ["Recommended match", "From chat share", "Visited profile"];
  const times = ["9:51 PM", "9:50 PM", "9:10 PM", "8:30 PM", "7:00 PM", "6:20 PM", "5:35 PM", "5:25 PM", "5:05 PM", "4:12 PM", "3:30 PM", "2:20 PM", "1:35 PM"];
  return students.map((s, i) => {
    const via = vias[Math.floor(rng() * vias.length)];
    return {
      id: s.id,
      name: s.name,
      initials: s.initials,
      kind: s.kind,
      time: times[i % times.length],
      preview: i === 0 ? "Shared my shortlist draft for USA CS…" : `Hi Priya, I found you via ${via}.`,
      unread: rng() > 0.82,
      via,
    };
  });
}

export const sampleThread: ChatMsg[] = [
  { from: "them", text: "Hi Priya, I wanted to go over my UC Davis and Northeastern options before the deadline.", time: "10:42 AM" },
  { from: "me", text: "Perfect. Bring your why-this-program notes for each school. See you at 11:30.", time: "10:44 AM" },
  { from: "them", text: "That meet helped a lot. I'll revise the UC Davis and Northeastern rows tonight.", time: "12:08 PM" },
  { from: "me", text: "Great. Ping me when the updated sheet is ready and we'll lock the final 10.", time: "12:14 PM" },
  { from: "them", text: "Shared my shortlist draft for USA CS — added two safeties as you suggested.", time: "9:51 PM" },
];

// ---------- Badges ----------
export type Badge = { label: string; icon: string; locked?: boolean };
export const badges: Badge[] = [
  { label: "Top mentor", icon: "award" },
  { label: "USA expert", icon: "globe" },
  { label: "Fast reply", icon: "zap" },
  { label: "100+ sessions", icon: "medal" },
  { label: "Admit guide", icon: "graduation" },
  { label: "Chat pro", icon: "message" },
  { label: "UK specialist", icon: "globe", locked: true },
  { label: "5.0 streak", icon: "star", locked: true },
  { label: "Visa coach", icon: "globe", locked: true },
  { label: "SOP editor", icon: "file", locked: true },
  { label: "Parent favourite", icon: "users", locked: true },
  { label: "Verified counselor", icon: "check", locked: true },
];
