import { db } from '../db/client';
import { getUser } from '../services/users';

export async function handleGetUser(req: { params: { id: string } }) {
  const user = await getUser(req.params.id);
  return user ? { status: 200, body: user } : { status: 404, body: { error: 'not found' } };
}

/** Lists users, newest first, for the admin screen. */
export async function handleListUsers(req: { query: { limit?: string } }) {
  const limit = Number(req.query.limit ?? 20);
  const rows = await db.query('SELECT id, name FROM users ORDER BY created_at DESC LIMIT $1', [limit]);
  return { status: 200, body: rows };
}
