const screens = {
  login: document.getElementById('screen-login'),
  dashboard: document.getElementById('screen-dashboard'),
  pos: document.getElementById('screen-pos'),
  admin: document.getElementById('screen-admin'),
};

const loginButton = document.getElementById('login-button');
const logoutButton = document.getElementById('logout-button');
const gotoPos = document.getElementById('goto-pos');
const gotoAdmin = document.getElementById('goto-admin');
const backDashboard = document.getElementById('back-dashboard');
const backDashboardAdmin = document.getElementById('back-dashboard-admin');
const categoryList = document.getElementById('category-list');
const itemList = document.getElementById('item-list');
const cartBody = document.getElementById('cart-body');
const discountInput = document.getElementById('discount-input');
const cashInput = document.getElementById('cash-input');
const subtotalValue = document.getElementById('subtotal-value');
const discountValue = document.getElementById('discount-value');
const totalValue = document.getElementById('total-value');
const changeValue = document.getElementById('change-value');
const orderTypeButtons = document.querySelectorAll('.type-button');
const tableLabel = document.getElementById('table-label');
const tableSelect = document.getElementById('table-select');
const sendKOTButton = document.getElementById('send-kot-button');
const printButton = document.getElementById('print-button');
const adminCategoryList = document.getElementById('admin-category-list');
const adminItemTable = document.getElementById('admin-item-table');
const newCategoryName = document.getElementById('new-category-name');
const newItemName = document.getElementById('new-item-name');
const newItemCategory = document.getElementById('new-item-category');
const newItemPrice = document.getElementById('new-item-price');
const addCategoryButton = document.getElementById('add-category-button');
const addItemButton = document.getElementById('add-item-button');
const reportSummary = document.getElementById('report-summary');
const userList = document.getElementById('user-list');
const newUserName = document.getElementById('new-user-name');
const newUserRole = document.getElementById('new-user-role');
const addUserButton = document.getElementById('add-user-button');

const categories = [
  { id: 'food', name: 'Food' },
  { id: 'drinks', name: 'Drinks' },
  { id: 'snacks', name: 'Snacks' },
];

const items = [
  { id: 'burger', name: 'Burger', category: 'food', price: 8.5 },
  { id: 'pizza', name: 'Pizza', category: 'food', price: 10.0 },
  { id: 'salad', name: 'Salad', category: 'food', price: 6.5 },
  { id: 'coffee', name: 'Coffee', category: 'drinks', price: 3.0 },
  { id: 'soda', name: 'Soda', category: 'drinks', price: 2.5 },
  { id: 'juice', name: 'Juice', category: 'drinks', price: 4.0 },
  { id: 'chips', name: 'Chips', category: 'snacks', price: 2.25 },
  { id: 'cookie', name: 'Cookie', category: 'snacks', price: 1.75 },
  { id: 'nuts', name: 'Nuts', category: 'snacks', price: 3.5 },
];

const cart = new Map();
const tables = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8'];
const users = [
  { id: 'admin', name: 'Admin', role: 'Manager' },
  { id: 'cashier', name: 'Cashier', role: 'Staff' },
];
let activeCategory = categories[0].id;
let activeOrderType = 'dinein';

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.remove('active'));
  screens[name].classList.add('active');
}

function createCategoryButtons() {
  categoryList.innerHTML = '';
  categories.forEach((category) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'category-button';
    button.textContent = category.name;
    if (category.id === activeCategory) {
      button.classList.add('active');
    }
    button.addEventListener('click', () => {
      activeCategory = category.id;
      createCategoryButtons();
      createItemButtons();
    });
    categoryList.appendChild(button);
  });
}

function createItemButtons() {
  itemList.innerHTML = '';
  const filtered = items.filter((item) => item.category === activeCategory);
  filtered.forEach((item) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'item-button';
    button.innerHTML = `<span>${item.name}</span><span>$${item.price.toFixed(2)}</span>`;
    button.addEventListener('click', () => addToCart(item));
    itemList.appendChild(button);
  });
}

function createTableOptions() {
  tableSelect.innerHTML = tables
    .map((table) => `<option value="${table}">${table}</option>`)
    .join('');
}

function updateOrderType(type) {
  activeOrderType = type;
  orderTypeButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.type === type);
  });
  tableLabel.style.display = type === 'dinein' ? 'block' : 'none';
  renderCart();
}

