export const CHANNEL = 'ver0zr0ke'

const plain = (html) => html
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
    .trim()

// Photos from the channel's public web page, newest first. `src` lives for a short time only, so it is never handed out.
export const parseChannel = (html) => {
    const photos = []
    const posts = html.split(`data-post="${CHANNEL}/`).slice(1)
    for (const post of posts) {
        const date = /<time[^>]*datetime="([^"]+)"/.exec(post)?.[1] ?? null
        const text = plain(/<div class="[^"]*tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/.exec(post)?.[1] ?? '')
        const found = []
        const pattern = /<a class="([^"]*tgme_widget_message_photo_wrap[^"]*)"\s+href="[^"]*\/(\d+)(?:\?[^"]*)?"([^>]*?background-image:url\('(https:\/\/[^']+)'\)[^>]*)>([^>]*>)?/g
        for (const [, kind, id, attributes, src, inner] of post.matchAll(pattern)) {
            // Telegram blurs what the author hid under a spoiler
            if (/blur|spoiler/.test(kind)) continue
            const tall = Number(/padding-top:\s*([\d.]+)%/.exec(inner ?? '')?.[1])
            const ratio = Number(/data-ratio="([\d.]+)"/.exec(attributes)?.[1]) || (tall ? 100 / tall : 0)
            found.push({ id: Number(id), date, text: '', ratio: ratio ? Math.round(ratio * 1000) / 1000 : null, src })
        }
        if (found.length) found[0].text = text
        photos.unshift(...found)
    }
    const before = /[?&]before=(\d+)/.exec(html)?.[1]
    return { photos, before: before ? Number(before) : null }
}

export const readChannel = async (before) => {
    const response = await fetch(`https://t.me/s/${CHANNEL}${before ? `?before=${before}` : ''}`, { signal: AbortSignal.timeout(10000) })
    if (!response.ok) throw new Error(`Telegram answered ${response.status}`)
    return parseChannel(await response.text())
}
