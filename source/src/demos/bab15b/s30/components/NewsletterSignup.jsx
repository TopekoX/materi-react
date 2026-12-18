import { useEffect, useState } from 'react';
import { useFetcher } from '../../../rr';

import classes from './NewsletterSignup.module.css';

function NewsletterSignup() {
  const fetcher = useFetcher();
  const { data, state } = fetcher;
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (state === 'idle' && data && data.message) {
      setMsg(data.message); // kursus: window.alert(data.message)
    }
  }, [data, state]);

  return (
    <fetcher.Form
      method="post"
      action="/newsletter"
      className={classes.newsletter}
    >
      <input
        type="email"
        placeholder="Sign up for newsletter..."
        aria-label="Sign up for newsletter"
      />
      <button>Sign up</button>
      {msg && <span data-testid="msg" style={{ marginLeft: 8 }}>{msg}</span>}
    </fetcher.Form>
  );
}

export default NewsletterSignup;
