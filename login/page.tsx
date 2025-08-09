"use client"
import { signIn } from 'next-auth/react'
import { useState } from 'react'
import Link from 'next/link'

export default function Login() {
  const [email, setEmail] = useState('psycho@demo.dev')
  const [password, setPassword] = useState('demo')
  return (
    <main className="mx-auto max-w-sm px-6 py-12">
      <h1 className="text-xl font-semibold mb-4">Вход</h1>
      <form
        className="space-y-3"
        onSubmit={async (e) => {
          e.preventDefault()
          await signIn('credentials', { email, password, callbackUrl: '/dashboard' })
        }}
      >
        <input className="w-full rounded border p-2 text-sm" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input className="w-full rounded border p-2 text-sm" placeholder="Пароль" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <button className="w-full rounded bg-black px-3 py-2 text-white text-sm" type="submit">Войти</button>
      </form>
      <p className="mt-3 text-sm text-gray-600">Нет аккаунта? <Link className="underline" href="/register">Регистрация</Link></p>
    </main>
  )
}


