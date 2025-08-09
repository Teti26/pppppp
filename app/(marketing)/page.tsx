import Link from 'next/link'

export default function Landing() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <section className="text-center space-y-6">
        <h1 className="text-4xl font-bold">PsyApp — видеосессии и игры для детских психологов</h1>
        <p className="text-gray-600">Видео 1:1 (LiveKit), общая доска (tldraw), мини‑игры, расписание, отчёты и домашки.</p>
        <div className="flex justify-center gap-3">
          <Link className="px-4 py-2 rounded-md bg-black text-white" href="/register">Попробовать</Link>
          <Link className="px-4 py-2 rounded-md border" href="/login">Войти</Link>
        </div>
      </section>
      <section className="mt-16 grid gap-6 md:grid-cols-3">
        {["3 шага","Безопасность","Поддержка"].map((t,i)=> (
          <div key={i} className="rounded-lg border bg-white p-6 shadow-sm">
            <h3 className="font-semibold mb-2">{t}</h3>
            <p className="text-sm text-gray-600">Современный стек, простые сценарии, приватность данных.</p>
          </div>
        ))}
      </section>
    </main>
  )
}


