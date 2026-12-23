<template>
    <canvas ref="canvas" class="particles" aria-hidden="true"></canvas>
</template>

<script setup>
// Sunflower petals by day, neon rain by night
import { onMounted, onUnmounted, ref } from 'vue';
import { theme, reducedMotion } from '../../helpers/theme';

const canvas = ref(null)
const PETALS = ['#ffd23f', '#f7a823', '#ffe27a']
const NEON = ['#ff6f9c', '#ff9ec0', '#7fd6ff']
let frame = 0
let width = 0
let height = 0
let items = []
let last = 0

const random = (min, max) => min + Math.random() * (max - min)
const spawn = (anywhere) => ({
    x: random(0, width),
    y: anywhere ? random(0, height) : -30,
    size: random(5, 10),
    speed: random(25, 55),
    phase: random(0, Math.PI * 2),
    spin: random(-1.2, 1.2),
    angle: random(0, Math.PI * 2),
    color: Math.floor(random(0, 3)),
})

const resize = () => {
    if (!canvas.value) return
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    width = canvas.value.clientWidth
    height = canvas.value.clientHeight
    canvas.value.width = width * ratio
    canvas.value.height = height * ratio
    canvas.value.getContext('2d')?.setTransform(ratio, 0, 0, ratio, 0, 0)
    const count = Math.min(40, Math.round(width / 28))
    items = Array.from({ length: count }, () => spawn(true))
}

const draw = (now) => {
    const ctx = canvas.value?.getContext('2d')
    if (!ctx) return
    const step = Math.min((now - last) / 1000, 0.05)
    last = now
    ctx.clearRect(0, 0, width, height)
    const day = theme.value === 'light'
    items.forEach((item, index) => {
        item.phase += step
        if (day) {
            item.y += item.speed * step
            item.x += Math.sin(item.phase) * 22 * step
            item.angle += item.spin * step
            ctx.save()
            ctx.translate(item.x, item.y)
            ctx.rotate(item.angle)
            ctx.scale(1, 0.35 + 0.3 * Math.abs(Math.sin(item.phase * 1.4)))
            ctx.globalAlpha = 0.9
            ctx.fillStyle = PETALS[item.color]
            ctx.beginPath()
            ctx.ellipse(0, 0, item.size, item.size * 0.6, 0, 0, Math.PI * 2)
            ctx.fill()
            ctx.restore()
        } else {
            item.y += item.speed * 11 * step
            item.x -= item.speed * 1.6 * step
            ctx.globalAlpha = 0.45
            ctx.strokeStyle = NEON[item.color]
            ctx.lineWidth = 1.5
            ctx.beginPath()
            ctx.moveTo(item.x, item.y)
            ctx.lineTo(item.x + item.size * 0.5, item.y - item.size * 3.4)
            ctx.stroke()
        }
        if (item.y > height + 30 || item.x < -40) items[index] = spawn(false)
    })
    ctx.globalAlpha = 1
    frame = requestAnimationFrame(draw)
}

onMounted(() => {
    if (reducedMotion()) return
    resize()
    window.addEventListener('resize', resize)
    frame = requestAnimationFrame((now) => {
        last = now
        draw(now)
    })
})
onUnmounted(() => {
    cancelAnimationFrame(frame)
    window.removeEventListener('resize', resize)
})
</script>

<style lang="scss" scoped>
.particles {
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
	pointer-events: none;
}
</style>
