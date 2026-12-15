import './shell.css';

export default function Shell({ title, children }) {
  return (
    <div id="wrap">
      {title && <div className="shell-title">{title}</div>}
      {children}
    </div>
  );
}
