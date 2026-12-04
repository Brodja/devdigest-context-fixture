import { getUser } from '../services/users';

export async function handleGetUser(req: { params: { id: string } }) {
  const user = await getUser(req.params.id);
  return user ? { status: 200, body: user } : { status: 404, body: { error: 'not found' } };
}
