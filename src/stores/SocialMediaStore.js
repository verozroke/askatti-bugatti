import { defineStore } from 'pinia'
import config from '../params'

const useSocialMediaStore = defineStore('socialMediaStore', {
    state: () => ({
        buttons: [
            {id: 'portfolio', name: {en: 'Portfolio', ja: 'ポートフォリオ'}, link: config.PORTFOLIO_URL, logoURL: './img/icons/portfolio.svg'},
            {id: 'telegram', name: {en: 'Telegram', ja: 'テレグラム'}, link: 'https://t.me/verozroker', logoURL: './img/icons/telegram.png'},
            {id: 'linkedin', name: {en: 'LinkedIn', ja: 'リンクトイン'}, link: 'https://www.linkedin.com/in/takayev-askhat-2a546431a/', logoURL: './img/icons/linkedin.svg'},
        ].filter(button => button.link),
        // Shown as a row of round icons
        icons: [
            {id: 'vkontakte', name: {en: 'Vkontakte', ja: 'フコンタクテ'}, link: 'https://vk.com/askhatych', logoURL: './img/icons/vk.png'},
            {id: 'instagram', name: {en: 'Instagram', ja: 'インスタグラム'}, link: 'https://www.instagram.com/askattrionis/', logoURL: './img/icons/inst.png'},
            {id: 'github', name: {en: 'GitHub', ja: 'ギットハブ'}, link: 'https://github.com/verozroke?tab=repositories', logoURL: './img/icons/git.png'},
            {id: 'shikimori', name: {en: 'Shikimori', ja: 'シキモリ'}, link: 'https://shikimori.io/verozroke', logoURL: './img/icons/shikimori.png'},
            {id: 'youtube', name: {en: 'Youtube', ja: 'ユーチューブ'}, link: 'https://www.youtube.com/channel/UCGSmTrEyUjUkdqYupahNCVA', logoURL: './img/icons/youtube.png'},
        ],
        // TODO: Realize clipping methods
        clippies: [
            {id: 1, name: {en: 'Discord', ja: 'ディスコード'}, link: 'ASKATTRIONIS#8807', logoURL: './img/icons/discord.png'},
        ],
    })
})

export default useSocialMediaStore