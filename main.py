"""
main.py — FastAPI бекенд для Лабораторної роботи №2
Роздає фронтенд (статичні файли). Вся логіка — на фронтенді.
"""

from pathlib import Path
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

# ── Шляхи ──────────────────────────────────────────────────────────────
BASE_DIR = Path(__file__).parent   # папка lab2/

# ── Застосунок ──────────────────────────────────────────────────────────
app = FastAPI(
    title="ЛР №2 — DOM & BOM | DiceHaven",
    description="Бекенд для лабораторної роботи: робота з DOM та BOM",
    version="1.0.0",
)

# ── Health-check ────────────────────────────────────────────────────────
@app.get("/api/health")
def health_check():
    """Перевірити що сервер живий."""
    return {"status": "ok", "app": "ЛР №2 — DiceHaven"}


# ── Статичні файли (фронтенд) ───────────────────────────────────────────
# html=True — index.html відкриється на "/" автоматично
# Монтуємо ПІСЛЯ API-роутів, щоб вони мали пріоритет
app.mount("/", StaticFiles(directory=BASE_DIR, html=True), name="static")
