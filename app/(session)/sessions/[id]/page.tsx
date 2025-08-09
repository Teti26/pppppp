"use client"
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import LiveSession from '../../../../components/LiveSession'
import Board from '../../../../components/Board'
import EmotionsCards from '../../../../components/games/EmotionsCards'
import MemoryPairs from '../../../../components/games/MemoryPairs'
import Puzzle from '../../../../components/games/Puzzle'

export default function SessionRoom({ params }: { params: { id: string } }) {
  const roomId = params.id
  const [tab, setTab] = useState<'board'|'emotions'|'memory'|'puzzle'>('board')
  const router = useRouter()

  return (
    <main className="grid grid-rows-[auto_1fr_auto] h-[calc(100vh-2rem)] gap-2 p-2">
      <header className="flex items-center justify-between rounded-md border bg-white p-2">
        <button onClick={()=>history.back()} className="text-sm underline">Назад</button>
        <div className="text-sm">Таймер • Баллы • Запись (заглушка)</div>
        <button className="text-sm underline">Помощь</button>
      </header>

      <section className="grid md:grid-cols-[1fr_1fr] gap-2">
        <div className="rounded-md border bg-white p-2 min-h-48">
          <LiveSession roomId={roomId} childName="Child" psychologistName="Psychologist" />
        </div>
        <div className="rounded-md border bg-white p-2 min-h-48">
          {tab === 'board' && <Board />}
          {tab === 'emotions' && <EmotionsCards sessionId={roomId} />}
          {tab === 'memory' && <MemoryPairs sessionId={roomId} />}
          {tab === 'puzzle' && <Puzzle sessionId={roomId} />}
        </div>
      </section>

      <footer className="rounded-md border bg-white p-2 flex gap-2 items-center">
        {(['emotions','memory','puzzle','board'] as const).map(k => (
          <button key={k} onClick={()=>setTab(k)} className={`px-3 py-1 rounded border text-sm ${tab===k? 'bg-black text-white':''}`}>{k}</button>
        ))}
        <div className="ml-auto flex gap-2">
          <button className="px-3 py-1 rounded border text-sm">Пауза</button>
          <button className="px-3 py-1 rounded border text-sm">Наклейка</button>
          <button className="px-3 py-1 rounded bg-red-600 text-white text-sm" onClick={()=>router.push('/dashboard')}>Завершить</button>
        </div>
      </footer>
    </main>
  )
}


