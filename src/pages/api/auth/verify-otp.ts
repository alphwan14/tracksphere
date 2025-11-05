import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const { email, phone, code } = req.body as { email?: string; phone?: string; code?: string }
  if ((!email && !phone) || !code) {
    return res.status(400).json({ message: 'Identifier and code are required' })
  }

  // Mock verification: accept only '123456'
  if (code !== '123456') {
    return res.status(401).json({ message: 'Invalid code' })
  }

  const user = {
    id: 'demo-user-1',
    email,
    phone,
    name: 'Tracksphere User',
    avatarUrl: undefined,
  }

  return res.status(200).json({ user, accessToken: 'demo-token' })
}



