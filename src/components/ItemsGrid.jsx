import React from 'react';

function ItemsGrid({ items, onAddToCart, formatCurrency }) {
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-950/90 p-6 shadow-glow backdrop-blur-xl">
      <h3 className="text-xl font-semibold text-white">Menu items</h3>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onAddToCart(item)}
            className="group rounded-[28px] border border-white/10 bg-slate-900/80 p-4 text-left transition hover:border-orange-400 hover:bg-slate-900"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-lg font-semibold text-white">{item.name}</span>
              <span className="rounded-2xl bg-slate-800 px-3 py-1 text-sm text-slate-200">{formatCurrency(item.price)}</span>
            </div>
            <p className="mt-3 text-sm text-slate-400">Tap to add to cart.</p>
          </button>
        ))}
      </div>
    </div>
  );
}

export default ItemsGrid;
