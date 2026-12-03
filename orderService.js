import { saveOrder, getOrders } from './storage.js';

export function createOrder(item, price, quantity) {
  if (!item || price <= 0 || quantity <= 0) {
    throw new Error('Некорректные данные заказа');
  }

  const rawTotal = price * quantity;
  const discountApplied = rawTotal >= 5000;
  const total = discountApplied ? rawTotal * 0.9 : rawTotal;

  const newOrder = {
    id: getOrders().length + 1,
    item,
    quantity,
    total,
    discountApplied,
  };

  saveOrder(newOrder);
  return newOrder;
}
