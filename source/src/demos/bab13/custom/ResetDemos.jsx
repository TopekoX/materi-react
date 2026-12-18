import { useRef, useState } from 'react';
import { log } from '../log.js';

// Lecture 258: tiga cara mengosongkan form.

// 1) <button type="reset"> bawaan browser.
export function ResetType() {
  function handleSubmit(event) {
    event.preventDefault();
    log('submit (tanpa reset otomatis)');
  }
  return (
    <form onSubmit={handleSubmit}>
      <h2>Reset: type="reset"</h2>
      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" />
        </div>
        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" />
        </div>
      </div>
      <p className="form-actions">
        <button type="reset" className="button button-flat">Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}

// 2) Form dikelola dengan state: setel ulang objek state ke nilai awal.
export function ResetState() {
  const initial = { email: '', password: '' };
  const [enteredValues, setEnteredValues] = useState(initial);

  function handleInputChange(identifier, value) {
    setEnteredValues((prev) => ({ ...prev, [identifier]: value }));
  }
  function handleReset() {
    setEnteredValues(initial);
  }
  function handleSubmit(event) {
    event.preventDefault();
    log(enteredValues);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Reset: lewat state</h2>
      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" value={enteredValues.email}
            onChange={(e) => handleInputChange('email', e.target.value)} />
        </div>
        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" value={enteredValues.password}
            onChange={(e) => handleInputChange('password', e.target.value)} />
        </div>
      </div>
      <p className="form-actions">
        <button type="button" className="button button-flat" onClick={handleReset}>Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}

// 3) Form berbasis ref: panggil event.target.reset() setelah submit.
export function ResetTarget() {
  const email = useRef();
  const password = useRef();

  function handleSubmit(event) {
    event.preventDefault();
    log({ email: email.current.value, password: password.current.value });
    event.target.reset();
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Reset: event.target.reset()</h2>
      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" ref={email} />
        </div>
        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" ref={password} />
        </div>
      </div>
      <p className="form-actions">
        <button className="button">Login</button>
      </p>
    </form>
  );
}
