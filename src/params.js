const config = {
    VERSION: '4.2',
    // Address of the new portfolio. While it is empty, the Portfolio button is hidden.
    PORTFOLIO_URL: 'https://askhat-takayev.vercel.app',
    // Behind the QR code in public/img/qr.svg: change both together
    SITE_URL: 'https://verozroke.github.io/askatti-bugatti/',
    SHIKIMORI_USER: 'verozroke',
    // The "Now" block. An empty line is not shown.
    NOW: {
        watching: {en: 'Steel Ball Run', ja: 'スティール・ボール・ラン'},
        listening: '',
        learning: {en: 'Machine learning & .NET', ja: '機械学習 & .NET'},
    },
    // Light theme hours in Astana (UTC+5)
    DAY: {from: 7, to: 19},
}

export default config
