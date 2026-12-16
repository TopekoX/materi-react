import './Header.css';

export default function Header() {
  return (
    <header style={{ alignItems: 'stretch' }}>
      <img src="/bab05-logo.svg" alt="A canvas" />
      <h1>ReactArt</h1>
      <p style={{ color: 'red', textAlign: 'left' }}>
        A community of artists and art-lovers.
      </p>
    </header>
  );
}
