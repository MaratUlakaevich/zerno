import Link from "next/link";

export default function GlobalNotFound() {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-zerno-bg text-zerno-text flex items-center justify-center">
        <div className="text-center p-10">
          <p className="text-zerno-gold text-sm tracking-[0.3em] uppercase">404</p>
          <h1 className="mt-4 text-4xl font-display">Страница не найдена</h1>
          <Link
            href="/"
            className="mt-8 inline-block border border-zerno-gold text-zerno-gold px-6 py-3 rounded-full hover:bg-zerno-gold/10 transition"
          >
            На главную
          </Link>
        </div>
      </body>
    </html>
  );
}
