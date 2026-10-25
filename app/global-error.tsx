"use client";
import "./globals.css";
export default function GlobalError({reset}:{reset:()=>void}){return <html lang="ru"><body><main className="error-page"><h1>Не удалось открыть страницу</h1><button className="button" onClick={reset}>Попробовать снова</button><a href="/ru">На главную</a></main></body></html>;}
