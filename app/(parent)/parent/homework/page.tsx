"use client"
import { useState } from 'react'

export default function ParentHomework() {
  const [items, setItems] = useState([
    { id: '1', title: 'Рисовать эмоции', done: false },
    { id: '2', title: 'Карточки памяти', done: true },
  ])
  return (
    <main className="max-w-md mx-auto px-4 py-6 space-y-3">
      <h1 className="text-lg font-semibold">Домашние задания</h1>
      {items.map((i) => (
        <label key={i.id} className="flex items-center gap-3 rounded-md border bg-white p-3">
          <input
            type="checkbox"
            checked={i.done}
            onChange={() => setItems((prev) => prev.map((x) => (x.id === i.id ? { ...x, done: !x.done } : x)))}
            aria-label={i.title}
          />
          <span className="text-sm">{i.title}</span>
        </label>
      ))}
    </main>
  )
}


