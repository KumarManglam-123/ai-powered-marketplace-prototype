const OpenAI = require('openai')
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

async function generateDescription(short, name) {
  const prompt = `Write a warm, 2-3 sentence product description for a handmade product named "${name}". The artisan provided this short note: "${short}". Keep it authentic and suitable for an ecommerce listing.`
  const resp = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 150
  })
  return resp.choices[0].message.content.trim()
}

async function generateStory(artisanNotes) {
  const prompt = `You are a creative assistant. Given these notes: "${artisanNotes}", write a 3-4 sentence artisan story that highlights tradition and craft.`
  const resp = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 250
  })
  return resp.choices[0].message.content.trim()
}

module.exports = { generateDescription, generateStory }
