import { json, read, sameOrigin, update } from './_lib/store.js'
import { locked } from './_lib/locked.js'

const APPLE = 'https://itunes.apple.com'

const fromApple = (track) => ({
    id: track.trackId,
    name: track.trackName,
    artist: track.artistName,
    link: track.trackViewUrl,
    cover: track.artworkUrl100?.replace('100x100', '600x600'),
})

const ask = async (path) => {
    const response = await fetch(`${APPLE}/${path}`)
    if (!response.ok) throw new Error(`Apple answered ${response.status}`)
    const { results } = await response.json()
    return results.filter(item => item.kind === 'song').map(fromApple)
}

// Everyone gets the list, newest first. A search works on the owner's address only.
export async function GET(request) {
    try {
        const query = new URL(request.url).searchParams.get('q')?.trim().slice(0, 100)
        if (query) {
            if (!locked(request)) return json({ error: 'not found' }, 404)
            return json({ found: await ask(`search?${new URLSearchParams({ term: query, entity: 'song', country: 'KZ', limit: '8' })}`) })
        }
        const fresh = locked(request)
        const { data } = await read('songs.json', [], { fresh })
        return json({ songs: data }, 200, fresh ? {} : { 'Cache-Control': 'public, max-age=0, s-maxage=60, stale-while-revalidate=600' })
    } catch (error) {
        console.error(error)
        return json({ error: 'unavailable' }, 503)
    }
}

export async function POST(request) {
    if (!locked(request)) return json({ error: 'not found' }, 404)
    if (!sameOrigin(request)) return json({ error: 'forbidden' }, 403)
    const { action, id } = await request.json().catch(() => ({}))
    if (!Number.isSafeInteger(id)) return json({ error: 'bad id' }, 400)
    try {
        if (action === 'set') {
            // The details come from Apple, not from the page
            const [song] = await ask(`lookup?${new URLSearchParams({ id: String(id), country: 'KZ' })}`)
            if (!song) return json({ error: 'no such song' }, 404)
            const since = new Date().toISOString().slice(0, 10)
            return json({ songs: await update('songs.json', [], list =>
                (list[0]?.id === id ? undefined : [{ ...song, since }, ...list.filter(item => item.id !== id)].slice(0, 100))) })
        }
        if (action === 'delete') {
            return json({ songs: await update('songs.json', [], list => list.filter(item => item.id !== id)) })
        }
        return json({ error: 'unknown action' }, 400)
    } catch (error) {
        console.error(error)
        return json({ error: 'unavailable' }, 503)
    }
}
