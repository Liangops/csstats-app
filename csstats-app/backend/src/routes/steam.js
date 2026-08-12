import { Router } from 'express'
import { getPlayerData } from '../controllers/steamController.js'

const router = Router()

router.get('/player/:input', getPlayerData)

export default router