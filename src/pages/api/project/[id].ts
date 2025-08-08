import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '@/lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  if (!id || typeof id !== 'string') return res.status(400).json({ error: 'id required' });
  if (req.method === 'GET') {
    const project = await prisma.project.findUnique({ where: { id }, include: { scenes: true } });
    if (!project) return res.status(404).json({ error: 'not found' });
    return res.status(200).json(project);
  }
  return res.status(405).end();
}