function createAdminCategoryList() {
  adminCategoryList.innerHTML = categories
    .map((category) => `<div class="admin-item"><strong>${category.name}</strong></div>`)
    .join('');
}

function createMenuCategoryOptions() {
  newItemCategory.innerHTML = categories
    .map((category) => `<option value="${category.id}">${category.name}</option>`)
    .join('');
}

function createAdminItemTable() {
  adminItemTable.innerHTML = items
    .map((item) => `
      <tr>
        <td>${item.name}</td>
        <td>${categories.find((category) => category.id === item.category)?.name || 'Unknown'}</td>
        <td><input type="number" min="0" step="0.01" value="${item.price.toFixed(2)}" data-id="${item.id}" class="price-input" /></td>
      </tr>
    `)
    .join('');
  adminItemTable.querySelectorAll('.price-input').forEach((input) => {
    input.addEventListener('change', (event) => {
      const id = event.target.dataset.id;
      const price = Math.max(0, Number(event.target.value));
      const item = items.find((item) => item.id === id);
      if (item) {
        item.price = price;
        createItemButtons();
        renderCart();
      }
    });
  });
}

function createUserList() {
  userList.innerHTML = users
    .map((user) => `<div class="admin-item"><strong>${user.name}</strong><span>${user.role}</span></div>`)
    .join('');
}

function createReportSummary() {
  const subtotal = Array.from(cart.values()).reduce((sum, item) => sum + item.price * item.quantity, 0);
  reportSummary.innerHTML = `
    <div class="report-item"><span>Categories:</span><strong>${categories.length}</strong></div>
    <div class="report-item"><span>Menu items:</span><strong>${items.length}</strong></div>
    <div class="report-item"><span>Users:</span><strong>${users.length}</strong></div>
    <div class="report-item"><span>Current order sales:</span><strong>$${subtotal.toFixed(2)}</strong></div>
  `;
}

function addCategory(name) {
  const id = name.trim().toLowerCase().replace(/\s+/g, '-');
  if (!name.trim() || categories.some((category) => category.id === id)) return;
  categories.push({ id, name: name.trim() });
  createCategoryButtons();
  createAdminCategoryList();
  createMenuCategoryOptions();
}

function addItem(name, category, price) {
  const id = name.trim().toLowerCase().replace(/\s+/g, '-');
  if (!name.trim() || !category || isNaN(price) || items.some((item) => item.id === id)) return;
  items.push({ id, name: name.trim(), category, price });
  createItemButtons();
  createAdminItemTable();
}

function addUser(name, role) {
  if (!name.trim() || !role.trim()) return;
  users.push({ id: `${name.trim().toLowerCase().replace(/\s+/g, '-')}-${users.length + 1}`, name: name.trim(), role: role.trim() });
  createUserList();
}

function getOrderTypeLabel() {
  if (activeOrderType === 'dinein') return 'Dine-in';
  if (activeOrderType === 'takeaway') return 'Takeaway';
  return 'Delivery';
}

function addToCart(item) {
  const current = cart.get(item.id) || { ...item, quantity: 0 };
  current.quantity += 1;
  cart.set(item.id, current);
  renderCart();
}

function updateCartItem(itemId, quantity) {
  if (quantity <= 0) {
    cart.delete(itemId);
  } else {
    const entry = cart.get(itemId);
    if (entry) {
      entry.quantity = quantity;
      cart.set(itemId, entry);
    }
  }
  renderCart();
}

