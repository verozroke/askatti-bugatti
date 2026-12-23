import { json, limiter, read, sameOrigin, update } from './_lib/store.js'
import { looksLikeRobot, parseEntry } from './_lib/entry.js'

const MAX_PENDING = 100
const allow = limiter(3, 10 * 60 * 1000)

export async function GET() {
    try {
        const [entries, hello] = await Promise.all([read('approved.json', []), read('hello.json', { count: 0 })])
        return json({ entries: entries.data, hello: hello.data.count }, 200, {
            'Cache-Control': 'public, max-age=0, s-maxage=60, stale-while-revalidate=600',
        })
    } catch (error) {
        console.error(error)
        return json({ error: 'unavailable' }, 503)
    }
}

export async function POST(request) {
    if (!sameOrigin(request)) return json({ error: 'forbidden' }, 403)
    const body = await request.json().catch(() => null)
    const entry = parseEntry(body)
    if (entry.error) return json(entry, 400)
    // A robot is told that all went well
    if (looksLikeRobot(body)) return json({ ok: true })
    if (!allow(request)) return json({ error: 'often' }, 429)
    try {
        let full = false
        await update('pending.json', [], pending => {
            full = pending.length >= MAX_PENDING
            if (full) return undefined
            return [...pending, { id: crypto.randomUUID(), ...entry, date: new Date().toISOString().slice(0, 10) }]
        })
        return full ? json({ error: 'often' }, 429) : json({ ok: true })
    } catch (error) {
        console.error(error)
        return json({ error: 'unavailable' }, 503)
    }
}
