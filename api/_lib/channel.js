import { download } from './image.js'

export const CHANNEL = 'ver0zr0ke'
const IMAGE_HOST = /(^|\.)(telesco\.pe|cdn-telegram\.org|telegram-cdn\.org)$/

// Photos from the channel's public web page, newest first. Each picture's address lives for a short time only.
export const parseChannel = (html) => {
    const photos = []
    const pattern = /<a class="([^"]*tgme_widget_message_photo_wrap[^"]*)"\s+href="(https:\/\/t\.me\/[^"]+)"[^>]*?background-image:url\('(https:\/\/[^']+)'\)/g
    for (const [, kind, link, src] of html.matchAll(pattern)) {
        // Telegram blurs what the author hid under a spoiler
        if (!/blur|spoiler/.test(kind)) photos.push({ link: link.split('?')[0], src })
    }
    const before = /[?&]before=(\d+)/.exec(html)?.[1]
    return { photos: photos.reverse(), before: before ? Number(before) : null }
}

export const readChannel = async (before) => {
    const response = await fetch(`https://t.me/s/${CHANNEL}${before ? `?before=${before}` : ''}`, { signal: AbortSignal.timeout(10000) })
    if (!response.ok) throw new Error(`Telegram answered ${response.status}`)
    return parseChannel(await response.text())
}

export const fromChannel = (link, src) => {
    if (!new RegExp(`^https://t\\.me/${CHANNEL}/\\d+$`).test(link)) return null
    const url = URL.canParse(src) ? new URL(src) : null
    if (url?.protocol !== 'https:' || !IMAGE_HOST.test(url.hostname)) return null
    return download(url.href)
}
