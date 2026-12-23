// Search for shelf items: anime on Shikimori, games on Steam
import { download } from './image.js'

const SHIKIMORI = 'https://shikimori.io'
const STEAM = 'https://store.steampowered.com'

const ask = async (url) => {
    const response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; link-card/1.0)' }, signal: AbortSignal.timeout(10000) })
    if (!response.ok) throw new Error(`${new URL(url).host} answered ${response.status}`)
    return response.json()
}

const year = (text) => /\d{4}/.exec(text ?? '')?.[0]
const about = (en, ja, when) => (when ? { en: `${en}, ${when}`, ja: `${ja}、${when}年` } : { en, ja })

const anime = {
    async search(query) {
        const list = await ask(`${SHIKIMORI}/api/animes?${new URLSearchParams({ search: query, limit: '8' })}`)
        return list.map(item => ({
            source: 'anime',
            id: item.id,
            name: item.russian || item.name,
            about: ['Аниме', year(item.aired_on)].filter(Boolean).join(', '),
            cover: `${SHIKIMORI}${item.image.preview}`,
        }))
    },
    async take(id) {
        const item = await ask(`${SHIKIMORI}/api/animes/${id}`)
        return {
            name: { en: item.english?.find(Boolean) || item.name, ja: item.japanese?.find(Boolean) || item.name },
            about: about('Anime', 'アニメ', year(item.aired_on)),
            link: `${SHIKIMORI}/animes/${id}`,
            image: await download(`${SHIKIMORI}${item.image.original}`),
        }
    },
}

const game = {
    async search(query) {
        const { items = [] } = await ask(`${STEAM}/api/storesearch/?${new URLSearchParams({ term: query, l: 'english', cc: 'KZ' })}`)
        return items.slice(0, 8).map(item => ({ source: 'game', id: item.id, name: item.name, about: 'Игра', cover: item.tiny_image }))
    },
    async take(id) {
        const answer = await ask(`${STEAM}/api/appdetails?${new URLSearchParams({ appids: String(id), l: 'english' })}`)
        const item = answer[id]?.data
        if (!item) throw new Error('No such game')
        // Newer games keep the tall cover elsewhere; the wide one is cropped then
        const image = await download(`https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${id}/library_600x900.jpg`)
            .catch(() => download(item.header_image))
        return { name: item.name, about: about('Game', 'ゲーム', year(item.release_date?.date)), link: `${STEAM}/app/${id}/`, image }
    },
}

export const sources = { anime, game }
