<template>
    <section>
        <h2>Лента канала</h2>
        <p>Новые фото из {{ config.CHANNEL.handle }} появляются на сайте сами. Лишнее можно скрыть, в самом канале оно останется.</p>
        <p v-if="message" role="status">{{ message }}</p>
        <div class="grid">
            <figure v-for="photo in photos" :key="photo.id">
                <img :src="`/api/feed?image=${photo.id}`" alt="" loading="lazy" :style="{opacity: photo.hidden ? .3 : 1}">
                <div><button :disabled="busy" class="wide" :class="{quiet: !photo.hidden}" @click="toggle(photo)">{{ photo.hidden ? 'Вернуть' : 'Скрыть' }}</button></div>
            </figure>
        </div>
        <button v-if="!opened || before" :disabled="busy" class="quiet" @click="load">{{ opened ? 'Показать ещё' : 'Открыть ленту' }}</button>
    </section>
</template>

<script setup>
import { ref } from 'vue';
import config from '../params';
import useAdmin from '../helpers/admin';

const { busy, message, call, post } = useAdmin()
const photos = ref([])
const before = ref(null)
const opened = ref(false)

const load = async () => {
    const data = await call(`/api/feed${before.value ? `?before=${before.value}` : ''}`)
    if (!data) return
    photos.value.push(...data.photos)
    before.value = data.before
    opened.value = true
}

const toggle = async (photo) => {
    const data = await post('/api/feed', {id: photo.id, hidden: !photo.hidden})
    if (!data) return
    photo.hidden = data.hidden
    message.value = `${data.hidden ? 'Скрыто' : 'Возвращено'}. На сайте изменится в течение нескольких минут.`
}
</script>

<style lang="scss" scoped src="../styles/admin.scss"></style>
