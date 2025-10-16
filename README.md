# Telegram MiniApp — Gym Tracker 🏋️‍♂️

Мини-веб-приложение и Telegram-бот для трекинга тренировок.

## 🚀 Как запустить

1. Установите зависимости:
   ```bash
   pip install -r requirements.txt
   ```

2. Добавьте токен Telegram в переменные окружения:
   ```bash
   export TELEGRAM_TOKEN=123456789:ABCDEF...
   ```

3. Запустите бота:
   ```bash
   python bot/main.py
   ```

4. Хостинг веб-приложения:
   - Залейте содержимое `webapp/` на Render, Railway или Cloudflare Pages.
   - Укажите URL в `WEBAPP_URL` внутри `main.py`.
