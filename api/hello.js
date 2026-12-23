import { json, limiter, sameOrigin, update } from './_lib/store.js'

const allow = limiter(3, 60 * 60 * 1000)

export async function POST(request) {
    if (!sameOrigin(request)) return json({ error: 'forbidden' }, 403)
    if (!allow(request)) return json({ error: 'often' }, 429)
    try {
        const { count } = await update('hello.json', { count: 0 }, hello => ({ count: hello.count + 1 }))
        return json({ hello: count })
    } catch (error) {
        console.error(error)
        return json({ error: 'unavailable' }, 503)
    }
}
