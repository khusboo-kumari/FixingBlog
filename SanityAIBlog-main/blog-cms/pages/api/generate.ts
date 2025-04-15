import { NextApiRequest, NextApiResponse } from 'next'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  try {
    const { prompt } = req.body

    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: prompt,
      temperature: 0.7,
      max_tokens: 1000,
      response_format: { type: "json_object" }
    })

    res.status(200).json(completion)
  } catch (error) {
    console.error('Error:', error)
    res.status(500).json({ error: 'Error generating content' })
  }
} 