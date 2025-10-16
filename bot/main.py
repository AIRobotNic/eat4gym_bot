from aiogram import Bot, Dispatcher, types
from aiogram.utils import executor
import config

bot = Bot(token=config.TELEGRAM_TOKEN)
dp = Dispatcher(bot)

WEBAPP_URL = "https://yourdomain.onrender.com"  # замените на свой URL

@dp.message_handler(commands=['start'])
async def start(message: types.Message):
    keyboard = types.InlineKeyboardMarkup()
    webapp_btn = types.InlineKeyboardButton(
        text="Открыть трекер 🏋️",
        web_app=types.WebAppInfo(url=WEBAPP_URL)
    )
    keyboard.add(webapp_btn)
    await message.answer("Привет! Нажми, чтобы открыть свой фитнес-трекер:", reply_markup=keyboard)

if __name__ == "__main__":
    executor.start_polling(dp, skip_updates=True)
