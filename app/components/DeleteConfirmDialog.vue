<script setup lang="ts">
defineProps<{
  modelValue: boolean
  resource: string
  itemName?: string
  loading?: boolean
  error?: boolean
}>()

const emit = defineEmits<{
  confirm: []
  cancel: []
}>()
</script>

<template>
  <VDialog :model-value="modelValue" :persistent="loading" max-width="420" @update:model-value="emit('cancel')">
    <VCard :title="`Delete ${resource}?`">
      <VCardText>
        Delete {{ itemName ? `“${itemName}”` : `this ${resource}` }}? This cannot be undone.
        <VAlert v-if="error" type="error" variant="tonal" class="mt-4">
          Could not delete this {{ resource }}. Please try again.
        </VAlert>
      </VCardText>
      <VCardActions>
        <VSpacer />
        <VBtn text="Cancel" variant="text" :disabled="loading" @click="emit('cancel')" />
        <VBtn text="Delete" color="error" variant="flat" :loading="loading" :disabled="loading" @click="emit('confirm')" />
      </VCardActions>
    </VCard>
  </VDialog>
</template>
