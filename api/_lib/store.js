import { get, put, BlobPreconditionFailedError } from '@vercel/blob'

// Small JSON files in a private Vercel Blob store
export const read = async (name, fallback, { fresh = false } = {}) => {
    const file = await get(name, { access: 'private', useCache: !fresh })
    if (!file) return { data: fallback, etag: undefined }
    return { data: await new Response(file.stream).json(), etag: file.blob.etag }
}

// Read, change, write. The etag makes sure a change made meanwhile isn't lost.
export const update = async (name, fallback, change) => {
    for (let attempt = 0; attempt < 5; attempt++) {
        const { data, etag } = await read(name, fallback, { fresh: true })
        const next = change(data)
        if (next === undefined) return data
        try {
            await put(name, JSON.stringify(next), {
                access: 'private',
                contentType: 'application/json',
                cacheControlMaxAge: 60,
                // The first write must not replace a file someone else has just made
                ...(etag ? { allowOverwrite: true, ifMatch: etag } : {}),
            })
            return next
        } catch (error) {
            const clash = error instanceof BlobPreconditionFailedError || /already exists/i.test(error.message)
            if (!clash) throw error
            await new Promise(resolve => setTimeout(resolve, 80 * (attempt + 1) + Math.random() * 120))
        }
    }
    throw new Error('Too many writers')
}

export const json = (body, status = 200, headers = {}) =>
    Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } })

// Only this site's own pages may write
export const sameOrigin = (request) => {
    const origin = request.headers.get('origin')
    return Boolean(origin) && new URL(origin).host === new URL(request.url).host
}

// Kept in memory only: addresses are never stored
export const limiter = (max, windowMs) => {
    const seen = new Map()
    return (request) => {
        const now = Date.now()
        if (seen.size > 5000) seen.clear()
        const ip = request.headers.get('x-real-ip') ?? 'unknown'
        const times = (seen.get(ip) ?? []).filter(time => now - time < windowMs)
        if (times.length >= max) return false
        seen.set(ip, [...times, now])
        return true
    }
}
