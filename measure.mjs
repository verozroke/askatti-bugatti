import { readChannel } from './api/_lib/channel.js'
import { download, shrink } from './api/_lib/image.js'
try {
    const { photos } = await readChannel(null)
    const rows = await Promise.all(photos.map(async p => { const d = await download(p.src); return [d.length, (await shrink(d, 480)).length, (await shrink(d, 800)).length] }))
    const sum = i => Math.round(rows.reduce((a, r) => a + r[i], 0) / 1024)
    console.log(`MEASURE photos=${rows.length} original=${sum(0)}KB w480=${sum(1)}KB w800=${sum(2)}KB`)
} catch (e) { console.log('MEASURE failed', e.message) }
