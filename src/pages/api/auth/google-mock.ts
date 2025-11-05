import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const user = {
    id: 'google-user-1',
    email: 'user@gmail.com',
    name: 'Google User',
    avatarUrl: 'https://via.placeholder.com/80',
  }

  return res.status(200).json({ user, accessToken: 'google-mock-token' })
}


