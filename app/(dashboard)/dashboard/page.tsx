import { Card, CardContent, CardHeader } from '../../../components/ui/card'
import Link from 'next/link'
import { createQuickSession } from './actions'

export default async function Dashboard() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-8 grid gap-6 md:grid-cols-[1fr_2fr_1fr]">
      <Card>
        <CardHeader>
          <h2 className="font-semibold">Сегодня</h2>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li>11:00 — Демо сессия</li>
            <li>14:00 — Консультация</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-semibold">Домашки</h2>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded border p-3">Рисовать эмоции — до пятницы</div>
            <div className="rounded border p-3">Карточки памяти — до субботы</div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-semibold">Быстрые действия</h2>
        </CardHeader>
        <CardContent className="space-y-2">
          <form action={createQuickSession}><button className="w-full rounded-md bg-black px-3 py-2 text-white text-sm" type="submit">Создать сессию</button></form>
          <Link href="/exercises" className="block rounded-md border px-3 py-2 text-sm">Каталог упражнений</Link>
          <Link href="/children/new" className="block rounded-md border px-3 py-2 text-sm">Добавить ребёнка</Link>
        </CardContent>
      </Card>
    </main>
  )
}


