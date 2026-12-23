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

// A full screen and a round thumbnail for the picker. `crop` is in shares of the picture's sides.
export const saveBackground = async (data, crop) => {
    let picture = open(data)
    if (crop) {
        const { width, height } = await sharp(data).metadata()
        picture = picture.extract({
            left: Math.round(width * crop.left),
            top: Math.round(height * crop.top),
            width: Math.round(width * (crop.right - crop.left)),
            height: Math.round(height * (crop.bottom - crop.top)),
        })
    }
    const id = randomUUID()
    const background = { id, small: `backgrounds/${id}-s.webp`, full: `backgrounds/${id}.webp` }
    const full = await picture.resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true }).webp({ quality: 78 }).toBuffer()
    await Promise.all([
        save(background.full, full),
        save(background.small, await sharp(full).resize(96, 96).webp({ quality: 76 }).toBuffer()),
    ])
    return background
}

// For the channel's gallery: nothing is saved
export const shrink = (data, width) => open(data).resize({ width, withoutEnlargement: true }).webp({ quality: 75 }).toBuffer()

export const removeImages = (paths) => del(paths.filter(Boolean))

export const download = async (url) => {
    const response = await fetch(url, { signal: AbortSignal.timeout(15000) })
    if (!response.ok) throw new Error(`${new URL(url).host} answered ${response.status}`)
    return Buffer.from(await response.arrayBuffer())
}
