<script setup>


</script>

<template>
  <div class="wrapper">
    <RouterView/>
  </div>
</template>

<style lang="scss">
@import './styles/clearStyles.scss';
@import './styles/fontStyles.scss';


.wrapper {
	margin: 0;
	padding: 0;
	min-height: 100vh;
	width: 100%;
	display: grid;
	place-items: center;
	background: #fff;
}

::view-transition-old(root),
::view-transition-new(root) {
	animation: none;
	mix-blend-mode: normal;
}

</style>
