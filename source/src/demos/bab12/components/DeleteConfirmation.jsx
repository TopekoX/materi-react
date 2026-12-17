export default function DeleteConfirmation({ onConfirm, onCancel }) {
  // Di kursus ada timer 3 detik + ProgressBar (lihat Bab 9); dihilangkan di demo ini
  return (
    <div>
      <h2>Are you sure?</h2>
      <p>Do you really want to remove this place?</p>
      <div id="confirmation-actions">
        <button onClick={onCancel} className="button-text">
          No
        </button>
        <button onClick={onConfirm} className="button">
          Yes
        </button>
      </div>
    </div>
  );
}
