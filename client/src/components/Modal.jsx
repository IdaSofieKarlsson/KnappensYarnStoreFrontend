import { useEffect, useRef } from "react";
import "./Modal.css";

// Reusable popup built on the native <dialog> element.
// Closes with the Escape key, the close button, or a click outside the box.
export default function Modal({ isOpen, onClose, labelledBy, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // A click lands on the <dialog> itself only when it hits the backdrop area.
  function handleClick(event) {
    if (event.target === dialogRef.current) {
      onClose();
    }
  }

  // Escape fires "cancel"; let React state close the dialog instead.
  function handleCancel(event) {
    event.preventDefault();
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby={labelledBy}
      onClick={handleClick}
      onCancel={handleCancel}
    >
      <div className="modal-box">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Stäng">
          ×
        </button>
        {isOpen && children}
      </div>
    </dialog>
  );
}