function renderCart() {
  cartBody.innerHTML = '';
  let subtotal = 0;

  cart.forEach((entry) => {
    const lineTotal = entry.quantity * entry.price;
    subtotal += lineTotal;

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${entry.name}</td>
      <td><input type="number" min="0" value="${entry.quantity}" data-id="${entry.id}" class="qty-input" /></td>
      <td>$${entry.price.toFixed(2)}</td>
      <td>$${lineTotal.toFixed(2)}</td>
    `;
    cartBody.appendChild(row);
  });

  cartBody.querySelectorAll('.qty-input').forEach((input) => {
    input.addEventListener('change', (event) => {
      const id = event.target.dataset.id;
      const value = Number(event.target.value);
      updateCartItem(id, value);
    });
  });

  const discount = Math.max(0, Number(discountInput.value));
  const appliedDiscount = Math.min(discount, subtotal);
  const total = Math.max(0, subtotal - appliedDiscount);
  const cash = Math.max(0, Number(cashInput.value));
  const change = Math.max(0, cash - total);

  subtotalValue.textContent = `$${subtotal.toFixed(2)}`;
  discountValue.textContent = `$${appliedDiscount.toFixed(2)}`;
  totalValue.textContent = `$${total.toFixed(2)}`;
  changeValue.textContent = `$${change.toFixed(2)}`;
}

function printReceipt() {
  const lines = [];
  lines.push('*** Receipt ***');
  lines.push(`Date: ${new Date().toLocaleString()}`);
  lines.push(`Order Type: ${getOrderTypeLabel()}`);
  if (activeOrderType === 'dinein') {
    lines.push(`Table: ${tableSelect.value}`);
  }
  lines.push('');
  cart.forEach((entry) => {
    lines.push(`${entry.name} x${entry.quantity}  $${(entry.price * entry.quantity).toFixed(2)}`);
  });
  lines.push('');
  const subtotal = parseFloat(subtotalValue.textContent.replace('$', '')) || 0;
  const discount = parseFloat(discountValue.textContent.replace('$', '')) || 0;
  const total = parseFloat(totalValue.textContent.replace('$', '')) || 0;
  const cash = Math.max(0, Number(cashInput.value));
  const change = Math.max(0, cash - total);

  lines.push(`Subtotal: $${subtotal.toFixed(2)}`);
  lines.push(`Discount: $${discount.toFixed(2)}`);
  lines.push(`Total: $${total.toFixed(2)}`);
  lines.push(`Cash: $${cash.toFixed(2)}`);
  lines.push(`Change: $${change.toFixed(2)}`);
  lines.push('');
  lines.push('Thank you!');

  const receiptWindow = window.open('', '_blank', 'width=400,height=600');
  if (receiptWindow) {
    receiptWindow.document.write(`<pre>${lines.join('\n')}</pre>`);
    receiptWindow.document.close();
  } else {
    alert(lines.join('\n'));
  }
}

function sendKitchenOrder() {
  const lines = [];
  lines.push('*** KOT - Kitchen Order Ticket ***');
  lines.push(`Date: ${new Date().toLocaleString()}`);
  lines.push(`Order Type: ${getOrderTypeLabel()}`);
  if (activeOrderType === 'dinein') {
    lines.push(`Table: ${tableSelect.value}`);
  }
  lines.push('');
  cart.forEach((entry) => {
    lines.push(`${entry.name} x${entry.quantity}`);
  });
  lines.push('');
  lines.push('Kitchen Printer: Print this ticket for the kitchen.');

  const kitchenWindow = window.open('', '_blank', 'width=400,height=600');
  if (kitchenWindow) {
    kitchenWindow.document.write(`<pre>${lines.join('\n')}</pre>`);
    kitchenWindow.document.close();
  } else {
    alert(lines.join('\n'));
  }
}

loginButton.addEventListener('click', () => {
  showScreen('dashboard');
});

gotoPos.addEventListener('click', () => {
  showScreen('pos');
});

gotoAdmin.addEventListener('click', () => {
  showScreen('admin');
  createReportSummary();
});

logoutButton.addEventListener('click', () => {
  showScreen('login');
});

backDashboard.addEventListener('click', () => {
  showScreen('dashboard');
});

backDashboardAdmin.addEventListener('click', () => {
  showScreen('dashboard');
});

[discountInput, cashInput].forEach((input) => {
  input.addEventListener('input', renderCart);
});

orderTypeButtons.forEach((button) => {
  button.addEventListener('click', () => updateOrderType(button.dataset.type));
});

sendKOTButton.addEventListener('click', sendKitchenOrder);
addCategoryButton.addEventListener('click', () => {
  addCategory(newCategoryName.value);
  newCategoryName.value = '';
});

addItemButton.addEventListener('click', () => {
  addItem(newItemName.value, newItemCategory.value, Number(newItemPrice.value));
  newItemName.value = '';
  newItemPrice.value = '';
});

addUserButton.addEventListener('click', () => {
  addUser(newUserName.value, newUserRole.value);
  newUserName.value = '';
  newUserRole.value = '';
});

createTableOptions();
updateOrderType(activeOrderType);
createCategoryButtons();
createMenuCategoryOptions();
createAdminCategoryList();
createAdminItemTable();
createUserList();
createItemButtons();
renderCart();
