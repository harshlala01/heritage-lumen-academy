import React, { useState, useRef, useEffect } from 'react';

export function getStatusDotColor(label = '') {
  const key = String(label).trim().toLowerCase();
  if (key.includes('upcoming') || key.includes('scheduled')) return '#2563EB';
  if (key.includes('ongoing') || key.includes('active') || key.includes('live')) return '#16A34A';
  if (key.includes('completed') || key.includes('concluded') || key.includes('done')) return '#475569';
  if (key.includes('postponed') || key.includes('pending') || key.includes('rescheduled')) return '#D97706';
  if (key.includes('cancelled') || key.includes('canceled')) return '#DC2626';
  return '#B8860B';
}

export default function CustomSelect({
  value = '',
  onChange,
  options = [],
  placeholder = 'Select an option',
  required = false,
  id
}) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  const normalizedOptions = options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  );

  const selectedOption = normalizedOptions.find((opt) => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSelect = (optValue) => {
    setOpen(false);
    if (onChange) onChange(optValue);
  };

  return (
    <div className="custom-select-wrapper" ref={wrapperRef}>
      {required && (
        <input
          tabIndex={-1}
          aria-hidden="true"
          value={value || ''}
          onChange={() => {}}
          required
          style={{
            position: 'absolute',
            opacity: 0,
            pointerEvents: 'none',
            width: '1px',
            height: '1px',
            bottom: 0,
            left: '50%'
          }}
        />
      )}

      <button
        type="button"
        id={id}
        className={`custom-select-trigger ${open ? 'open' : ''} ${!selectedOption ? 'is-placeholder' : ''}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="custom-select-value-wrap">
          {selectedOption?.dotColor && (
            <span
              className="custom-select-dot"
              style={{ backgroundColor: selectedOption.dotColor }}
            />
          )}
          <span className="custom-select-label">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>
        <i className={`fa-solid fa-chevron-down custom-select-chevron ${open ? 'rotated' : ''}`}></i>
      </button>

      {open && (
        <div
          className="custom-select-menu"
          role="listbox"
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          <div className="custom-select-menu-header">{placeholder}</div>
          {normalizedOptions.map((opt) => {
            const isSelected = opt.value === value;
            const isDanger = opt.isDanger || String(opt.label).toLowerCase().includes('cancel');
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={`custom-select-option ${isSelected ? 'selected' : ''} ${opt.isAction ? 'is-action' : ''}`}
                style={isDanger && !isSelected ? { color: '#DC2626' } : undefined}
                onClick={() => handleSelect(opt.value)}
              >
                <span className="custom-select-value-wrap">
                  {opt.dotColor && (
                    <span
                      className="custom-select-dot"
                      style={{ backgroundColor: opt.dotColor }}
                    />
                  )}
                  <span>{opt.label}</span>
                </span>
                {isSelected && <i className="fa-solid fa-check custom-select-check"></i>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
