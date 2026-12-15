import classes from './Input.module.css';

export default function Input({ label, invalid, ...props }) {
  return (
    <p className={classes.paragraph}>
      <label className={`${classes.label} ${invalid ? classes.invalid : ''}`}>{label}</label>
      <input className={`${classes.input} ${invalid ? classes.invalid : ''}`} {...props} />
    </p>
  );
}
