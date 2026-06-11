const express = require('express')
const router = express.Router()
const { shortenUrl, getStats, redirectUrl } = require('../controllers/urlController')

router.post('/shorten', shortenUrl)
router.get('/stats/:shortCode', getStats)
router.get('/r/:shortCode', redirectUrl)

module.exports = router