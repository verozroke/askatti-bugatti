import { json, read, sameOrigin, update } from './_lib/store.js'
import { locked } from './_lib/locked.js'

const load = async () => {
    const [pending, approved] = await Promise.all([
        read('pending.json', [], { fresh: true }),
        read('approved.json', [], { fresh: true }),
    ])
    return { pending: pending.data, approved: approved.data }
}

export async function GET(request) {
    if (!locked(request)) return json({ error: 'not found' }, 404)
    return json(await load())
}

export async function POST(request) {
    if (!locked(request)) return json({ error: 'not found' }, 404)
    if (!sameOrigin(request)) return json({ error: 'forbidden' }, 403)
    const { id, action } = await request.json().catch(() => ({}))
    const without = list => (list.some(entry => entry.id === id) ? list.filter(entry => entry.id !== id) : undefined)
    if (action === 'approve') {
        const { pending } = await load()
        const entry = pending.find(item => item.id === id)
        if (entry) {
            await update('approved.json', [], list => (list.some(item => item.id === id) ? undefined : [entry, ...list].slice(0, 200)))
            await update('pending.json', [], without)
        }
    } else if (action === 'delete') {
        await update('pending.json', [], without)
        await update('approved.json', [], without)
    } else {
        return json({ error: 'unknown action' }, 400)
    }
    return json(await load())
}
