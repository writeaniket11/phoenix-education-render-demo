import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import Database from "better-sqlite3";
import {
  blogSeeds,
  collegeSeeds,
  faqSeeds,
  serviceSeeds,
  testimonialSeeds,
} from "@/lib/seed-data";
import { leadStatuses, paymentStatuses } from "@/lib/domain";

let db: Database.Database | null = null;

export { leadStatuses, paymentStatuses };

export type Service = {
  id: number;
  title: string;
  slug: string;
  icon: string;
  description: string;
  details: string;
};

export type College = {
  id: number;
  name: string;
  location: string;
  country: string;
  state: string;
  course: string;
  feeRange: string;
  budgetMin: number;
  budgetMax: number;
  neetHint: string;
  admissionType: string;
  features: string;
};

export type BlogPost = {
  id: number;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  readTime: string;
  createdAt: string;
};

export type Testimonial = {
  id: number;
  name: string;
  role: string;
  result: string;
  quote: string;
};

export type FAQ = {
  id: number;
  question: string;
  answer: string;
  category: string;
};

export type Lead = {
  id: number;
  studentName: string;
  parentName: string;
  mobile: string;
  whatsapp: string;
  email: string;
  city: string;
  state: string;
  neetScore: number | null;
  neetRank: number | null;
  category: string;
  twelfthPercentage: number | null;
  preferredCourse: string;
  preferredCountry: string;
  budgetRange: string;
  message: string;
  source: string;
  status: string;
  paymentStatus: string;
  counselorNotes: string;
  createdAt: string;
};

export type Booking = {
  id: number;
  studentName: string;
  parentName: string;
  mobile: string;
  whatsapp: string;
  email: string;
  sessionType: string;
  appointmentDate: string;
  appointmentTime: string;
  notes: string;
  status: string;
  paymentStatus: string;
  counselorNotes: string;
  createdAt: string;
};

export type DocumentUpload = {
  id: number;
  studentName: string;
  mobile: string;
  email: string;
  filesJson: string;
  status: string;
  counselorNotes: string;
  createdAt: string;
};

export type User = {
  id: number;
  role: "admin" | "student";
  name: string;
  email: string;
  mobile: string;
  city: string;
  state: string;
  admissionStatus: string;
  remarks: string;
  nextSteps: string;
  appointment: string;
};

