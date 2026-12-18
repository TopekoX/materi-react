import { redirect } from '../../../rr';

export function action() {
  localStorage.removeItem('token');
  return redirect('/');
}