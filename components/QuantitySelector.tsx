"use client";

export default function QuantitySelector({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="inline-flex items-center rounded-md border">
      <button className="px-3 py-1" onClick={() => onChange(Math.max(1, value - 1))}>-</button>
      <span className="px-3 py-1 min-w-8 text-center">{value}</span>
      <button className="px-3 py-1" onClick={() => onChange(value + 1)}>+</button>
    </div>
  );
}
