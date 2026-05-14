import { useMemo, useState } from 'react';
import CategorySidebar from './components/CategorySidebar';
import ItemsGrid from './components/ItemsGrid';
import Cart from './components/Cart';
import OrderTypes from './components/OrderTypes';
import Receipt from './components/Receipt';
import TableSelector from './components/TableSelector';
import { categories as defaultCategories, items as defaultItems } from './data/menu';
import { defaultTables, defaultUsers, defaultRiders } from './data/defaultState';
import { formatCurrency } from './utils/format';

const summaryRow = (label, value) => (
  <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-slate-300">
    <span>{label}</span>
    <strong className="text-slate-50">{value}</strong>
  </div>
);

function App() {
  const [screen, setScreen] = useState('login');
  const [categories, setCategories] = useState(defaultCategories);
  const [items, setItems] = useState(defaultItems);
  const [activeCategory, setActiveCategory] = useState(defaultCategories[0].id);
  const [cart, setCart] = useState([]);
  const [orderType, setOrderType] = useState('dinein');
  const [tables, setTables] = useState(defaultTables);
  const [table, setTable] = useState(defaultTables[0]?.id || '');
  const [discount, setDiscount] = useState(0);
  const [taxEnabled, setTaxEnabled] = useState(true);
  const [taxMode, setTaxMode] = useState('editable');
  const [taxRate, setTaxRate] = useState(10);
  const [fixedTaxRate, setFixedTaxRate] = useState(10);
  const [cash, setCash] = useState(0);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [specialNote, setSpecialNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [prepaidRequired, setPrepaidRequired] = useState(false);
  const [riderOptions, setRiderOptions] = useState(defaultRiders);
  const [riderName, setRiderName] = useState(defaultRiders[0]);
  const [newTableName, setNewTableName] = useState('');
  const [mergeSource, setMergeSource] = useState(defaultTables[0]?.id || '');
  const [mergeTarget, setMergeTarget] = useState(defaultTables[1]?.id || defaultTables[0]?.id || '');
  const [shiftFrom, setShiftFrom] = useState(defaultTables[0]?.id || '');
  const [shiftTo, setShiftTo] = useState(defaultTables[1]?.id || defaultTables[0]?.id || '');
  const [riderEditable, setRiderEditable] = useState(true);
  const [newRiderName, setNewRiderName] = useState('');
  const [brandName, setBrandName] = useState('Glow Billing Studio');
  const [users, setUsers] = useState(defaultUsers);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newItemName, setNewItemName] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');
  const [newItemCategory, setNewItemCategory] = useState(defaultCategories[0].id);
  const [newUserName, setNewUserName] = useState('');
  const [newUserRole, setNewUserRole] = useState('Staff');

  const visibleItems = useMemo(
    () => items.filter((item) => item.category === activeCategory),
    [items, activeCategory],
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart],
  );

  const appliedDiscount = Math.min(discount, subtotal);
  const total = Math.max(0, subtotal - appliedDiscount);
  const actualTaxRate = taxEnabled ? (taxMode === 'fixed' ? fixedTaxRate : taxRate) : 0;
  const taxAmount = Math.max(0, (total * actualTaxRate) / 100);
  const grandTotal = Math.max(0, total + taxAmount);
  const change = Math.max(0, cash - grandTotal);

  const addToCart = (item) => {
    setCart((current) => {
      const exists = current.find((row) => row.id === item.id);
      if (exists) {
        return current.map((row) =>
          row.id === item.id ? { ...row, quantity: row.quantity + 1 } : row,
        );
      }
      return [...current, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (itemId, value) => {
    const quantity = Math.max(0, Number(value));
    setCart((current) =>
      current
        .map((row) => (row.id === itemId ? { ...row, quantity } : row))
        .filter((row) => row.quantity > 0),
    );
  };

  const removeFromCart = (itemId) => {
    setCart((current) => current.filter((row) => row.id !== itemId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const addCategory = () => {
    const name = newCategoryName.trim();
    if (!name) return;
    const id = name.toLowerCase().replace(/\s+/g, '-');
    if (categories.some((cat) => cat.id === id)) return;
    const nextCategory = { id, name };
    setCategories((current) => [...current, nextCategory]);
    setActiveCategory(id);
    setNewCategoryName('');
  };

  const addTable = () => {
    const name = newTableName.trim();
    if (!name || tables.some((item) => item.id === name)) return;
    const nextTable = { id: name, status: 'free', mergedWith: null };
    setTables((current) => [...current, nextTable]);
    setNewTableName('');
  };

  const removeTable = (tableId) => {
    setTables((current) => {
      const next = current.filter((item) => item.id !== tableId);
      if (table === tableId) {
        setTable(next[0]?.id ?? '');
      }
      if (mergeSource === tableId) {
        setMergeSource(next[0]?.id ?? '');
      }
      if (mergeTarget === tableId) {
        setMergeTarget(next[0]?.id ?? '');
      }
      if (shiftFrom === tableId) {
        setShiftFrom(next[0]?.id ?? '');
      }
      if (shiftTo === tableId) {
        setShiftTo(next[0]?.id ?? '');
      }
      return next;
    });
  };

  const toggleTableStatus = (tableId) => {
    setTables((current) =>
      current.map((item) =>
        item.id === tableId
          ? {
              ...item,
              status: item.status === 'free' ? 'occupied' : 'free',
              mergedWith: item.status === 'free' ? item.mergedWith : null,
            }
          : item,
      ),
    );
  };

  const freeTable = (tableId) => {
    setTables((current) =>
      current.map((item) =>
        item.id === tableId ? { ...item, status: 'free' } : item,
      ),
    );
  };

  const mergeTables = () => {
    if (!mergeSource || !mergeTarget || mergeSource === mergeTarget) return;
    const mergeKey = `${mergeSource}+${mergeTarget}`;
    setTables((current) =>
      current.map((item) =>
        item.id === mergeSource || item.id === mergeTarget
          ? { ...item, status: 'occupied', mergedWith: mergeKey }
          : item,
      ),
    );
  };

  const shiftTable = () => {
    if (!shiftFrom || !shiftTo || shiftFrom === shiftTo) return;
    const sourceTable = tables.find((item) => item.id === shiftFrom);
    const targetTable = tables.find((item) => item.id === shiftTo);
    if (!sourceTable || !targetTable) return;
    if (targetTable.status !== 'free') return;

    setTables((current) =>
      current.map((item) => {
        if (item.id === shiftFrom) {
          return { ...item, status: 'free', mergedWith: null };
        }
        if (item.id === shiftTo) {
          return { ...item, status: 'occupied', mergedWith: null };
        }
        return item;
      }),
    );

    if (table === shiftFrom) {
      setTable(shiftTo);
    }
  };

  const printReceipt = () => {
    const orderTypeLabel = orderType === 'dinein' ? 'Dine-in' : orderType === 'takeaway' ? 'Takeaway' : 'Delivery';
    const receiptLines = cart.map((entry) => {
      const lineTotal = formatCurrency(entry.price * entry.quantity);
      return `<tr><td>${entry.name}</td><td>${entry.quantity}</td><td>${lineTotal}</td></tr>`;
    });

    const cashierNote = `
      <div class="receipt-note">Receipt generated for an 80mm thermal printer.</div>`;

    const receiptHtml = `
      <!doctype html>
      <html>
        <head>
          <meta charset="utf-8" />
          <title>Receipt</title>
          <style>
            body { margin: 0; padding: 12px; font-family: 'Courier New', Courier, monospace; color: #000; background: #fff; }
            .receipt { width: 80mm; max-width: 80mm; }
            .receipt h1, .receipt h2, .receipt h3 { margin: 0; padding: 0; }
            .receipt-header { text-align: center; margin-bottom: 12px; }
            .receipt-header h1 { font-size: 16px; }
            .receipt-table { width: 100%; border-collapse: collapse; margin-top: 10px; }
            .receipt-table td { padding: 4px 0; font-size: 12px; }
            .receipt-table .name { width: 55%; }
            .receipt-table .qty { width: 15%; text-align: center; }
            .receipt-table .amount { width: 30%; text-align: right; }
            .receipt-summary { margin-top: 12px; font-size: 12px; }
            .receipt-summary div { display: flex; justify-content: space-between; margin: 3px 0; }
            .receipt-info { margin-top: 10px; font-size: 11px; }
            .receipt-note { margin-top: 12px; font-size: 10px; color: #555; }
            .divider { border-top: 1px dashed #222; margin: 10px 0; }
            @media print {
              body { margin: 0; }
              .receipt { width: 80mm; }
            }
          </style>
        </head>
        <body>
          <div class="receipt">
            <div class="receipt-header">
              <h1>${brandName}</h1>
              <div>80mm Receipt</div>
            </div>
            <div class="receipt-info">
              <div>Date: ${new Date().toLocaleString()}</div>
              <div>Order: ${orderTypeLabel}</div>
              ${orderType === 'dinein' ? `<div>Table: ${table}</div>` : ''}
              ${orderType !== 'dinein' ? `<div>Customer: ${customerName || '-'} ${customerPhone ? `(${customerPhone})` : ''}</div>` : ''}
              ${orderType === 'delivery' ? `<div>Address: ${customerAddress || '-'}</div>` : ''}
            </div>
            <div class="divider"></div>
            <table class="receipt-table">
              <tbody>
                ${receiptLines.join('')}
              </tbody>
            </table>
            <div class="divider"></div>
            <div class="receipt-summary">
              <div><span>Subtotal</span><span>${formatCurrency(subtotal)}</span></div>
              <div><span>Discount</span><span>${formatCurrency(appliedDiscount)}</span></div>
              <div><span>Tax</span><span>${taxEnabled ? formatCurrency(taxAmount) : formatCurrency(0)}</span></div>
              <div><strong>Total</strong><strong>${formatCurrency(grandTotal)}</strong></div>
              <div><span>Cash</span><span>${formatCurrency(cash)}</span></div>
              <div><span>Change</span><span>${formatCurrency(change)}</span></div>
            </div>
            ${paymentMethod ? `<div class="receipt-info"><div>Payment: ${paymentMethod === 'cash' ? 'Cash' : 'Online'}</div></div>` : ''}
            ${specialNote ? `<div class="receipt-info"><div>Note: ${specialNote}</div></div>` : ''}
            ${cashierNote}
          </div>
          <script>window.onload = function() { window.print(); };</script>
        </body>
      </html>
    `;

    if (orderType === 'dinein') {
      setTables((current) =>
        current.map((item) =>
          item.id === table ? { ...item, status: 'occupied' } : item,
        ),
      );
    }

    const receiptWindow = window.open('', '_blank', 'width=450,height=700');
    if (receiptWindow) {
      receiptWindow.document.open();
      receiptWindow.document.write(receiptHtml);
      receiptWindow.document.close();
    } else {
      alert('Unable to open receipt window. Please allow popups for this site.');
    }
  };

  const addItem = () => {
    const name = newItemName.trim();
    const price = Number(newItemPrice);
    if (!name || !newItemCategory || Number.isNaN(price) || price <= 0) return;
    const id = name.toLowerCase().replace(/\s+/g, '-');
    if (items.some((item) => item.id === id)) return;
    setItems((current) => [...current, { id, name, category: newItemCategory, price }]);
    setNewItemName('');
    setNewItemPrice('');
  };

  const addUser = () => {
    const name = newUserName.trim();
    const role = newUserRole.trim();
    if (!name || !role) return;
    const id = `${name.toLowerCase().replace(/\s+/g, '-')}-${users.length + 1}`;
    setUsers((current) => [...current, { id, name, role }]);
    setNewUserName('');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4">
          <header className="flex flex-wrap items-center justify-between gap-4 rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-glow backdrop-blur-xl">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-orange-300/80">Hyper POS</p>
              <h1 className="mt-2 text-3xl font-semibold text-white">{brandName}</h1>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setScreen('dashboard')}
                className={`rounded-3xl px-5 py-3 transition ${screen === 'dashboard' ? 'bg-orange-500 text-slate-950' : 'bg-white/5 text-slate-200 hover:bg-white/10'}`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setScreen('pos')}
                className={`rounded-3xl px-5 py-3 transition ${screen === 'pos' ? 'bg-orange-500 text-slate-950' : 'bg-white/5 text-slate-200 hover:bg-white/10'}`}
              >
                Billing
              </button>
              <button
                onClick={() => setScreen('admin')}
                className={`rounded-3xl px-5 py-3 transition ${screen === 'admin' ? 'bg-orange-500 text-slate-950' : 'bg-white/5 text-slate-200 hover:bg-white/10'}`}
              >
                Admin
              </button>
              <button
                onClick={() => setScreen('login')}
                className="rounded-3xl border border-white/10 bg-white/5 px-5 py-3 text-slate-200 transition hover:bg-white/10"
              >
                Log out
              </button>
            </div>
          </header>

          {screen === 'login' && (
            <main className="rounded-[32px] border border-white/10 bg-slate-950/90 p-8 shadow-glow backdrop-blur-xl">
              <div className="max-w-xl space-y-6">
                <h2 className="text-2xl font-semibold text-white">Welcome back</h2>
                <p className="text-slate-400">Sign in to access the billing dashboard.</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="grid gap-2 text-sm text-slate-300">
                    Username
                    <input className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none transition focus:border-orange-400" placeholder="cashier" />
                  </label>
                  <label className="grid gap-2 text-sm text-slate-300">
                    Password
                    <input type="password" className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none transition focus:border-orange-400" placeholder="password" />
                  </label>
                </div>
                <button onClick={() => setScreen('dashboard')} className="rounded-3xl bg-orange-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-orange-400">
                  Sign in
                </button>
              </div>
            </main>
          )}

          {screen === 'dashboard' && (
            <main className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
              <section className="rounded-[32px] border border-white/10 bg-slate-950/90 p-6 shadow-glow backdrop-blur-xl">
                <h2 className="text-2xl font-semibold text-white">Dashboard</h2>
                <p className="mt-3 text-slate-400">Choose a workspace and start serving customers.</p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <button onClick={() => setScreen('pos')} className="rounded-[28px] border border-white/10 bg-slate-900/90 px-6 py-5 text-left text-white shadow-sm transition hover:border-orange-400 hover:bg-slate-900">
                    <div className="text-base font-semibold">Point of Sale</div>
                    <p className="mt-2 text-slate-400">Open the billing screen and send orders to the kitchen.</p>
                  </button>
                  <button onClick={() => setScreen('admin')} className="rounded-[28px] border border-white/10 bg-slate-900/90 px-6 py-5 text-left text-white shadow-sm transition hover:border-orange-400 hover:bg-slate-900">
                    <div className="text-base font-semibold">Admin Panel</div>
                    <p className="mt-2 text-slate-400">Manage menu items, categories, pricing and users.</p>
                  </button>
                </div>
              </section>
              <section className="rounded-[32px] border border-white/10 bg-slate-950/90 p-6 shadow-glow backdrop-blur-xl">
                <h2 className="text-2xl font-semibold text-white">Live summary</h2>
                <div className="mt-6 space-y-4">
                  {summaryRow('Categories', categories.length)}
                  {summaryRow('Menu items', items.length)}
                  {summaryRow('Users', users.length)}
                  {summaryRow('Cart total', formatCurrency(subtotal))}
                </div>
              </section>
            </main>
          )}

          {screen === 'pos' && (
            <main className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
              <section className="space-y-6">
                <div className="rounded-[32px] border border-white/10 bg-slate-950/90 p-6 shadow-glow backdrop-blur-xl">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.35em] text-orange-300/80">Billing screen</p>
                      <h2 className="mt-3 text-2xl font-semibold text-white">Take orders fast</h2>
                    </div>
                    <div className="rounded-3xl bg-slate-900/80 px-4 py-2 text-sm text-slate-300">Order type: {orderType}</div>
                  </div>
                  <CategorySidebar
                    categories={categories}
                    activeCategory={activeCategory}
                    onCategorySelect={setActiveCategory}
                  />
                </div>

                {orderType === 'dinein' && (
                  <TableSelector
                    tables={tables}
                    selectedTable={table}
                    onSelectTable={(selected) => setTable(selected)}
                  />
                )}

                <ItemsGrid items={visibleItems} onAddToCart={addToCart} formatCurrency={formatCurrency} />
              </section>

              <aside className="space-y-6">
                <Cart
                  cart={cart}
                  updateQuantity={updateQuantity}
                  removeFromCart={removeFromCart}
                  clearCart={clearCart}
                  formatCurrency={formatCurrency}
                />
                <OrderTypes
                  orderType={orderType}
                  setOrderType={setOrderType}
                  tables={tables}
                  table={table}
                  setTable={setTable}
                  freeSelectedTable={() => freeTable(table)}
                  customerName={customerName}
                  setCustomerName={setCustomerName}
                  customerPhone={customerPhone}
                  setCustomerPhone={setCustomerPhone}
                  customerAddress={customerAddress}
                  setCustomerAddress={setCustomerAddress}
                  specialNote={specialNote}
                  setSpecialNote={setSpecialNote}
                  paymentMethod={paymentMethod}
                  setPaymentMethod={setPaymentMethod}
                  prepaidRequired={prepaidRequired}
                  setPrepaidRequired={setPrepaidRequired}
                  discount={discount}
                  setDiscount={setDiscount}
                  taxEnabled={taxEnabled}
                  setTaxEnabled={setTaxEnabled}
                  taxMode={taxMode}
                  setTaxMode={setTaxMode}
                  taxRate={taxRate}
                  setTaxRate={setTaxRate}
                  fixedTaxRate={fixedTaxRate}
                  setFixedTaxRate={setFixedTaxRate}
                  cash={cash}
                  setCash={setCash}
                  riderOptions={riderOptions}
                  riderEditable={riderEditable}
                  riderName={riderName}
                  setRiderName={setRiderName}
                />
                <Receipt
                  subtotal={subtotal}
                  appliedDiscount={appliedDiscount}
                  taxAmount={taxAmount}
                  grandTotal={grandTotal}
                  change={change}
                  formatCurrency={formatCurrency}
                  onPrintReceipt={printReceipt}
                />
              </aside>
            </main>
          )}

          {screen === 'admin' && (
            <main className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <section className="rounded-[32px] border border-white/10 bg-slate-950/90 p-6 shadow-glow backdrop-blur-xl">
                <h2 className="text-2xl font-semibold text-white">Admin Panel</h2>
                <div className="mt-6 grid gap-6">
                  <div className="rounded-[28px] border border-white/10 bg-slate-900/80 p-4">
                    <h3 className="text-lg font-semibold text-white">Brand title</h3>
                    <p className="mt-2 text-sm text-slate-400">Update the header name that appears across the app.</p>
                    <input
                      value={brandName}
                      onChange={(event) => setBrandName(event.target.value)}
                      className="mt-4 w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none"
                    />
                  </div>
                  <div className="rounded-[28px] border border-white/10 bg-slate-900/80 p-4">
                    <h3 className="text-lg font-semibold text-white">Tax settings</h3>
                    <div className="mt-4 grid gap-3">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setTaxEnabled(true)}
                          className={`rounded-3xl px-4 py-2 text-sm transition ${taxEnabled ? 'bg-orange-500 text-slate-950' : 'bg-white/5 text-slate-200 hover:bg-white/10'}`}
                        >
                          On
                        </button>
                        <button
                          type="button"
                          onClick={() => setTaxEnabled(false)}
                          className={`rounded-3xl px-4 py-2 text-sm transition ${!taxEnabled ? 'bg-orange-500 text-slate-950' : 'bg-white/5 text-slate-200 hover:bg-white/10'}`}
                        >
                          Off
                        </button>
                      </div>
                      <div className="grid gap-2 text-sm text-slate-300">
                        <span className="font-medium">Mode</span>
                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => setTaxMode('fixed')}
                            className={`rounded-3xl px-3 py-2 transition ${taxMode === 'fixed' ? 'bg-orange-500 text-slate-950' : 'bg-white/5 text-slate-200 hover:bg-white/10'}`}
                          >
                            Fixed
                          </button>
                          <button
                            type="button"
                            onClick={() => setTaxMode('editable')}
                            className={`rounded-3xl px-3 py-2 transition ${taxMode === 'editable' ? 'bg-orange-500 text-slate-950' : 'bg-white/5 text-slate-200 hover:bg-white/10'}`}
                          >
                            Editable
                          </button>
                        </div>
                      </div>
                      <label className="grid gap-2 text-sm text-slate-300">
                        Fixed tax %
                        <input
                          type="number"
                          min="0"
                          value={fixedTaxRate}
                          onChange={(event) => setFixedTaxRate(Number(event.target.value))}
                          disabled={!taxEnabled}
                          className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none disabled:cursor-not-allowed disabled:opacity-60"
                        />
                      </label>
                    </div>
                  </div>
                  <div className="rounded-[28px] border border-white/10 bg-slate-900/80 p-4">
                    <h3 className="text-lg font-semibold text-white">Rider names</h3>
                    <p className="mt-3 text-sm text-slate-400">Add custom rider names to use during delivery billing.</p>
                    <div className="mt-4 grid gap-3">
                      <div className="grid gap-2 text-sm text-slate-300">
                        <span className="font-medium">Billing rider mode</span>
                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => setRiderEditable(true)}
                            className={`rounded-3xl px-4 py-2 text-sm transition ${riderEditable ? 'bg-orange-500 text-slate-950' : 'bg-white/5 text-slate-200 hover:bg-white/10'}`}
                          >
                            Editable
                          </button>
                          <button
                            type="button"
                            onClick={() => setRiderEditable(false)}
                            className={`rounded-3xl px-4 py-2 text-sm transition ${!riderEditable ? 'bg-orange-500 text-slate-950' : 'bg-white/5 text-slate-200 hover:bg-white/10'}`}
                          >
                            Locked
                          </button>
                        </div>
                      </div>
                      <div className="grid gap-2">
                        {riderOptions.map((name) => (
                          <div key={name} className="flex items-center justify-between rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-200">
                            <span>{name}</span>
                            <button
                              type="button"
                              onClick={() => setRiderOptions((current) => current.filter((rider) => rider !== name))}
                              className="rounded-2xl bg-red-500/10 px-3 py-1 text-xs text-red-200 transition hover:bg-red-500/20"
                            >
                              Delete
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                        <input
                          value={newRiderName}
                          onChange={(event) => setNewRiderName(event.target.value)}
                          placeholder="Add rider name"
                          className="flex-1 rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const name = newRiderName.trim();
                            if (!name || riderOptions.includes(name)) return;
                            setRiderOptions((current) => [...current, name]);
                            setNewRiderName('');
                          }}
                          className="rounded-3xl bg-orange-500 px-5 py-3 text-white transition hover:bg-orange-400"
                        >
                          Add Rider
                        </button>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Tables</h3>
                    <div className="mt-4 grid gap-3">
                      {tables.map((tableItem) => (
                        <div key={tableItem.id} className="flex flex-col gap-2 rounded-3xl border border-white/10 bg-slate-900/80 p-4 text-slate-200 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <div className="font-semibold text-white">{tableItem.id}</div>
                            <div className="text-xs text-slate-400">
                              {tableItem.mergedWith ? `Merged with ${tableItem.mergedWith}` : tableItem.status === 'occupied' ? 'Occupied' : 'Free'}
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => toggleTableStatus(tableItem.id)}
                              className="rounded-3xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-200 transition hover:bg-white/10"
                            >
                              {tableItem.status === 'free' ? 'Mark occupied' : 'Mark free'}
                            </button>
                            <button
                              type="button"
                              onClick={() => removeTable(tableItem.id)}
                              className="rounded-3xl bg-red-500/10 px-3 py-2 text-xs text-red-200 transition hover:bg-red-500/20"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                      <input
                        value={newTableName}
                        onChange={(event) => setNewTableName(event.target.value)}
                        placeholder="New table"
                        className="flex-1 rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none"
                      />
                      <button onClick={addTable} className="rounded-3xl bg-orange-500 px-5 py-3 text-white transition hover:bg-orange-400">
                        Add Table
                      </button>
                    </div>
                    <div className="mt-5 grid gap-4">
                      <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-4">
                        <h4 className="text-base font-semibold text-white">Merge tables</h4>
                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                          <label className="grid gap-2 text-sm text-slate-300">
                            Table A
                            <select
                              value={mergeSource}
                              onChange={(event) => setMergeSource(event.target.value)}
                              className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none"
                            >
                              {tables.map((item) => (
                                <option key={item.id} value={item.id}>{item.id}</option>
                              ))}
                            </select>
                          </label>
                          <label className="grid gap-2 text-sm text-slate-300">
                            Table B
                            <select
                              value={mergeTarget}
                              onChange={(event) => setMergeTarget(event.target.value)}
                              className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none"
                            >
                              {tables.map((item) => (
                                <option key={item.id} value={item.id}>{item.id}</option>
                              ))}
                            </select>
                          </label>
                        </div>
                        <button
                          type="button"
                          onClick={mergeTables}
                          className="mt-4 rounded-3xl bg-orange-500 px-5 py-3 text-white transition hover:bg-orange-400"
                        >
                          Merge Tables
                        </button>
                      </div>
                      <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-4">
                        <h4 className="text-base font-semibold text-white">Shift tables</h4>
                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                          <label className="grid gap-2 text-sm text-slate-300">
                            From
                            <select
                              value={shiftFrom}
                              onChange={(event) => setShiftFrom(event.target.value)}
                              className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none"
                            >
                              {tables.map((item) => (
                                <option key={item.id} value={item.id}>{item.id}</option>
                              ))}
                            </select>
                          </label>
                          <label className="grid gap-2 text-sm text-slate-300">
                            To
                            <select
                              value={shiftTo}
                              onChange={(event) => setShiftTo(event.target.value)}
                              className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none"
                            >
                              {tables.map((item) => (
                                <option key={item.id} value={item.id}>{item.id}</option>
                              ))}
                            </select>
                          </label>
                        </div>
                        <button
                          type="button"
                          onClick={shiftTable}
                          className="mt-4 rounded-3xl bg-orange-500 px-5 py-3 text-white transition hover:bg-orange-400"
                        >
                          Shift Table
                        </button>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Categories</h3>
                    <div className="mt-4 grid gap-3">
                      {categories.map((category) => (
                        <div key={category.id} className="rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-200">
                          {category.name}
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                      <input
                        value={newCategoryName}
                        onChange={(event) => setNewCategoryName(event.target.value)}
                        placeholder="New category"
                        className="flex-1 rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none"
                      />
                      <button onClick={addCategory} className="rounded-3xl bg-orange-500 px-5 py-3 text-white transition hover:bg-orange-400">
                        Add
                      </button>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Menu Items</h3>
                    <div className="mt-4 grid gap-3">
                      {items.map((item) => (
                        <div key={item.id} className="rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-200">
                          <div className="flex items-center justify-between gap-4">
                            <span>{item.name}</span>
                            <span>{formatCurrency(item.price)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      <input
                        value={newItemName}
                        onChange={(event) => setNewItemName(event.target.value)}
                        placeholder="Name"
                        className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none"
                      />
                      <select
                        value={newItemCategory}
                        onChange={(event) => setNewItemCategory(event.target.value)}
                        className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none"
                      >
                        {categories.map((category) => (
                          <option key={category.id} value={category.id}>{category.name}</option>
                        ))}
                      </select>
                      <input
                        value={newItemPrice}
                        onChange={(event) => setNewItemPrice(event.target.value)}
                        placeholder="Price"
                        type="number"
                        className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none"
                      />
                    </div>
                    <button onClick={addItem} className="mt-4 rounded-3xl bg-orange-500 px-5 py-3 text-white transition hover:bg-orange-400">
                      Add Item
                    </button>
                  </div>
                </div>
              </section>
              <aside className="rounded-[32px] border border-white/10 bg-slate-950/90 p-6 shadow-glow backdrop-blur-xl">
                <h2 className="text-2xl font-semibold text-white">Reports & Users</h2>
                <div className="mt-6 space-y-4">
                  {summaryRow('Categories', categories.length)}
                  {summaryRow('Menu items', items.length)}
                  {summaryRow('Users', users.length)}
                </div>
                <div className="mt-6 space-y-3">
                  {users.map((user) => (
                    <div key={user.id} className="rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-200">
                      <div className="flex items-center justify-between gap-4">
                        <span>{user.name}</span>
                        <span className="text-sm text-slate-400">{user.role}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 grid gap-3">
                  <input
                    value={newUserName}
                    onChange={(event) => setNewUserName(event.target.value)}
                    placeholder="New user name"
                    className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none"
                  />
                  <input
                    value={newUserRole}
                    onChange={(event) => setNewUserRole(event.target.value)}
                    placeholder="Role"
                    className="rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none"
                  />
                  <button onClick={addUser} className="rounded-3xl bg-orange-500 px-5 py-3 text-white transition hover:bg-orange-400">
                    Add User
                  </button>
                </div>
              </aside>
            </main>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
