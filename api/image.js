import { get } from '@vercel/blob'

// The store is private: pictures go out through here, and Vercel keeps copies near the visitors for a day
export async function GET(request) {
    const path = new URL(request.url).searchParams.get('f') ?? ''
    if (!/^(covers|photos|backgrounds)\/[0-9a-f-]{36}(-s)?\.webp$/.test(path)) return new Response('not found', { status: 404 })
    try {
        const file = await get(path, { access: 'private' })
        if (!file) return new Response('not found', { status: 404 })
        return new Response(file.stream, {
            headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=86400, s-maxage=86400' },
        })
    } catch (error) {
        console.error(error)
        return new Response('unavailable', { status: 503 })
    }
}
