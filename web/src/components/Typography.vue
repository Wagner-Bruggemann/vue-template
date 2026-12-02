<template>
    <span>{{ $t(translationKey) }}</span>
</template>

<script setup lang="ts">
defineProps<{
    translationKey: string;
}>();
</script>