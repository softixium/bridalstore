import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import type { AdminOrder, CustomerOrder, OrderEvent, OrderLine, OrderStatus } from "@/lib/order-types";

type SqlOrderRow = {
  order_id: string;
  customer_name: string;
  customer_phone: string;
  event_name: string;
  event_date: string;
  notes: string;
  items_json: string;
  status: OrderStatus;
  status_note: string;
  created_at: string;
  updated_at: string;
};

type SqlEventRow = { status: OrderStatus; note: string; created_at: string };

declare global {
  // Keep one connection during Next.js development hot reloads.
  var __tbpOrderDb: DatabaseSync | undefined;
}

function database() {
  if (globalThis.__tbpOrderDb) return globalThis.__tbpOrderDb;
  const databaseFile = path.basename(process.env.ORDER_DATABASE_FILE || "orders.sqlite");
  const dbPath = path.join(process.cwd(), "data", databaseFile);
  mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath, { timeout: 5000 });
  db.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;");
  db.exec(`
    CREATE TABLE IF NOT EXISTS orders (
      order_id TEXT PRIMARY KEY,
      customer_name TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      event_name TEXT NOT NULL,
      event_date TEXT NOT NULL,
      notes TEXT NOT NULL DEFAULT '',
      items_json TEXT NOT NULL,
      status TEXT NOT NULL,
      status_note TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS order_events (
      event_id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id TEXT NOT NULL REFERENCES orders(order_id) ON DELETE CASCADE,
      status TEXT NOT NULL,
      note TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS order_events_order_id_idx ON order_events(order_id, event_id);
  `);
  globalThis.__tbpOrderDb = db;
  return db;
}

export function normalizePhone(phone: string) {
  return phone.replace(/\D/g, "");
}

function eventHistory(orderId: string): OrderEvent[] {
  const rows = database().prepare(
    "SELECT status, note, created_at FROM order_events WHERE order_id = ? ORDER BY event_id ASC"
  ).all(orderId) as SqlEventRow[];
  return rows.map((row) => ({ status: row.status, note: row.note, createdAt: row.created_at }));
}

function customerOrder(row: SqlOrderRow): CustomerOrder {
  return {
    orderId: row.order_id,
    customerName: row.customer_name,
    event: row.event_name,
    eventDate: row.event_date,
    notes: row.notes,
    items: JSON.parse(row.items_json) as OrderLine[],
    status: row.status,
    statusNote: row.status_note,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    history: eventHistory(row.order_id),
  };
}

function adminOrder(row: SqlOrderRow): AdminOrder {
  return { ...customerOrder(row), customerPhone: row.customer_phone };
}

export function createOrder(input: {
  customerName: string;
  customerPhone: string;
  event: string;
  eventDate: string;
  notes: string;
  items: OrderLine[];
}): CustomerOrder {
  const db = database();
  const now = new Date().toISOString();
  const orderId = `TBP-${randomUUID().slice(0, 8).toUpperCase()}`;
  db.exec("BEGIN IMMEDIATE");
  try {
    db.prepare(`INSERT INTO orders
      (order_id, customer_name, customer_phone, event_name, event_date, notes, items_json, status, status_note, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(orderId, input.customerName, input.customerPhone, input.event, input.eventDate,
        input.notes, JSON.stringify(input.items), "request_received", "We have received your rental request.", now, now);
    db.prepare("INSERT INTO order_events (order_id, status, note, created_at) VALUES (?, ?, ?, ?)")
      .run(orderId, "request_received", "Rental request received. The team will confirm availability and payment details.", now);
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
  const row = db.prepare("SELECT * FROM orders WHERE order_id = ?").get(orderId) as SqlOrderRow;
  return customerOrder(row);
}

export function getCustomerOrder(orderId: string, phone: string): CustomerOrder | null {
  const row = database().prepare("SELECT * FROM orders WHERE order_id = ?").get(orderId.trim().toUpperCase()) as SqlOrderRow | undefined;
  if (!row || normalizePhone(row.customer_phone) !== normalizePhone(phone)) return null;
  return customerOrder(row);
}

export function listAdminOrders(): AdminOrder[] {
  const rows = database().prepare("SELECT * FROM orders ORDER BY created_at DESC").all() as SqlOrderRow[];
  return rows.map(adminOrder);
}

export function updateOrderStatus(orderId: string, status: OrderStatus, note: string): AdminOrder | null {
  const db = database();
  const id = orderId.trim().toUpperCase();
  const current = db.prepare("SELECT * FROM orders WHERE order_id = ?").get(id) as SqlOrderRow | undefined;
  if (!current) return null;
  const now = new Date().toISOString();
  db.exec("BEGIN IMMEDIATE");
  try {
    db.prepare("UPDATE orders SET status = ?, status_note = ?, updated_at = ? WHERE order_id = ?")
      .run(status, note, now, id);
    db.prepare("INSERT INTO order_events (order_id, status, note, created_at) VALUES (?, ?, ?, ?)")
      .run(id, status, note, now);
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
  const row = db.prepare("SELECT * FROM orders WHERE order_id = ?").get(id) as SqlOrderRow;
  return adminOrder(row);
}
