import { createOrder } from './orderService.js';
import { getOrders } from './storage.js';

try {
  const order1 = createOrder('Клавиатура механическая', 3500, 2);
  console.log('Создан заказ:', order1);

  const order2 = createOrder('Коврик для мыши', 800, 1);
  console.log('Создан заказ:', order2);

  console.log('Все заказы в базе:', getOrders());
} catch (error) {
  console.error('Ошибка:', error.message);
}
