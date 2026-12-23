// Runs once: puts the first extra backgrounds into the private store. All three prints are in the public domain.
import { read, update } from '../api/_lib/store.js'
import { saveBackground } from '../api/_lib/image.js'

const PRINTS = [
    ['https://commons.wikimedia.org/wiki/Special:FilePath/Great_Wave_off_Kanagawa2.jpg?width=1920', { left: .015, right: .99, top: .015, bottom: .98 }],
    ['https://commons.wikimedia.org/wiki/Special:FilePath/Red_Fuji_southern_wind_clear_morning.jpg?width=1920', { left: .005, right: .995, top: .005, bottom: .995 }],
    ['https://openaccess-cdn.clevelandart.org/1985.317/1985.317_print.jpg', { left: .077, right: .93, top: .075, bottom: .9 }],
]
if (process.env.BLOB_READ_WRITE_TOKEN && !(await read('backgrounds.json', [], { fresh: true })).data.length) {
    const items = []
    for (const [url, crop] of PRINTS) {
        const response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; image-fetch/1.0)' } })
        if (!response.ok) throw new Error(`${url} ${response.status}`)
        items.push(await saveBackground(Buffer.from(await response.arrayBuffer()), crop))
        console.log('background', items.at(-1).id)
    }
    await update('backgrounds.json', [], () => items)
}
