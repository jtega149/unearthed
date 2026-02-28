import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import giftData from '../data/gifts.js'

const __filename = fileURLToPath(import.meta.url)
console.log('__filename: ', __filename)
const __dirname = path.dirname(__filename)
console.log('__dirname: ', __dirname)

const router = express.Router()

router.get('/', (req, res) => {
  res.status(200).json(giftData)
})

router.get('/:giftId', (req, res) => {
  res.status(200).sendFile(path.resolve(__dirname, '../public/gift.html'))
})

export default router