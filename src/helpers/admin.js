import { ref } from 'vue';

// Requests of the owner's page: one at a time, with a message when something fails
export default () => {
    const busy = ref(false)
    const message = ref('')

    const call = async (url, options) => {
        busy.value = true
        message.value = ''
        try {
            const response = await fetch(url, options)
            if (response.status === 409) {
                message.value = 'Здесь уже 60 штук, сначала удали что-нибудь.'
                return null
            }
            if (!response.ok) throw new Error(response.status)
            return await response.json()
        } catch {
            message.value = 'Не получилось, попробуй ещё раз.'
            return null
        } finally {
            busy.value = false
        }
    }

    const post = (url, body) => call(url, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)})

    return { busy, message, call, post }
}
