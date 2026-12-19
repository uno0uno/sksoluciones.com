<script setup>
defineProps({
    width: {
        type: String,
        default: '180'
    },
    height: {
        type: String,
        default: '45'
    }
});
</script>

<template>
  <div class="aspect-[16/10] w-full max-w-[6rem] md:max-w-[180px]">
    <img
      class="object-contain w-full h-full"
      src="/images/logo-sk.svg"
      alt="SK Soluciones"
    />
  </div>
</template>