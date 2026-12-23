import { json, read, sameOrigin, update } from './_lib/store.js'
import { locked } from './_lib/locked.js'
import { download, shrink } from './_lib/image.js'
import { readChannel } from './_lib/channel.js'

const HIDDEN = 'hidden.json'
const number = (text) => (/^\d{1,9}$/.test(text ?? '') ? Number(text) : null)

// The channel as a gallery. Nothing is stored here but the numbers of hidden photos:
// Vercel keeps the small copies of the pictures near the visitors for a week.
export async function GET(request) {
    const query = new URL(request.url).searchParams
    const owner = locked(request)
    try {
        const { data: hidden } = await read(HIDDEN, [], { fresh: owner })
        if (query.has('image')) {
            const id = number(query.get('image'))
            const seen = id !== null && (owner || !hidden.includes(id))
            const photo = seen ? (await readChannel(id + 1)).photos.find(item => item.id === id) : null
            if (!photo) return new Response('not found', { status: 404 })
            return new Response(await shrink(await download(photo.src), query.get('w') === '480' ? 480 : 800), {
                headers: { 'Content-Type': 'image/webp', 'Cache-Control': owner ? 'private, max-age=3600' : 'public, max-age=86400, s-maxage=604800' },
            })
        }
        const { photos, before } = await readChannel(number(query.get('before')))
        const list = photos.map(({ src, ...photo }) => ({ ...photo, hidden: hidden.includes(photo.id) || undefined }))
        return json(
            { photos: owner ? list : list.filter(photo => !photo.hidden), before },
            200,
            owner ? {} : { 'Cache-Control': 'public, max-age=0, s-maxage=300, stale-while-revalidate=3600' },
        )
    } catch (error) {
        console.error(error)
        return json({ error: 'unavailable' }, 503)
    }
}

export async function POST(request) {
    if (!locked(request)) return json({ error: 'not found' }, 404)
    if (!sameOrigin(request)) return json({ error: 'forbidden' }, 403)
    const { id, hidden } = await request.json().catch(() => ({}))
    if (!Number.isSafeInteger(id) || typeof hidden !== 'boolean') return json({ error: 'bad photo' }, 400)
    try {
        await update(HIDDEN, [], list => {
            if (list.includes(id) === hidden) return undefined
            return hidden ? [...list, id] : list.filter(item => item !== id)
        })
        return json({ id, hidden })
    } catch (error) {
        console.error(error)
        return json({ error: 'unavailable' }, 503)
    }
}
