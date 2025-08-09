"use client"
import { useState } from 'react'
import { PrismaClient, Role } from '@prisma/client'

export default function Register() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [role, setRole] = useState<Role>(Role.PSYCHOLOGIST)
  const [done, setDone] = useState(false)

  return (
    <main className="mx-auto max-w-sm px-6 py-12">
      <h1 className="text-xl font-semibold mb-4">Регистрация</h1>
      {!done ? (
        <form
          className="space-y-3"
          onSubmit={async (e) => {
            e.preventDefault()
            await fetch('/api/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, name, role }) })
            setDone(true)
          }}
        >
          <input className="w-full rounded border p-2 text-sm" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
          <input className="w-full rounded border p-2 text-sm" placeholder="Имя" value={name} onChange={(e)=>setName(e.target.value)} />
          <select className="w-full rounded border p-2 text-sm" value={role} onChange={(e)=>setRole(e.target.value as Role)}>
            <option value={Role.PSYCHOLOGIST}>Психолог</option>
            <option value={Role.PARENT}>Родитель</option>
          </select>
          <button className="w-full rounded bg-black px-3 py-2 text-white text-sm" type="submit">Создать</button>
        </form>
      ) : (
        <p className="text-sm">Аккаунт создан. Используйте пароль "demo" для входа.</p>
      )}
    </main>
  )
}


