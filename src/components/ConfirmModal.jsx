import React, { useEffect } from 'react';

export default function ConfirmModal({
  isOpen,
  title = 'Are you sure?',
  message = 'This action cannot be undone.',
  highlight = '',
  confirmText = 'Delete',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  loading = false
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape' && !loading) {
        onCancel?.();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, loading, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="confirm-modal-overlay"
      onClick={() => !loading && onCancel?.()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="confirm-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="confirm-modal-body">
          <div className="confirm-modal-top">
            <div className="confirm-modal-icon">
              <i className="fa-regular fa-trash-can"></i>
            </div>
            <button
              type="button"
              className="confirm-modal-close"
              onClick={onCancel}
              disabled={loading}
              aria-label="Close confirmation"
            >
              &times;
            </button>
          </div>

          <h3 id="confirm-modal-title" className="confirm-modal-title">
            {title}
          </h3>
          <p className="confirm-modal-desc">
            {message}
            {highlight && (
              <>
                {' '}
                <strong style={{ color: '#0B1B3A' }}>{highlight}</strong>
              </>
            )}
          </p>
        </div>

        <div className="confirm-modal-footer">
          <button
            type="button"
            className="admin-action-btn secondary"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelText}
          </button>
          <button
            type="button"
            className="admin-action-btn danger"
            onClick={onConfirm}
            disabled={loading}
          >
            <i className="fa-solid fa-trash-can"></i>
            <span>{loading ? 'Deleting...' : confirmText}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
