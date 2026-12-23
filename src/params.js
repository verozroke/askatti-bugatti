const config = {
    VERSION: '5.2',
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
    // Covers are loaded from Steam and Shikimori. `note` is one line of opinion; without it only the facts show.
    SHELF: [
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
    ],
    // Shown until the first song is picked on the owner's page (#/moderate). Set to null to hide it.
    SONG: {
        name: 'Хочешь?',
        artist: {en: 'Zemfira', ja: 'ゼムフィーラ'},
        link: 'https://music.apple.com/us/album/%D1%85%D0%BE%D1%87%D0%B5%D1%88%D1%8C/1589963740?i=1589963804',
        cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/bb/ca/d0/bbcad0b1-109b-f19b-e4f4-18a35e526ab4/3610154399133.jpg/600x600bf-60.jpg',
    },
    // The section is hidden while the list is empty. `caption` is optional: {en: '', ja: ''}
    PHOTOS: [
        {src: './img/photos/01.webp', width: 900, height: 900},
        {src: './img/photos/02.webp', width: 947, height: 900},
        {src: './img/photos/03.webp', width: 961, height: 721},
        {src: './img/photos/04.webp', width: 1200, height: 900},
        {src: './img/photos/05.webp', width: 1198, height: 900},
        {src: './img/photos/06.webp', width: 1351, height: 900},
        {src: './img/photos/07.webp', width: 1200, height: 900},
        {src: './img/photos/08.webp', width: 675, height: 900},
        {src: './img/photos/09.webp', width: 894, height: 1600},
        {src: './img/photos/10.webp', width: 640, height: 640},
        {src: './img/photos/11.webp', width: 1200, height: 900},
        {src: './img/photos/12.webp', width: 675, height: 900},
        {src: './img/photos/13.webp', width: 1200, height: 900},
        {src: './img/photos/14.webp', width: 1201, height: 900},
        {src: './img/photos/15.webp', width: 765, height: 900},
        {src: './img/photos/16.webp', width: 1200, height: 900},
    ],
    // Each needs public/img/bg/<id>.webp and a small public/img/bg/thumbs/<id>.webp
    BACKGROUNDS: ['light', 'dark'],
    // Light theme hours in Astana (UTC+5)
    DAY: {from: 7, to: 19},
}

export default config
