import { randomUUID } from 'node:crypto'
import { del, put } from '@vercel/blob'
import sharp from 'sharp'

const DAY = 24 * 60 * 60
const save = (path, data) => put(path, data, { access: 'private', contentType: 'image/webp', cacheControlMaxAge: DAY })
// Rotated by its EXIF first; the file that is saved carries no EXIF, so no location either
const open = (data) => sharp(data, { limitInputPixels: 60e6 }).rotate()

export const saveCover = async (data) => {
    const cover = `covers/${randomUUID()}.webp`
    await save(cover, await open(data).resize(276, 414, { fit: 'cover' }).webp({ quality: 76 }).toBuffer())
    return cover
}

// A small copy for the strip and a big one for a tap
export const savePhoto = async (data) => {
    const id = randomUUID()
    const small = await open(data).resize({ height: 400, withoutEnlargement: true }).webp({ quality: 72 }).toBuffer({ resolveWithObject: true })
    const full = await open(data).resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toBuffer()
    const photo = { id, small: `photos/${id}-s.webp`, full: `photos/${id}.webp`, width: small.info.width, height: small.info.height }
    await Promise.all([save(photo.small, small.data), save(photo.full, full)])
    return photo
}

// For the channel's feed: nothing is saved
export const shrink = (data) => open(data).resize({ width: 800, withoutEnlargement: true }).webp({ quality: 75 }).toBuffer()

export const removeImages = (paths) => del(paths.filter(Boolean))

export const download = async (url) => {
    const response = await fetch(url, { signal: AbortSignal.timeout(15000) })
    if (!response.ok) throw new Error(`${new URL(url).host} answered ${response.status}`)
    return Buffer.from(await response.arrayBuffer())
}
