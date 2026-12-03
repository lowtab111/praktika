import fs from 'node:fs';

const FILE_PATH = './orders.json';

export function getOrders() {
  if (!fs.existsSync(FILE_PATH)) {
    return [];
  }
  const raw = fs.readFileSync(FILE_PATH, 'utf-8');
  return JSON.parse(raw);
}

export function saveOrder(order) {
  const orders = getOrders();
  orders.push(order);
  fs.writeFileSync(FILE_PATH, JSON.stringify(orders, null, 2), 'utf-8');
  return true;
}
