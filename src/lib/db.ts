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
    CREATE TABLE IF NOT EXISTS ai_challenges (
      id TEXT PRIMARY KEY,
      project_id TEXT NOT NULL,
      page_key TEXT NOT NULL,
      companion_id TEXT NOT NULL,
      challenge_text TEXT NOT NULL,
      user_agree TEXT DEFAULT '',
      user_comment TEXT DEFAULT '',
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS custom_companions (
      id TEXT PRIMARY KEY,
      project_id TEXT NOT NULL,
      name TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      quote TEXT DEFAULT '',
      prompt_personality TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL,
      name TEXT DEFAULT '',
      role TEXT DEFAULT 'user',
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS clusters (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT DEFAULT '',
      created_by TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS cluster_members (
      id TEXT PRIMARY KEY,
      cluster_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      added_by TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS project_members (
      id TEXT PRIMARY KEY,
      project_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      added_by TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS project_versions (
      id TEXT PRIMARY KEY,
      project_id TEXT NOT NULL,
      version_number INTEGER NOT NULL,
      label TEXT DEFAULT '',
      snapshot TEXT NOT NULL,
      created_by TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS audit_log (
      id TEXT PRIMARY KEY,
      project_id TEXT DEFAULT '',
      cluster_id TEXT DEFAULT '',
      user_id TEXT NOT NULL,
      action TEXT NOT NULL,
      details TEXT DEFAULT '',
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);

  // Add columns to projects if they don't exist yet (migration)
  try {
    await db.executeMultiple(`
      ALTER TABLE projects ADD COLUMN cluster_id TEXT DEFAULT '';
      ALTER TABLE projects ADD COLUMN created_by TEXT DEFAULT '';
    `);
  } catch {
    // Columns already exist — ignore
  }
}

// ── AI Challenges ─────────────────────────────────────────────────────────────

export async function saveChallengeRecord(data: {
  id: string; projectId: string; pageKey: string;
  companionId: string; challengeText: string;
}) {
  await db.execute({
    sql: `INSERT INTO ai_challenges (id, project_id, page_key, companion_id, challenge_text)
          VALUES (?, ?, ?, ?, ?)`,
    args: [data.id, data.projectId, data.pageKey, data.companionId, data.challengeText],
  });
}

export async function updateChallengeResponse(id: string, agree: string, comment: string) {
  await db.execute({
    sql: `UPDATE ai_challenges SET user_agree = ?, user_comment = ? WHERE id = ?`,
    args: [agree, comment, id],
  });
}

export async function getChallengesForPage(projectId: string, pageKey: string) {
  const result = await db.execute({
    sql: `SELECT * FROM ai_challenges WHERE project_id = ? AND page_key = ? ORDER BY created_at DESC`,
    args: [projectId, pageKey],
  });
  return result.rows;
}

// ── Custom companions ─────────────────────────────────────────────────────────

export async function getCustomCompanions(projectId: string) {
  const result = await db.execute({
    sql: `SELECT * FROM custom_companions WHERE project_id = ? ORDER BY created_at ASC`,
    args: [projectId],
  });
  return result.rows;
}

export async function saveCustomCompanion(data: {
  id: string; projectId: string; name: string; title: string;
  description: string; quote: string; promptPersonality: string;
}) {
  await db.execute({
    sql: `INSERT INTO custom_companions (id, project_id, name, title, description, quote, prompt_personality)
          VALUES (?, ?, ?, ?, ?, ?, ?)`,
    args: [data.id, data.projectId, data.name, data.title, data.description, data.quote, data.promptPersonality],
  });
}

export async function deleteCustomCompanion(id: string) {
  await db.execute({ sql: `DELETE FROM custom_companions WHERE id = ?`, args: [id] });
}

// ── Users ─────────────────────────────────────────────────────────────────────

export async function upsertUser(data: { id: string; email: string; name: string }) {
  await db.execute({
    sql: `INSERT INTO users (id, email, name) VALUES (?, ?, ?)
          ON CONFLICT(id) DO UPDATE SET email = excluded.email, name = excluded.name`,
    args: [data.id, data.email, data.name],
  });
}

export async function getUser(id: string) {
  const r = await db.execute({ sql: `SELECT * FROM users WHERE id = ?`, args: [id] });
  return r.rows[0] ?? null;
}

export async function getAllUsers() {
  const r = await db.execute(`SELECT * FROM users ORDER BY created_at DESC`);
  return r.rows;
}

export async function setUserRole(userId: string, role: string) {
  await db.execute({ sql: `UPDATE users SET role = ? WHERE id = ?`, args: [role, userId] });
}

export async function isAdmin(userId: string): Promise<boolean> {
  const user = await getUser(userId);
  return (user?.role as string) === "admin";
}

// ── Clusters ──────────────────────────────────────────────────────────────────

export async function createCluster(data: { id: string; name: string; description: string; createdBy: string }) {
  await db.execute({
    sql: `INSERT INTO clusters (id, name, description, created_by) VALUES (?, ?, ?, ?)`,
    args: [data.id, data.name, data.description, data.createdBy],
  });
}

export async function getClusters() {
  const r = await db.execute(`SELECT * FROM clusters ORDER BY created_at DESC`);
  return r.rows;
}

export async function getCluster(id: string) {
  const r = await db.execute({ sql: `SELECT * FROM clusters WHERE id = ?`, args: [id] });
  return r.rows[0] ?? null;
}

export async function deleteCluster(id: string) {
  await db.execute({ sql: `DELETE FROM clusters WHERE id = ?`, args: [id] });
}

export async function addClusterMember(data: { id: string; clusterId: string; userId: string; addedBy: string }) {
  await db.execute({
    sql: `INSERT INTO cluster_members (id, cluster_id, user_id, added_by) VALUES (?, ?, ?, ?)`,
    args: [data.id, data.clusterId, data.userId, data.addedBy],
  });
}

export async function removeClusterMember(clusterId: string, userId: string) {
  await db.execute({ sql: `DELETE FROM cluster_members WHERE cluster_id = ? AND user_id = ?`, args: [clusterId, userId] });
}

export async function getClusterMembers(clusterId: string) {
  const r = await db.execute({
    sql: `SELECT cm.*, u.email, u.name FROM cluster_members cm
          JOIN users u ON u.id = cm.user_id WHERE cm.cluster_id = ?`,
    args: [clusterId],
  });
  return r.rows;
}

export async function getUserClusters(userId: string) {
  const r = await db.execute({
    sql: `SELECT c.* FROM clusters c JOIN cluster_members cm ON cm.cluster_id = c.id WHERE cm.user_id = ?`,
    args: [userId],
  });
  return r.rows;
}

export async function userHasClusterAccess(userId: string, clusterId: string): Promise<boolean> {
  const r = await db.execute({
    sql: `SELECT id FROM cluster_members WHERE cluster_id = ? AND user_id = ?`,
    args: [clusterId, userId],
  });
  return r.rows.length > 0;
}

// ── Project members ───────────────────────────────────────────────────────────

export async function addProjectMember(data: { id: string; projectId: string; userId: string; addedBy: string }) {
  await db.execute({
    sql: `INSERT INTO project_members (id, project_id, user_id, added_by) VALUES (?, ?, ?, ?)
          ON CONFLICT DO NOTHING`,
    args: [data.id, data.projectId, data.userId, data.addedBy],
  });
}

export async function removeProjectMember(projectId: string, userId: string) {
  await db.execute({ sql: `DELETE FROM project_members WHERE project_id = ? AND user_id = ?`, args: [projectId, userId] });
}

export async function getProjectMembers(projectId: string) {
  const r = await db.execute({
    sql: `SELECT pm.*, u.email, u.name FROM project_members pm
          JOIN users u ON u.id = pm.user_id WHERE pm.project_id = ?`,
    args: [projectId],
  });
  return r.rows;
}

export async function userHasProjectAccess(userId: string, projectId: string): Promise<boolean> {
  const r = await db.execute({
    sql: `SELECT id FROM project_members WHERE project_id = ? AND user_id = ?`,
    args: [projectId, userId],
  });
  return r.rows.length > 0;
}

// ── Projects (extended) ───────────────────────────────────────────────────────

export async function getProjectsForUser(userId: string) {
  // Admin sees all; regular user sees projects they are members of
  const r = await db.execute({
    sql: `SELECT DISTINCT p.* FROM projects p
          LEFT JOIN project_members pm ON pm.project_id = p.id
          WHERE p.created_by = ? OR pm.user_id = ?
          ORDER BY p.created_at DESC`,
    args: [userId, userId],
  });
  return r.rows;
}

// ── Versioning ────────────────────────────────────────────────────────────────

export async function createProjectVersion(data: {
  id: string; projectId: string; label: string; snapshot: string; createdBy: string;
}) {
  // Get next version number
  const r = await db.execute({
    sql: `SELECT MAX(version_number) as max_v FROM project_versions WHERE project_id = ?`,
    args: [data.projectId],
  });
  const nextVersion = ((r.rows[0]?.max_v as number) ?? 0) + 1;

  await db.execute({
    sql: `INSERT INTO project_versions (id, project_id, version_number, label, snapshot, created_by)
          VALUES (?, ?, ?, ?, ?, ?)`,
    args: [data.id, data.projectId, nextVersion, data.label, data.snapshot, data.createdBy],
  });
  return nextVersion;
}

export async function getProjectVersions(projectId: string) {
  const r = await db.execute({
    sql: `SELECT id, project_id, version_number, label, created_by, created_at FROM project_versions
          WHERE project_id = ? ORDER BY version_number DESC`,
    args: [projectId],
  });
  return r.rows;
}

export async function getProjectVersion(versionId: string) {
  const r = await db.execute({ sql: `SELECT * FROM project_versions WHERE id = ?`, args: [versionId] });
  return r.rows[0] ?? null;
}

export async function getAllProjectData(projectId: string) {
  const r = await db.execute({
    sql: `SELECT page_key, field_key, value FROM project_data WHERE project_id = ?`,
    args: [projectId],
  });
  return r.rows;
}

// ── Audit log ─────────────────────────────────────────────────────────────────

export async function logAction(data: {
  id: string; userId: string; action: string;
  details?: string; projectId?: string; clusterId?: string;
}) {
  await db.execute({
    sql: `INSERT INTO audit_log (id, user_id, action, details, project_id, cluster_id) VALUES (?, ?, ?, ?, ?, ?)`,
    args: [data.id, data.userId, data.action, data.details ?? "", data.projectId ?? "", data.clusterId ?? ""],
  });
}

export async function getAuditLog(limit = 100) {
  const r = await db.execute({
    sql: `SELECT al.*, u.email, u.name FROM audit_log al
          LEFT JOIN users u ON u.id = al.user_id
          ORDER BY al.created_at DESC LIMIT ?`,
    args: [limit],
  });
  return r.rows;
}

export async function getProjectAuditLog(projectId: string) {
  const r = await db.execute({
    sql: `SELECT al.*, u.email, u.name FROM audit_log al
          LEFT JOIN users u ON u.id = al.user_id
          WHERE al.project_id = ? ORDER BY al.created_at DESC`,
    args: [projectId],
  });
  return r.rows;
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
  id: string; number: string; name: string;
  clusterId?: string; createdBy?: string;
}) {
  await db.execute({
    sql: "INSERT INTO projects (id, number, name, cluster_id, created_by) VALUES (?, ?, ?, ?, ?)",
    args: [data.id, data.number, data.name, data.clusterId ?? "", data.createdBy ?? ""],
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
