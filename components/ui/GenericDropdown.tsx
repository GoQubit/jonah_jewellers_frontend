"use client";
import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import DownArrow from "./DownArrow";

interface DropdownProps {
  options: any[];
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  valueField?: string;
  labelField?: string;
  className?: string;
  triggerClassName?: string;
  menuClassName?: string;
  itemClassName?: string;
}

const GenericDropdown: React.FC<DropdownProps> = ({
  options,
  placeholder = "Select...",
  value,
  onChange,
  valueField = "value",
  labelField = "label",
  className = "",
  triggerClassName = "",
  menuClassName = "",
  itemClassName = "",
}) => {
  const [open, setOpen] = useState(false);
  const [menuPos, setMenuPos] = useState<{ top: number; left: number; width: number } | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // 🧩 Close dropdown on outside click (but skip if inside dropdown)
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      // ✅ Skip if click inside dropdown or portal list
      const target = event.target as HTMLElement;
      if (
        dropdownRef.current &&
        (dropdownRef.current.contains(target) || target.closest(".dropdown-menu-portal"))
      ) {
        return;
      }
      setOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 🧩 Calculate menu position
  useEffect(() => {
    if (open && dropdownRef.current) {
      const rect = dropdownRef.current.getBoundingClientRect();
      setMenuPos({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
        width: rect.width,
      });
    }
  }, [open]);

  const selectedLabel =
    options.find((opt) => opt[valueField] === value)?.[labelField] || placeholder;

  return (
    <div ref={dropdownRef} className={`relative inline-block ${className}`}>
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full gap-2 items-center justify-between rounded-full border border-gold-200 px-4 py-2.5 text-sm font-medium text-ink shadow-soft bg-white transition-colors hover:border-brand ${open ? "border-brand ring-2 ring-gold-100" : ""} ${triggerClassName}`}
      >
        <span>{selectedLabel}</span>
        <DownArrow isOpen={open} />
      </button>

      {/* Dropdown Menu (rendered in portal) */}
      {open &&
        menuPos &&
        createPortal(
          <ul
            className={`dropdown-menu-portal absolute z-[9999] mt-1 rounded-2xl border border-gold-100 bg-white p-1 shadow-[0_16px_40px_-12px_rgba(58,11,22,0.25)] max-h-60 overflow-y-auto scroller jj-fade-up ${menuClassName}`}
            style={{
              top: menuPos.top,
              left: menuPos.left,
              width: menuPos.width,
              position: "absolute",
            }}
          >
            {options.map((opt) => (
              <li
                key={opt[valueField]}
                onClick={(e) => {
                  e.stopPropagation(); // ✅ prevent outside click listener
                  if (!opt.disabled) {
                    onChange?.(opt[valueField]);
                    setOpen(false);
                  }
                }}
                className={`px-3 py-2 rounded-xl cursor-pointer text-sm transition-colors ${
                  opt.disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-gold-50 hover:text-brand"
                } ${String(opt[valueField]) === String(value ?? "") ? "bg-gold-50 text-brand font-semibold" : "text-ink"} ${itemClassName}`}
              >
                {opt[labelField]}
              </li>
            ))}
          </ul>,
          document.body
        )}
    </div>
  );
};

export default GenericDropdown;
