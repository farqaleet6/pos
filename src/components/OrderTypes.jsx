import React from 'react';

function OrderTypes({
  orderType,
  setOrderType,
  tables,
  table,
  setTable,
  freeSelectedTable,
  customerName,
  setCustomerName,
  customerPhone,
  setCustomerPhone,
  customerAddress,
  setCustomerAddress,
  specialNote,
  setSpecialNote,
  paymentMethod,
  setPaymentMethod,
  prepaidRequired,
  setPrepaidRequired,
  discount,
  setDiscount,
  taxEnabled,
  setTaxEnabled,
  taxMode,
  setTaxMode,
  taxRate,
  setTaxRate,
  fixedTaxRate,
  setFixedTaxRate,
  cash,
  setCash,
  riderOptions,
  riderEditable,
  riderName,
  setRiderName,
}) {
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-950/90 p-6 shadow-glow backdrop-blur-xl">
      <div className="grid gap-4">
        <div className="grid gap-2">
          <span className="text-sm uppercase tracking-[0.35em] text-slate-400">Order type</span>
          <div className="grid grid-cols-3 gap-3">
            {['dinein', 'takeaway', 'delivery'].map((type) => (
              <button
                key={type}
                onClick={() => setOrderType(type)}
                className={`rounded-3xl px-3 py-2 text-sm transition ${
                  orderType === type
                    ? 'bg-orange-500 text-slate-950'
                    : 'bg-white/5 text-slate-200 hover:bg-white/10'
                }`}
              >
                {type === 'dinein' ? 'Dine-in' : type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {orderType === 'dinein' && (
          <div className="grid gap-3">
            <label className="grid gap-2 text-sm text-slate-300">
              Table
              <select
                value={table}
                onChange={(event) => setTable(event.target.value)}
                className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none"
              >
                {tables.map((tableItem) => (
                  <option key={tableItem.id} value={tableItem.id}>
                    {tableItem.id} {tableItem.status === 'occupied' ? '(Occupied)' : '(Free)'}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={freeSelectedTable}
              disabled={tables.find((item) => item.id === table)?.status !== 'occupied'}
              className="rounded-3xl bg-slate-900/80 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Free selected table
            </button>
          </div>
        )}

        {(orderType === 'takeaway' || orderType === 'delivery') && (
          <div className="grid gap-3 rounded-[28px] border border-white/10 bg-slate-900/80 p-4 text-slate-200">
            <div className="flex items-center justify-between text-sm text-slate-400">
              <span>Customer details</span>
              <span>{orderType === 'delivery' ? 'Required for delivery' : 'Optional for takeaway'}</span>
            </div>
            <label className="grid gap-2 text-sm text-slate-300">
              Name
              <input
                value={customerName}
                onChange={(event) => setCustomerName(event.target.value)}
                className="rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none"
                placeholder="Customer name"
              />
            </label>
            <label className="grid gap-2 text-sm text-slate-300">
              Phone
              <input
                value={customerPhone}
                onChange={(event) => setCustomerPhone(event.target.value)}
                className="rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none"
                placeholder="Customer phone"
              />
            </label>
            {orderType === 'delivery' && (
              <label className="grid gap-2 text-sm text-slate-300">
                Address
                <input
                  value={customerAddress}
                  onChange={(event) => setCustomerAddress(event.target.value)}
                  className="rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none"
                  placeholder="Delivery address"
                />
              </label>
            )}
            {orderType === 'delivery' && (
              <label className="grid gap-2 text-sm text-slate-300">
                Rider
                {riderEditable ? (
                  <select
                    value={riderName}
                    onChange={(event) => setRiderName(event.target.value)}
                    className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none"
                  >
                    {riderOptions.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-slate-100">{riderName}</div>
                )}
              </label>
            )}
          </div>
        )}

        <label className="grid gap-2 text-sm text-slate-300">
          Special note
          <textarea
            value={specialNote}
            onChange={(event) => setSpecialNote(event.target.value)}
            rows="3"
            className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none resize-none"
            placeholder="Add a note for this order"
          />
        </label>

        <div className="grid gap-2 text-sm text-slate-300">
          <span className="font-medium">Payment mode</span>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setPaymentMethod('cash')}
              className={`rounded-3xl px-3 py-2 transition ${
                paymentMethod === 'cash'
                  ? 'bg-orange-500 text-slate-950'
                  : 'bg-white/5 text-slate-200 hover:bg-white/10'
              }`}
            >
              Cash Payment
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod('online')}
              className={`rounded-3xl px-3 py-2 transition ${
                paymentMethod === 'online'
                  ? 'bg-orange-500 text-slate-950'
                  : 'bg-white/5 text-slate-200 hover:bg-white/10'
              }`}
            >
              Online Payment
            </button>
          </div>
        </div>

        {paymentMethod === 'online' && (
          <label className="flex items-center gap-3 rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={prepaidRequired}
              onChange={(event) => setPrepaidRequired(event.target.checked)}
              className="h-4 w-4 rounded border-white/20 bg-slate-950 text-orange-500 focus:ring-orange-400"
            />
            Prepaid
          </label>
        )}

        <label className="grid gap-2 text-sm text-slate-300">
          Discount
          <input
            type="number"
            min="0"
            value={discount}
            onChange={(event) => setDiscount(Number(event.target.value))}
            className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none"
          />
        </label>

        <label className="grid gap-2 text-sm text-slate-300">
          Tax %
          <input
            type="number"
            min="0"
            value={taxMode === 'fixed' ? fixedTaxRate : taxRate}
            onChange={(event) => {
              const value = Number(event.target.value);
              if (taxMode === 'fixed') {
                setFixedTaxRate(value);
              } else {
                setTaxRate(value);
              }
            }}
            disabled={!taxEnabled || taxMode === 'fixed'}
            className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none disabled:cursor-not-allowed disabled:opacity-60"
          />
        </label>

        <div className="grid gap-2 text-sm text-slate-300">
          <span className="font-medium">Tax mode</span>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setTaxMode('fixed')}
              className={`rounded-3xl px-3 py-2 transition ${
                taxMode === 'fixed'
                  ? 'bg-orange-500 text-slate-950'
                  : 'bg-white/5 text-slate-200 hover:bg-white/10'
              }`}
            >
              Fixed
            </button>
            <button
              type="button"
              onClick={() => setTaxMode('editable')}
              className={`rounded-3xl px-3 py-2 transition ${
                taxMode === 'editable'
                  ? 'bg-orange-500 text-slate-950'
                  : 'bg-white/5 text-slate-200 hover:bg-white/10'
              }`}
            >
              Editable
            </button>
          </div>
        </div>

        <label className="grid gap-2 text-sm text-slate-300">
          Cash Received
          <input
            type="number"
            min="0"
            value={cash}
            onChange={(event) => setCash(Number(event.target.value))}
            className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none"
          />
        </label>
      </div>
    </div>
  );
}

export default OrderTypes;
