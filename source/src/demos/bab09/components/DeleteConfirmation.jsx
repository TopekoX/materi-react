import { useEffect } from 'react';
import ProgressBar from './ProgressBar.jsx';

const TIMER = 3000;

export default function DeleteConfirmation({ onConfirm, onCancel }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onConfirm();
    }, TIMER);

    return () => {
      clearTimeout(timer);
    };
  }, [onConfirm]);

  return (
    <div id="delete-confirmation">
      <h2>Are you sure?</h2>
      <p>Do you really want to remove this place?</p>
      <div className="actions">
        <button onClick={onCancel}>No</button>
        <button onClick={onConfirm}>Yes</button>
      </div>
      <ProgressBar timer={TIMER} />
    </div>
  );
}
