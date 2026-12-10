import { useEffect, useRef } from "react";

export default function Modal({ open, onClose, title, wide, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);


  const handleClick = (e) => {
    if (e.target === ref.current) onClose();
  };

  return (
    <dialog
      ref={ref}
      className={wide ? "modal modal-wide" : "modal"}
      onClose={onClose}
      onClick={handleClick}
    >
     
      {open && (
        <div className="modal-body">
          <button className="modal-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
          <h2 className="modal-title">{title}</h2>
          {children}
        </div>
      )}
    </dialog>
  );
}