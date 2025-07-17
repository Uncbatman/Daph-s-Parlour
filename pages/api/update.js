import fs from 'fs'
import path from 'path'

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const data = JSON.parse(req.body)

    const filePath = path.join(process.cwd(), 'data.json')
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2))

    res.status(200).json({ success: true })
  } else {
    res.status(405).json({ error: 'Method not allowed' })
  }
}
