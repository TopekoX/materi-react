// Lecture 254, bagian pertama: tombol di dalam <form> dengan onClick. Tombol itu tetap
// men-submit form, sehingga browser MEMUAT ULANG halaman (permintaan GET ke server dev).
const KEY = 'bab13-native-loads';
const loads = Number(sessionStorage.getItem(KEY) || 0) + 1;
sessionStorage.setItem(KEY, String(loads));

export default function Native() {
  function handleSubmit() {
    console.log('submitted'); // hilang begitu halaman dimuat ulang
  }

  return (
    <form>
      {/* Dua input tersembunyi ini hanya agar GET hasil submit kembali ke demo yang sama */}
      <input type="hidden" name="demo" value="bab13" />
      <input type="hidden" name="step" value="native" />
      <h2>Login</h2>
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
        <button className="button" onClick={handleSubmit}>Login</button>
      </p>
      <p style={{ fontSize: '0.8rem', color: '#ffca99', wordBreak: 'break-all' }}>
        Halaman dimuat: {loads} kali<br />
        Query URL: {window.location.search || '(kosong)'}
      </p>
    </form>
  );
}
