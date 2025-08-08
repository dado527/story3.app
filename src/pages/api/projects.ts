import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '@/lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { title, duration } = req.body || {};
    if (!title || !duration) return res.status(400).json({ error: 'title and duration required' });
    const project = await prisma.project.create({ data: { title, duration: Number(duration) } });
    return res.status(200).json(project);
  }
  if (req.method === 'GET') {
    const projects = await prisma.project.findMany({ orderBy: { updatedAt: 'desc' } });
    return res.status(200).json(projects);
  }
  return res.status(405).end();
}
