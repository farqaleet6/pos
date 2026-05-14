import React from 'react';

function Cart({ cart, updateQuantity, removeFromCart, clearCart, formatCurrency }) {
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-950/90 p-6 shadow-glow backdrop-blur-xl">
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-orange-300/80">Cart</p>
          <h2 className="mt-2 text-xl font-semibold text-white">Current order</h2>
        </div>

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={clearCart}
            className="rounded-3xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-orange-400 hover:bg-white/10"
            disabled={cart.length === 0}
          >
            🗑 Clear cart
          </button>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-white/10 bg-slate-900/80 p-3">
          <table className="min-w-full text-left text-sm text-slate-300">
            <thead>
              <tr>
                <th className="px-3 py-2 text-slate-400">Item</th>
                <th className="px-3 py-2 text-slate-400">Qty</th>
                <th className="px-3 py-2 text-slate-400">Total</th>
                <th className="px-3 py-2 text-slate-400">Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-3 py-4 text-slate-500">
                    No items yet. Tap a menu card to add.
                  </td>
                </tr>
              ) : (
                cart.map((item) => (
                  <tr key={item.id} className="border-t border-white/10">
                    <td className="px-3 py-3">{item.name}</td>
                    <td className="px-3 py-3 w-24">
                      <input
                        type="number"
                        min="0"
                        value={item.quantity}
                        onChange={(event) => updateQuantity(item.id, event.target.value)}
                        className="w-full rounded-2xl border border-white/10 bg-slate-950/90 px-3 py-2 text-slate-100 outline-none"
                      />
                    </td>
                    <td className="px-3 py-3">{formatCurrency(item.price * item.quantity)}</td>
                    <td className="px-3 py-3">
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="rounded-2xl bg-red-500/15 px-3 py-2 text-xs font-semibold text-red-300 transition hover:bg-red-500/20"
                      >
                        ❌ Remove
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Cart;
