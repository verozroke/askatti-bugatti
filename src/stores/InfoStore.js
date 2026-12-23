import { defineStore } from "pinia";
import config from '../params'

const useInfoStore = defineStore('infoStore', {
    state: () => ({
        // Shown until Shikimori answers, or if it doesn't
        watching: config.NOW.watching,
        watchingSource: undefined,
    }),
    getters: {
        blocks: (state) => [
            {id: 'now', name: {en: 'Now', ja: '今'}, fields: [
                {key: {en: 'Watching', ja: '視聴中'}, value: state.watching, source: state.watchingSource},
                {key: {en: 'Listening', ja: '聴いてる'}, value: config.NOW.listening},
                {key: {en: 'Learning', ja: '勉強中'}, value: config.NOW.learning},
            ].filter(field => field.value)},
            {id: 'info', name: {en: 'Info', ja: '情報'}, fields: [
                {key: {en: 'Age', ja: '年齢'}, value: '21'},
                {key: {en: 'Sex', ja: '性別'}, value: {en: 'Male', ja: '男性'}},
                {key: {en: 'Study', ja: '学業'}, value: {en: 'Master\'s student, AITU', ja: 'アスタナIT大学 修士課程'}},
            ]},
            {id: 'skills', name: {en: 'Skills', ja: 'スキル'}, fields: [
                {key: {en: 'Stack', ja: '技術'}, value: 'React, .NET, Vue3'},
                {key: {en: 'Social', ja: '性格'}, value: {en: 'Communication, Cheerful, Humour', ja: '社交的、明るい、ユーモア'}},
                {key: {en: 'Hobbies', ja: '趣味'}, value: {en: 'Videogames, Anime, Duolingo', ja: 'ゲーム、アニメ、Duolingo'}},
            ]},
            {id: 'status', name: {en: 'Status', ja: 'ステータス'}, fields: [
                {key: {en: 'hasGirlfriend', ja: '彼女あり'}, value: 'True;'},
                {key: {en: 'isWorking', ja: '仕事中'}, value: 'True;'},
                {key: {en: 'isKazakh', ja: 'カザフ人'}, value: 'True;'},
                {key: {en: 'isSniperMonkey', ja: 'スナイパーモンキー'}, value: 'True;'},
            ]},
            {id: 'favourites', name: {en: 'Favourites', ja: 'お気に入り'}, fields: [
                {key: {en: 'Music', ja: '音楽'}, value: {en: 'Zemfira', ja: 'ゼムフィーラ'}},
                {key: {en: 'Games', ja: 'ゲーム'}, value: {en: 'The Witcher 3, Dota 2, Cyberpunk 2077, Deltarune', ja: 'ウィッチャー3、Dota 2、サイバーパンク2077、DELTARUNE'}},
                {key: {en: 'Anime', ja: 'アニメ'}, value: {en: 'You\'re Under Arrest, Evangelion, Great Teacher Onizuka', ja: '逮捕しちゃうぞ、エヴァンゲリオン、GTO'}},
            ]},
            {id: 'languages', name: {en: 'Language-Knowing', ja: '言語'}, fields: [
                {key: {en: 'English', ja: '英語'}, value: 'C1'},
                {key: {en: 'Slovak & Japanese', ja: 'スロバキア語・日本語'}, value: 'B1 & N4'},
                {key: {en: 'Kazakh & Russian', ja: 'カザフ語・ロシア語'}, value: {en: 'Native', ja: '母語'}},
            ]},
        ]
    },
    actions: {
        // The most recently updated title from "Watching" on Shikimori
        async loadWatching() {
            try {
                const url = `https://shikimori.io/api/users/${config.SHIKIMORI_USER}/anime_rates?status=watching&limit=50`
                const response = await fetch(url)
                if (!response.ok) return
                const rates = await response.json()
                const [last] = rates
                    .filter(rate => rate.episodes > 0)
                    .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
                if (!last) return
                this.watchingSource = 'Shikimori'
                if (last.anime.name.startsWith(config.NOW.watching.en)) return
                const name = last.anime.name.split(': ')[0]
                this.watching = name
                const details = await fetch(`https://shikimori.io/api/animes/${last.anime.id}`)
                const japanese = details.ok ? (await details.json()).japanese?.[0] : null
                if (japanese) this.watching = {en: name, ja: japanese}
            } catch { /* keep the default */ }
        }
    }
})

export default useInfoStore
