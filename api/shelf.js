import { json, read, sameOrigin, update } from './_lib/store.js'
import { locked } from './_lib/locked.js'
import { removeImages, saveCover, savePhoto } from './_lib/image.js'
import { sources } from './_lib/titles.js'
import { fromChannel, readChannel } from './_lib/channel.js'

const FILES = { shelf: 'shelf.json', photos: 'photos.json' }
const LIMIT = 60

const load = async (fresh) => {
    const [shelf, photos] = await Promise.all(Object.values(FILES).map(name => read(name, [], { fresh })))
    return { shelf: shelf.data, photos: photos.data }
}

// Everyone gets the shelf. Searching and the channel's list work on the owner's address only.
export async function GET(request) {
    const query = new URL(request.url).searchParams
    const owner = locked(request)
    try {
        if (query.has('q') || query.has('channel')) {
            if (!owner) return json({ error: 'not found' }, 404)
            if (query.has('channel')) return json(await readChannel(Number(query.get('channel')) || undefined))
            const source = Object.hasOwn(sources, query.get('source')) ? sources[query.get('source')] : null
            const text = query.get('q').trim().slice(0, 100)
            if (!source || !text) return json({ error: 'bad search' }, 400)
            return json({ found: await source.search(text) })
        }
        return json(await load(owner), 200, owner ? {} : { 'Cache-Control': 'public, max-age=0, s-maxage=60, stale-while-revalidate=600' })
    } catch (error) {
        console.error(error)
        return json({ error: 'unavailable' }, 503)
    }
}

const add = async (list, item) => {
    await update(FILES[list], [], items => [item, ...items])
}

const actions = {
    async 'add-title'({ source, id }) {
        if (!Object.hasOwn(sources, source) || !Number.isSafeInteger(id)) return 'bad title'
        const key = `${source}-${id}`
        if ((await read(FILES.shelf, [], { fresh: true })).data.some(item => item.id === key)) return
        const { image, ...title } = await sources[source].take(id)
        const cover = await saveCover(image)
        await add('shelf', { id: key, ...title, note: '', cover })
    },
    async 'add-from-channel'({ link, src }) {
        const image = await fromChannel(String(link), String(src))
        if (!image) return 'bad photo'
        await add('photos', { ...await savePhoto(image), link })
    },
    async note({ id, note }) {
        await update(FILES.shelf, [], items => items.map(item => (item.id === id ? { ...item, note: String(note ?? '').trim().slice(0, 200) } : item)))
    },
    async move({ list, id, by }) {
        if (!Object.hasOwn(FILES, list) || ![1, -1].includes(by)) return 'bad move'
        await update(FILES[list], [], items => {
            const from = items.findIndex(item => item.id === id)
            const to = from + by
            if (from < 0 || to < 0 || to >= items.length) return undefined
            const next = [...items]
            ;[next[from], next[to]] = [next[to], next[from]]
            return next
        })
    },
    async delete({ list, id }) {
        if (!Object.hasOwn(FILES, list)) return 'bad list'
        let gone
        await update(FILES[list], [], items => {
            gone = items.find(item => item.id === id)
            return gone ? items.filter(item => item !== gone) : undefined
        })
        if (gone) await removeImages([gone.cover, gone.small, gone.full])
    },
}

export async function POST(request) {
    if (!locked(request)) return json({ error: 'not found' }, 404)
    if (!sameOrigin(request)) return json({ error: 'forbidden' }, 403)
    try {
        const { shelf, photos } = await load(true)
        const isPicture = request.headers.get('content-type')?.startsWith('image/')
        const body = isPicture ? { action: 'upload' } : await request.json().catch(() => ({}))
        const target = { 'add-title': shelf, 'add-from-channel': photos, upload: photos }[body.action]
        if (target?.length >= LIMIT) return json({ error: 'full' }, 409)
        if (isPicture) {
            await add('photos', await savePhoto(Buffer.from(await request.arrayBuffer())))
        } else {
            if (!Object.hasOwn(actions, body.action ?? '')) return json({ error: 'unknown action' }, 400)
            const problem = await actions[body.action](body)
            if (problem) return json({ error: problem }, 400)
        }
        return json(await load(true))
    } catch (error) {
        console.error(error)
        return json({ error: 'unavailable' }, 503)
    }
}
