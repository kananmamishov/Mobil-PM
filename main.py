import json
import os
from pathlib import Path

import uvicorn
from dotenv import dotenv_values
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

BASE = Path(__file__).resolve().parent

app = FastAPI()


@app.middleware("http")
async def html_kesi(request, call_next):
    # Yeni build-dən sonra brauzer köhnə səhifəni keşdən göstərməsin.
    response = await call_next(request)
    if response.headers.get("content-type", "").startswith("text/html"):
        response.headers["Cache-Control"] = "no-cache"
    return response


@app.get("/api/sirket")
def sirket():
    # Hər sorğuda oxunur: sirket.json dəyişəndə səhifəni yeniləmək kifayətdir.
    data = json.loads((BASE / "sirket.json").read_text(encoding="utf-8"))
    # "Cavab verməsin" və "Cədvələ" daxili qaydalardır, brauzerə göndərilmir.
    data.pop("daxili", None)
    return data


@app.get("/api/ayarlar")
def ayarlar():
    # Render-də environment variable, öz kompüterimizdə .env faylı.
    url = os.getenv("CHAT_URL") or dotenv_values(BASE / ".env").get("CHAT_URL")
    return {"chat_url": url}


# API-dən sonra gəlməlidir, çünki qalan bütün ünvanları tutur.
app.mount("/", StaticFiles(directory=BASE / "frontend" / "dist", html=True))


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=int(os.getenv("PORT", "3000")))
