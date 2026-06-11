// Simple in-memory store — we will replace this with Postgres
// when we get to the Docker Compose step
const urls = {}

module.exports = {
  save(shortCode, longUrl) {
    urls[shortCode] = { longUrl, clicks: 0, createdAt: new Date() }
  },

  findByCode(shortCode) {
    return urls[shortCode] || null
  },

  incrementClicks(shortCode) {
    if (urls[shortCode]) {
      urls[shortCode].clicks++
    }
  },

  getAll() {
    return urls
  }
}