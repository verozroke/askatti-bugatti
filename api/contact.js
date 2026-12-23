import { PHOTO } from './_lib/photo.js'

// The format wants long lines folded: 75 bytes at most, continued after a space
const fold = (line) => line.match(/.{1,73}/g).join('\r\n ')

export function GET() {
    const phone = process.env.CONTACT_PHONE
    const card = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        'N:Takayev;Askhat;;;',
        'FN:Askhat Takayev',
        'TITLE:React & .NET developer',
        phone && `TEL;TYPE=CELL:${phone}`,
        'item1.URL:https://t.me/verozroker',
        'item1.X-ABLabel:Telegram',
        'item2.URL:https://verozroke.vercel.app/',
        'item2.X-ABLabel:Card',
        'item3.URL:https://askhat-takayev.vercel.app',
        'item3.X-ABLabel:Portfolio',
        `PHOTO;ENCODING=b;TYPE=JPEG:${PHOTO}`,
        'END:VCARD',
    ].filter(Boolean)
    return new Response(card.map(fold).join('\r\n') + '\r\n', {
        headers: {
            'Content-Type': 'text/vcard; charset=utf-8',
            'Content-Disposition': 'inline; filename="askhat-takayev.vcf"',
            'Cache-Control': 'no-store',
            'X-Robots-Tag': 'noindex',
        },
    })
}
