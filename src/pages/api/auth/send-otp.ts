import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const { email, phone } = req.body as { email?: string; phone?: string }
  if (!email && !phone) {
    return res.status(400).json({ message: 'Email or phone required' })
  }

  // Mock: always send a 6-digit code '123456'
  // In production, integrate with SMS/Email provider and store nonce tied to identifier
  return res.status(200).json({ channel: email ? 'email' : 'phone', mockCode: '123456' })
}



