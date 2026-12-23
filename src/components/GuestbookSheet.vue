<template>
    <!-- Hidden where there is no server behind the page -->
    <SheetWrapper icon="guestbook" v-if="available" :label="language.t({en: 'Guestbook', ja: 'ゲストブック'})" @open="openedAt = Date.now()">
        <button class="hello" :disabled="saidHello || sayingHello" @click="sayHello">
            {{ saidHello ? language.t({en: 'Hi to you too!', ja: 'こんにちは！'}) : language.t({en: 'Say hi', ja: 'あいさつする'}) }}
            <span v-if="hello">{{ hello }}</span>
        </button>

        <ul v-if="entries.length" class="entries">
            <li v-for="entry in entries" :key="entry.id">
                <b>{{ entry.name }}</b><time>{{ entry.date }}</time>
                <p>{{ entry.text }}</p>
            </li>
        </ul>
        <p v-else class="empty">{{ language.t({en: 'No messages yet. Yours can be the first.', ja: 'まだメッセージがありません。最初の一言をどうぞ。'}) }}</p>

        <p v-if="status === 'sent'" class="sent" role="status">{{ language.t({en: 'Thank you! Your message will appear once Askhat has read it.', ja: 'ありがとう！アスハトが読んだあとに表示されます。'}) }}</p>
        <form v-else @submit.prevent="send">
            <input v-model="name" required maxlength="40" autocomplete="off" :placeholder="language.t({en: 'Name', ja: '名前'})" :aria-label="language.t({en: 'Name', ja: '名前'})">
            <textarea v-model="text" required maxlength="200" rows="3" :placeholder="language.t({en: 'A few words', ja: 'ひとこと'})" :aria-label="language.t({en: 'A few words', ja: 'ひとこと'})"></textarea>
            <input v-model="website" class="extra" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
            <p v-if="ERRORS[status]" class="error" role="alert">{{ language.t(ERRORS[status]) }}</p>
            <button type="submit" :disabled="status === 'sending'">{{ language.t({en: 'Send', ja: '送る'}) }}</button>
        </form>
    </SheetWrapper>
</template>

<script setup>
import { ref } from 'vue';
import SheetWrapper from './layouts/SheetWrapper.vue';
import useLanguageStore from '../stores/LanguageStore';

const ERRORS = {
    empty: {en: 'Please fill in both fields.', ja: '名前とひとことを入力してください。'},
    long: {en: 'That is a little too long.', ja: '少し長すぎます。'},
    link: {en: 'Links are not allowed here.', ja: 'リンクは使えません。'},
    often: {en: 'Too many messages right now. Please try later.', ja: '少し時間をおいてからお試しください。'},
    failed: {en: 'It was not sent. Please try later.', ja: '送信できませんでした。後でもう一度お試しください。'},
}

const language = useLanguageStore()
const available = ref(false)
const entries = ref([])
const hello = ref(0)

const readFlag = () => {
    try {
        return localStorage.getItem('hello') === '1'
    } catch {
        return false
    }
}
const saidHello = ref(readFlag())
const sayingHello = ref(false)

const name = ref('')
const text = ref('')
const website = ref('')
const status = ref('')
const openedAt = ref(0)

const load = async () => {
    try {
        const response = await fetch('/api/guestbook')
        if (!response.ok) return
        const data = await response.json()
        entries.value = data.entries
        hello.value = data.hello
        available.value = true
    } catch { /* the page works without it */ }
}
load()

const post = async (url, body) => {
    const response = await fetch(url, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(body),
    })
    const data = await response.json()
    if (!response.ok) throw new Error(data.error)
    return data
}

const sayHello = async () => {
    sayingHello.value = true
    try {
        hello.value = (await post('/api/hello', {})).hello
        saidHello.value = true
        localStorage.setItem('hello', '1')
    } catch { /* the button stays, they can press it again */ }
    sayingHello.value = false
}

const send = async () => {
    status.value = 'sending'
    try {
        await post('/api/guestbook', {name: name.value, text: text.value, website: website.value, spent: Date.now() - openedAt.value})
        status.value = 'sent'
    } catch (error) {
        status.value = ERRORS[error.message] ? error.message : 'failed'
    }
}
</script>

<style lang="scss" scoped>
.hello {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 10px;
	width: 100%;
	height: 48px;
	border-radius: 14px;
	background: var(--soft);
	color: inherit;
	font-size: 16px;
	font-weight: 700;
	& span {
		color: var(--accent);
	}
	&:disabled {
		cursor: default;
	}
}

.entries {
	margin: 18px 0 0;
	& li {
		padding: 12px 0;
		border-bottom: 1px solid var(--soft);
		overflow-wrap: anywhere;
	}
	& time {
		margin-left: 8px;
		font-size: 13px;
		opacity: .55;
	}
	& p {
		margin-top: 2px;
	}
}

.empty, .sent {
	margin: 18px 0 0;
	opacity: .75;
}

.sent {
	opacity: 1;
	color: var(--accent);
	font-weight: 700;
}

form {
	position: relative;
	display: flex;
	flex-direction: column;
	gap: 10px;
	margin-top: 18px;
	& input, & textarea {
		width: 100%;
		padding: 12px 14px;
		border: 1px solid transparent;
		border-radius: 12px;
		background: var(--soft);
		color: inherit;
		// Below 16px an iPhone zooms the page in
		font-size: 16px;
		resize: none;
		&:focus {
			border-color: var(--accent);
		}
	}
	& button {
		height: 48px;
		border-radius: 14px;
		background: var(--accent);
		color: #fff;
		font-size: 16px;
		font-weight: 700;
		&:disabled {
			opacity: .6;
		}
	}
}

.extra {
	position: absolute;
	left: -9999px;
}

.error {
	color: #d3324b;
}
</style>
