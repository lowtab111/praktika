import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createOrder } from './orderService.js';

describe('Интеграционное тестирование модуля заказов', () => {
  beforeEach(() => {
    if (fs.existsSync('./orders.json')) {
      fs.unlinkSync('./orders.json');
    }
  });

  it('ТК-01: Создание заказа без скидки (сумма < 5000)', () => {
    const result = createOrder('Мышь', 1500, 2);
    assert.equal(result.total, 3000);
    assert.equal(result.discountApplied, false);
  });

  it('ТК-02: Применение скидки 10% при сумме >= 5000', () => {
    const result = createOrder('Монитор', 10000, 1);
    assert.equal(result.total, 9000);
    assert.equal(result.discountApplied, true);
  });

  it('ТК-03: Ошибка при передаче отрицательной цены', () => {
    assert.throws(() => createOrder('Монитор', -500, 1), {
      message: 'Некорректные данные заказа',
    });
  });
});
