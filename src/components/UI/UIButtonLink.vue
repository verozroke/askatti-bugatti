<template>
    <div class="link">
        <a :href="link" target="_blank"><img :src="logoURL" alt="">{{ name }}</a>
    </div>
</template>

<script setup>

const props = defineProps({
    link: String,
    logoURL: String,
    name: String,
})


</script>

<style lang="scss" scoped>
.link {
    -webkit-tap-highlight-color: transparent; 
    animation: rise .5s cubic-bezier(.2, .8, .3, 1.2) backwards;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 14px;
    width: 100%;
    height: 48px;
    text-align: center;
    & a {
        position: relative;
        overflow: hidden;
        transition: .3s;
        font-family: 'Nunito', 'Zen Maru Gothic', sans-serif;
        &::after {
            content: '';
            position: absolute;
            top: 0;
            left: -60%;
            width: 40%;
            height: 100%;
            background: linear-gradient(100deg, transparent, rgba(255, 255, 255, .45), transparent);
            transform: skewX(-20deg);
        }
        &:hover::after {
            left: 120%;
            transition: left .6s;
        }
        &:active {
            transform: scale(.97);
        }
        width: 100%;
        height: 48px;
        // border: rgba(81, 81, 81, 0.721) 1px solid;
        // background-color: #fff;
        border-radius: 14px;
        // filter: drop-shadow(.5em .5em .5em rgba(0, 0, 0, 0.33));
        font-size: 14px;
        font-weight: 400;
        letter-spacing: .2em;
        &:hover {
            transform: translateY(-2px);
            // background-color: #77777707;
            width: 100%;
            height: 48px;
            // border: rgba(81, 81, 81, 0.721) 1px solid;
            // filter: drop-shadow(0em 0em 0em rgba(0, 0, 0, 0));
            border-radius: 14px;
        }
        // color: #000;
        &:visited {
            // color: #000;
        }
        display: flex;
        align-items: center;
        justify-content: center;
    }
    & img {
        width: 16px;
        height: 16px;
        margin: 0 0.5em 0 0;
    }
}

@keyframes rise {
    from {
        opacity: 0;
        transform: translateY(18px);
    }
}

@media (prefers-reduced-motion: reduce) {
    .link {
        animation: none;
    }
}
</style>