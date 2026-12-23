const config = {
    VERSION: '5.5',
    // Address of the new portfolio. While it is empty, the Portfolio button is hidden.
    PORTFOLIO_URL: 'https://askhat-takayev.vercel.app',
    // Behind the QR code in src/helpers/qr.js: change both together
    SITE_URL: 'https://verozroke.vercel.app/',
    SHIKIMORI_USER: 'verozroke',
    // The "Now" block. An empty line is not shown.
    NOW: {
        watching: {en: 'Steel Ball Run', ja: 'スティール・ボール・ラン'},
        listening: '',
        learning: {en: 'Machine learning & .NET', ja: '機械学習 & .NET'},
    },
    // The gallery at #/channel. Its photos come from the channel's public page: api/_lib/channel.js
    CHANNEL: {name: 'красиво', handle: '@ver0zr0ke', link: 'https://t.me/ver0zr0ke'},
    // Shown until the first song is picked on the owner's page (#/moderate). Set to null to hide it.
    SONG: {
        name: 'Хочешь?',
        artist: {en: 'Zemfira', ja: 'ゼムフィーラ'},
        link: 'https://music.apple.com/us/album/%D1%85%D0%BE%D1%87%D0%B5%D1%88%D1%8C/1589963740?i=1589963804',
        cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/bb/ca/d0/bbcad0b1-109b-f19b-e4f4-18a35e526ab4/3610154399133.jpg/200x200bb.jpg',
    },
    // The backgrounds of the two themes. The others are added on the owner's page.
    BACKGROUNDS: ['light', 'dark'],
    // Light theme hours in Astana (UTC+5)
    DAY: {from: 7, to: 19},
}

export default config
