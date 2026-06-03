import { createClient } from "@libsql/client";

export const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

// Ensure tables exist on first run
export async function initSchema() {
  await db.executeMultiple(`
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      number TEXT NOT NULL,
      name TEXT NOT NULL,
      depth INTEGER DEFAULT 3,
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS project_data (
      id TEXT PRIMARY KEY,
      project_id TEXT NOT NULL REFERENCES projects(id),
      page_key TEXT NOT NULL,
      field_key TEXT NOT NULL,
      value TEXT,
      updated_at TEXT DEFAULT (datetime('now'))
    );
  `);
}

// ── Projects ──────────────────────────────────────────────────────────────────

export async function getProjects() {
  const result = await db.execute(
    "SELECT * FROM projects ORDER BY created_at DESC"
  );
  return result.rows;
}

export async function getProject(id: string) {
  const result = await db.execute({
    sql: "SELECT * FROM projects WHERE id = ?",
    args: [id],
  });
  return result.rows[0] ?? null;
}

export async function createProject(data: {
  id: string;
  number: string;
  name: string;
}) {
  await db.execute({
    sql: "INSERT INTO projects (id, number, name) VALUES (?, ?, ?)",
    args: [data.id, data.number, data.name],
  });
}

// ── Project data (page fields) ─────────────────────────────────────────────

export async function getPageData(projectId: string, pageKey: string) {
  const result = await db.execute({
    sql: "SELECT field_key, value FROM project_data WHERE project_id = ? AND page_key = ?",
    args: [projectId, pageKey],
  });
  // Return as a flat object { fieldKey: value }
  return Object.fromEntries(
    result.rows.map((r) => [r.field_key as string, r.value as string])
  );
}

export async function upsertField(
  projectId: string,
  pageKey: string,
  fieldKey: string,
  value: string
) {
  const id = `${projectId}__${pageKey}__${fieldKey}`;
  await db.execute({
    sql: `INSERT INTO project_data (id, project_id, page_key, field_key, value)
          VALUES (?, ?, ?, ?, ?)
          ON CONFLICT(id) DO UPDATE SET value = excluded.value, updated_at = datetime('now')`,
    args: [id, projectId, pageKey, fieldKey, value],
  });
}
