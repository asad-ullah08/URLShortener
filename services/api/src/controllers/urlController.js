const { nanoid } = require('nanoid')
const db = require('../db')

// POST /api/shorten
const shortenUrl = (req, res) => {
  const { longUrl } = req.body

  if (!longUrl) {
    return res.status(400).json({ error: 'longUrl is required' })
  }

  // Basic URL validation
  try {
    new URL(longUrl)
  } catch {
    return res.status(400).json({ error: 'Invalid URL format' })
  }

  const shortCode = nanoid(6)
  db.save(shortCode, longUrl)

  return res.status(201).json({ shortCode, longUrl })
}

// GET /api/stats/:shortCode
const getStats = (req, res) => {
  const { shortCode } = req.params
  const record = db.findByCode(shortCode)

  if (!record) {
    return res.status(404).json({ error: 'Short code not found' })
  }

  return res.json({
    shortCode,
    longUrl: record.longUrl,
    clicks: record.clicks,
    createdAt: record.createdAt
  })
}

// GET /:shortCode  — the redirect
const redirectUrl = (req, res) => {
  const { shortCode } = req.params
  const record = db.findByCode(shortCode)

  if (!record) {
    return res.status(404).json({ error: 'Short code not found' })
  }

  db.incrementClicks(shortCode)
  return res.redirect(record.longUrl)
}

module.exports = { shortenUrl, getStats, redirectUrl }