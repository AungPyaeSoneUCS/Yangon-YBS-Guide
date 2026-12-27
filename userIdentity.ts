// Anonymous, locally generated user identifier.
// Used for community reports and feedback so submissions can be grouped
// without collecting any personal information.

const STORAGE_KEY = 'ybs_user_id';

function randomCode(len: number): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

export function getUserId(): string {
  try {
    let id = localStorage.getItem(STORAGE_KEY);
    if (!id) {
      id = randomCode(8);
      localStorage.setItem(STORAGE_KEY, id);
    }
    return id;
  } catch {
    return 'ANON' + randomCode(4);
  }
}
