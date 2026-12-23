// Runs once: moves the shelf and the snapshots into the private store
import { readdir, readFile } from 'node:fs/promises'
import { read, update } from '../api/_lib/store.js'
import { download, saveCover, savePhoto } from '../api/_lib/image.js'

const SHELF = [
        {id: 'dota', name: 'Dota 2', about: {en: 'Game, 2013', ja: 'ゲーム、2013年'}, note: '', link: 'https://store.steampowered.com/app/570/', cover: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/570/library_600x900.jpg'},
        {id: 'deltarune', name: 'Deltarune', about: {en: 'Game, Toby Fox', ja: 'ゲーム、トビー・フォックス'}, note: '', link: 'https://store.steampowered.com/app/1671210/', cover: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1671210/library_600x900.jpg'},
        {id: 'yua', name: {en: 'You\'re Under Arrest', ja: '逮捕しちゃうぞ'}, about: {en: 'Anime, 1996', ja: 'アニメ、1996年'}, note: '', link: 'https://shikimori.io/animes/1372', cover: 'https://shikimori.io/system/animes/original/1372.jpg'},
        {id: 'gto', name: {en: 'Great Teacher Onizuka', ja: 'GTO'}, about: {en: 'Anime, 1999', ja: 'アニメ、1999年'}, note: '', link: 'https://shikimori.io/animes/245', cover: 'https://shikimori.io/system/animes/original/245.jpg'},
        {id: 'violet', name: {en: 'Violet Evergarden', ja: 'ヴァイオレット・エヴァーガーデン'}, about: {en: 'Anime, 2018', ja: 'アニメ、2018年'}, note: '', link: 'https://shikimori.io/animes/33352', cover: 'https://shikimori.io/system/animes/original/33352.jpg'},
        {id: 'haruhi', name: {en: 'The Melancholy of Haruhi Suzumiya', ja: '涼宮ハルヒの憂鬱'}, about: {en: 'Anime, 2006', ja: 'アニメ、2006年'}, note: '', link: 'https://shikimori.io/animes/849', cover: 'https://shikimori.io/system/animes/original/849.jpg'},
        {id: 'kon', name: {en: 'K-On!!', ja: 'けいおん!!'}, about: {en: 'Anime, 2010', ja: 'アニメ、2010年'}, note: '', link: 'https://shikimori.io/animes/7791', cover: 'https://shikimori.io/system/animes/original/7791.jpg'},
        {id: 'jojo', name: {en: 'JoJo\'s Bizarre Adventure', ja: 'ジョジョの奇妙な冒険'}, about: {en: 'Anime, 2012', ja: 'アニメ、2012年'}, note: '', link: 'https://shikimori.io/animes/14719', cover: 'https://shikimori.io/system/animes/original/14719.jpg'},
        {id: 'konosuba', name: {en: 'KonoSuba', ja: 'この素晴らしい世界に祝福を！'}, about: {en: 'Anime, 2016', ja: 'アニメ、2016年'}, note: '', link: 'https://shikimori.io/animes/30831', cover: 'https://shikimori.io/system/animes/original/30831.jpg'},
        {id: 'yourname', name: {en: 'Your Name', ja: '君の名は。'}, about: {en: 'Anime, 2016', ja: 'アニメ、2016年'}, note: '', link: 'https://shikimori.io/animes/32281', cover: 'https://shikimori.io/system/animes/original/32281.jpg'},
        {id: 'deathnote', name: {en: 'Death Note', ja: 'デスノート'}, about: {en: 'Anime, 2006', ja: 'アニメ、2006年'}, note: '', link: 'https://shikimori.io/animes/1535', cover: 'https://shikimori.io/system/animes/original/1535.jpg'},
        {id: 'spirited', name: {en: 'Spirited Away', ja: '千と千尋の神隠し'}, about: {en: 'Anime, 2001', ja: 'アニメ、2001年'}, note: '', link: 'https://shikimori.io/animes/199', cover: 'https://shikimori.io/system/animes/original/199.jpg'},
    ]

const empty = async (name) => !(await read(name, [], { fresh: true })).data.length
if (!process.env.BLOB_READ_WRITE_TOKEN) process.exit()
if (await empty('shelf.json')) {
    const items = []
    for (const item of SHELF) {
        const [, app] = /app\/(\d+)/.exec(item.link) ?? []
        const id = app ? `game-${app}` : `anime-${/\d+$/.exec(item.link)[0]}`
        items.push({ ...item, id, cover: await saveCover(await download(item.cover)) })
        console.log('cover', id)
    }
    await update('shelf.json', [], () => items)
}
if (await empty('photos.json')) {
    const photos = []
    for (const file of (await readdir('public/img/photos')).sort()) {
        photos.push(await savePhoto(await readFile(`public/img/photos/${file}`)))
        console.log('photo', file, photos.at(-1).width, photos.at(-1).height)
    }
    await update('photos.json', [], () => photos)
}