function now() {
  return new Date().toISOString();
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

function countRows(database: Database.Database, table: string) {
  return (database.prepare(`SELECT COUNT(*) as count FROM ${table}`).get() as { count: number }).count;
}

function createSchema(database: Database.Database) {
  database.exec(`
    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      icon TEXT NOT NULL,
      description TEXT NOT NULL,
      details TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS colleges (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      location TEXT NOT NULL,
      country TEXT NOT NULL,
      state TEXT NOT NULL,
      course TEXT NOT NULL,
      fee_range TEXT NOT NULL,
      budget_min INTEGER NOT NULL,
      budget_max INTEGER NOT NULL,
      neet_hint TEXT NOT NULL,
      admission_type TEXT NOT NULL,
      features TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS blogs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      category TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      read_time TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      result TEXT NOT NULL,
      quote TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS faqs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      category TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      student_name TEXT NOT NULL,
      parent_name TEXT DEFAULT '',
      mobile TEXT NOT NULL,
      whatsapp TEXT DEFAULT '',
      email TEXT DEFAULT '',
      city TEXT DEFAULT '',
      state TEXT DEFAULT '',
      neet_score INTEGER,
      neet_rank INTEGER,
      category TEXT DEFAULT '',
      twelfth_percentage REAL,
      preferred_course TEXT DEFAULT '',
      preferred_country TEXT DEFAULT '',
      budget_range TEXT DEFAULT '',
      message TEXT DEFAULT '',
      source TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'New Lead',
      payment_status TEXT NOT NULL DEFAULT 'Not Applicable',
      counselor_notes TEXT DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      student_name TEXT NOT NULL,
      parent_name TEXT DEFAULT '',
      mobile TEXT NOT NULL,
      whatsapp TEXT DEFAULT '',
      email TEXT DEFAULT '',
      session_type TEXT NOT NULL,
      appointment_date TEXT NOT NULL,
      appointment_time TEXT NOT NULL,
      notes TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'Counselling Booked',
      payment_status TEXT NOT NULL DEFAULT 'Pending',
      counselor_notes TEXT DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS document_uploads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      student_name TEXT NOT NULL,
      mobile TEXT NOT NULL,
      email TEXT DEFAULT '',
      files_json TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Documents Pending',
      counselor_notes TEXT DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      role TEXT NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      mobile TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      city TEXT DEFAULT '',
      state TEXT DEFAULT '',
      admission_status TEXT DEFAULT '',
      remarks TEXT DEFAULT '',
      next_steps TEXT DEFAULT '',
      appointment TEXT DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      role TEXT NOT NULL,
      token TEXT NOT NULL UNIQUE,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );
  `);
}

function seed(database: Database.Database) {
  if (countRows(database, "services") === 0) {
    const insert = database.prepare(
      "INSERT INTO services (title, slug, icon, description, details) VALUES (@title, @slug, @icon, @description, @details)",
    );
    serviceSeeds.forEach((service) => insert.run(service));
  }

  if (countRows(database, "colleges") === 0) {
    const insert = database.prepare(`
      INSERT INTO colleges
      (name, location, country, state, course, fee_range, budget_min, budget_max, neet_hint, admission_type, features)
      VALUES (@name, @location, @country, @state, @course, @feeRange, @budgetMin, @budgetMax, @neetHint, @admissionType, @features)
    `);
    collegeSeeds.forEach((college) => insert.run(college));
  }

  if (countRows(database, "blogs") === 0) {
    const insert = database.prepare(
      "INSERT INTO blogs (title, slug, category, excerpt, read_time, created_at) VALUES (@title, @slug, @category, @excerpt, @readTime, @createdAt)",
    );
    blogSeeds.forEach((blog, index) =>
      insert.run({
        ...blog,
        createdAt: new Date(Date.now() - index * 86400000).toISOString(),
      }),
    );
  }

  if (countRows(database, "testimonials") === 0) {
    const insert = database.prepare(
      "INSERT INTO testimonials (name, role, result, quote) VALUES (@name, @role, @result, @quote)",
    );
    testimonialSeeds.forEach((testimonial) => insert.run(testimonial));
  }

  if (countRows(database, "faqs") === 0) {
    const insert = database.prepare("INSERT INTO faqs (question, answer, category) VALUES (@question, @answer, @category)");
    faqSeeds.forEach((faq) => insert.run(faq));
  }

  if (countRows(database, "users") === 0) {
    const insert = database.prepare(`
      INSERT INTO users
      (role, name, email, mobile, password_hash, city, state, admission_status, remarks, next_steps, appointment, created_at)
      VALUES (@role, @name, @email, @mobile, @passwordHash, @city, @state, @admissionStatus, @remarks, @nextSteps, @appointment, @createdAt)
    `);
    insert.run({
      role: "admin",
      name: "PHOENIX Admin",
      email: "admin@phoenixeducation.in",
      mobile: "9876543210",
      passwordHash: bcrypt.hashSync("Phoenix@123", 10),
      city: "Karad",
      state: "Maharashtra",
      admissionStatus: "Team dashboard",
      remarks: "Manage leads, bookings, documents, content, and follow-ups.",
      nextSteps: "Review new admission chance leads every morning.",
      appointment: "",
      createdAt: now(),
    });
    insert.run({
      role: "student",
      name: "Demo Student",
      email: "student@example.com",
      mobile: "9000000000",
      passwordHash: bcrypt.hashSync("Student@123", 10),
      city: "Karad",
      state: "Maharashtra",
      admissionStatus: "Profile under counselling analysis",
      remarks: "NEET profile reviewed. Keep domicile and category documents ready for verification.",
      nextSteps: "Upload NEET scorecard, 10th marksheet, 12th marksheet, Aadhaar, and domicile certificate.",
      appointment: "Free counselling call: next available slot",
      createdAt: now(),
    });
  }
}

export function getDb() {
  if (db) return db;

  const dataDir = path.join(process.cwd(), ".data");
  fs.mkdirSync(dataDir, { recursive: true });

  const database = new Database(path.join(dataDir, "phoenix.sqlite"));
  database.pragma("journal_mode = WAL");
  createSchema(database);
  seed(database);
  db = database;
  return database;
}

export function getServices() {
  return getDb()
    .prepare("SELECT id, title, slug, icon, description, details FROM services ORDER BY id")
    .all() as Service[];
}

export function getColleges() {
  return getDb()
    .prepare(
      `SELECT id, name, location, country, state, course, fee_range as feeRange, budget_min as budgetMin,
      budget_max as budgetMax, neet_hint as neetHint, admission_type as admissionType, features FROM colleges ORDER BY id`,
    )
    .all() as College[];
}

export function getBlogs() {
  return getDb()
    .prepare(
      "SELECT id, title, slug, category, excerpt, read_time as readTime, created_at as createdAt FROM blogs ORDER BY created_at DESC",
    )
    .all() as BlogPost[];
}

export function getTestimonials() {
  return getDb()
    .prepare("SELECT id, name, role, result, quote FROM testimonials ORDER BY id")
    .all() as Testimonial[];
}

export function getFaqs() {
  return getDb().prepare("SELECT id, question, answer, category FROM faqs ORDER BY id").all() as FAQ[];
}

export function createLead(input: {
  studentName: string;
  parentName?: string;
  mobile: string;
  whatsapp?: string;
  email?: string;
  city?: string;
  state?: string;
  neetScore?: number | null;
  neetRank?: number | null;
  category?: string;
  twelfthPercentage?: number | null;
  preferredCourse?: string;
  preferredCountry?: string;
  budgetRange?: string;
  message?: string;
  source?: string;
}) {
  const result = getDb()
    .prepare(
      `INSERT INTO leads
      (student_name, parent_name, mobile, whatsapp, email, city, state, neet_score, neet_rank, category,
       twelfth_percentage, preferred_course, preferred_country, budget_range, message, source, created_at)
      VALUES
      (@studentName, @parentName, @mobile, @whatsapp, @email, @city, @state, @neetScore, @neetRank, @category,
       @twelfthPercentage, @preferredCourse, @preferredCountry, @budgetRange, @message, @source, @createdAt)`,
    )
    .run({
      parentName: "",
      whatsapp: "",
      email: "",
      city: "",
      state: "",
      neetScore: null,
      neetRank: null,
      category: "",
      twelfthPercentage: null,
      preferredCourse: "MBBS",
      preferredCountry: "India",
      budgetRange: "",
      message: "",
      source: "Website inquiry",
      ...input,
      createdAt: now(),
    });

  return Number(result.lastInsertRowid);
}

export function createBooking(input: {
  studentName: string;
  parentName?: string;
  mobile: string;
  whatsapp?: string;
  email?: string;
  sessionType: string;
  appointmentDate: string;
  appointmentTime: string;
  notes?: string;
}) {
  const result = getDb()
    .prepare(
      `INSERT INTO bookings
      (student_name, parent_name, mobile, whatsapp, email, session_type, appointment_date, appointment_time, notes, created_at)
      VALUES (@studentName, @parentName, @mobile, @whatsapp, @email, @sessionType, @appointmentDate, @appointmentTime, @notes, @createdAt)`,
    )
    .run({
      parentName: "",
      whatsapp: "",
      email: "",
      notes: "",
      ...input,
      createdAt: now(),
    });

  return Number(result.lastInsertRowid);
}

export function createDocumentUpload(input: { studentName: string; mobile: string; email?: string; filesJson: string }) {
  const result = getDb()
    .prepare(
      `INSERT INTO document_uploads (student_name, mobile, email, files_json, created_at)
      VALUES (@studentName, @mobile, @email, @filesJson, @createdAt)`,
    )
    .run({ email: "", ...input, createdAt: now() });

  return Number(result.lastInsertRowid);
}

export function getAdminDashboard() {
  const database = getDb();
  return {
    leads: database
      .prepare(
        `SELECT id, student_name as studentName, parent_name as parentName, mobile, whatsapp, email, city, state,
        neet_score as neetScore, neet_rank as neetRank, category, twelfth_percentage as twelfthPercentage,
        preferred_course as preferredCourse, preferred_country as preferredCountry, budget_range as budgetRange,
        message, source, status, payment_status as paymentStatus, counselor_notes as counselorNotes, created_at as createdAt
        FROM leads ORDER BY created_at DESC`,
      )
      .all() as Lead[],
    bookings: database
      .prepare(
        `SELECT id, student_name as studentName, parent_name as parentName, mobile, whatsapp, email, session_type as sessionType,
        appointment_date as appointmentDate, appointment_time as appointmentTime, notes, status, payment_status as paymentStatus,
        counselor_notes as counselorNotes, created_at as createdAt FROM bookings ORDER BY created_at DESC`,
      )
      .all() as Booking[],
    documents: database
      .prepare(
        `SELECT id, student_name as studentName, mobile, email, files_json as filesJson, status,
        counselor_notes as counselorNotes, created_at as createdAt FROM document_uploads ORDER BY created_at DESC`,
      )
      .all() as DocumentUpload[],
    services: getServices(),
    colleges: getColleges(),
    blogs: getBlogs(),
    testimonials: getTestimonials(),
  };
}

export function updateLead(id: number, updates: { status?: string; paymentStatus?: string; counselorNotes?: string }) {
  const existing = getDb()
    .prepare("SELECT status, payment_status as paymentStatus, counselor_notes as counselorNotes FROM leads WHERE id = ?")
    .get(id) as { status: string; paymentStatus: string; counselorNotes: string } | undefined;

  if (!existing) return false;

  getDb()
    .prepare("UPDATE leads SET status = ?, payment_status = ?, counselor_notes = ? WHERE id = ?")
    .run(updates.status ?? existing.status, updates.paymentStatus ?? existing.paymentStatus, updates.counselorNotes ?? existing.counselorNotes, id);

  return true;
}

export function addContent(input: { type: "service" | "blog" | "testimonial" | "college"; title: string; description: string; meta?: string }) {
  const database = getDb();
  const meta = input.meta || "";
  const slug = slugify(input.title);

  if (input.type === "service") {
    database
      .prepare("INSERT OR IGNORE INTO services (title, slug, icon, description, details) VALUES (?, ?, ?, ?, ?)")
      .run(input.title, slug, "Sparkles", input.description, meta || input.description);
  }

  if (input.type === "blog") {
    database
      .prepare("INSERT OR IGNORE INTO blogs (title, slug, category, excerpt, read_time, created_at) VALUES (?, ?, ?, ?, ?, ?)")
      .run(input.title, slug, meta || "Admissions", input.description, "5 min read", now());
  }

  if (input.type === "testimonial") {
    database
      .prepare("INSERT INTO testimonials (name, role, result, quote) VALUES (?, ?, ?, ?)")
      .run(input.title, meta || "Student / Parent", "Counselling support", input.description);
  }

  if (input.type === "college") {
    database
      .prepare(
        `INSERT INTO colleges
        (name, location, country, state, course, fee_range, budget_min, budget_max, neet_hint, admission_type, features)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(input.title, meta || "India / Russia", meta?.includes("Russia") ? "Russia" : "India", "Maharashtra", "MBBS", input.description, 0, 0, "Profile based", "Counselling guidance", input.description);
  }
}

export function findUserByEmail(email: string, role: "admin" | "student") {
  return getDb()
    .prepare(
      `SELECT id, role, name, email, mobile, city, state, admission_status as admissionStatus, remarks, next_steps as nextSteps,
      appointment, password_hash as passwordHash FROM users WHERE lower(email) = lower(?) AND role = ?`,
    )
    .get(email, role) as (User & { passwordHash: string }) | undefined;
}

export function createSession(userId: number, role: "admin" | "student") {
  const token = crypto.randomUUID();
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString();
  getDb()
    .prepare("INSERT INTO sessions (user_id, role, token, expires_at, created_at) VALUES (?, ?, ?, ?, ?)")
    .run(userId, role, token, expiresAt, now());
  return { token, expiresAt };
}

export function getSessionUser(token: string, role: "admin" | "student") {
  if (!token) return null;
  const row = getDb()
    .prepare(
      `SELECT u.id, u.role, u.name, u.email, u.mobile, u.city, u.state, u.admission_status as admissionStatus,
      u.remarks, u.next_steps as nextSteps, u.appointment
      FROM sessions s JOIN users u ON u.id = s.user_id
      WHERE s.token = ? AND s.role = ? AND s.expires_at > ?`,
    )
    .get(token, role, now()) as User | undefined;
  return row ?? null;
}

export function deleteSession(token: string) {
  getDb().prepare("DELETE FROM sessions WHERE token = ?").run(token);
}

export function getStudentDashboard(user: User) {
  const database = getDb();
  const leadRows = database
    .prepare(
      `SELECT id, student_name as studentName, parent_name as parentName, mobile, whatsapp, email, city, state,
      neet_score as neetScore, neet_rank as neetRank, category, twelfth_percentage as twelfthPercentage,
      preferred_course as preferredCourse, preferred_country as preferredCountry, budget_range as budgetRange,
      message, source, status, payment_status as paymentStatus, counselor_notes as counselorNotes, created_at as createdAt
      FROM leads WHERE lower(email) = lower(?) OR mobile = ? ORDER BY created_at DESC`,
    )
    .all(user.email, user.mobile) as Lead[];

  const bookings = database
    .prepare(
      `SELECT id, student_name as studentName, parent_name as parentName, mobile, whatsapp, email, session_type as sessionType,
      appointment_date as appointmentDate, appointment_time as appointmentTime, notes, status, payment_status as paymentStatus,
      counselor_notes as counselorNotes, created_at as createdAt
      FROM bookings WHERE lower(email) = lower(?) OR mobile = ? ORDER BY created_at DESC`,
    )
    .all(user.email, user.mobile) as Booking[];

  const documents = database
    .prepare(
      `SELECT id, student_name as studentName, mobile, email, files_json as filesJson, status,
      counselor_notes as counselorNotes, created_at as createdAt
      FROM document_uploads WHERE lower(email) = lower(?) OR mobile = ? ORDER BY created_at DESC`,
    )
    .all(user.email, user.mobile) as DocumentUpload[];

  return { user, leads: leadRows, bookings, documents };
}
