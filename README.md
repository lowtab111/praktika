# Сервис учёта и расчёта стоимости заказов

[![Maintainability](https://shields.io)](https://codeclimate.com)
[![Tests](https://shields.io)](#тестирование)
[![ESLint](https://shields.io)](#инспектирование-кода)

Учебный проект в рамках производственной практики по ПМ.02 «Осуществление интеграции программных модулей». Приложение предназначено для оформления заказов, валидации входных данных, автоматического расчёта скидки 10% при сумме от 5 000 ₽ и сохранения истории операций.

## Ссылка на деплой
- **Рабочее веб-приложение:** [https://vercel.app](https://praktika-sand.vercel.app/)

## Стек технологий
- **Frontend:** HTML5, CSS3, JavaScript (ES Modules)
- **Backend / Бизнес-логика:** Node.js (`orderService.js`, `storage.js`, `app.js`)
- **Хранение данных:** JSON (`orders.json`) / Web Storage (`localStorage`)
- **Тестирование и качество кода:** `node:test`, `node:assert`, ESLint

## Инструкция по запуску локально
1. Клонировать репозиторий:
   ```bash
   git clone https:https://github.com/lowtab111/praktika
   ```
2. Запустить консольную версию приложения:
   ```bash
   node app.js
   ```
3. Запустить интеграционные тесты:
   ```bash
   npm test
   ```
4. Запустить проверку стандартов кодирования:
   ```bash
   npx eslint .
   ```
