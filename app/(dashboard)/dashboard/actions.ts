'use server'
import { prisma } from '../../../lib/prisma'
import { redirect } from 'next/navigation'

export async function createQuickSession() {
  const psycho = await prisma.user.findFirst({ where: { role: 'PSYCHOLOGIST' } })
  const child = await prisma.childProfile.findFirst()
  if (!psycho || !child) return
  const slug = `room-${Math.random().toString(36).slice(2, 8)}`
  await prisma.session.create({ data: { childId: child.id, psychologistId: psycho.id, startsAt: new Date(), status: 'PLANNED', livekitRoom: slug } })
  redirect(`/sessions/${slug}`)
}


