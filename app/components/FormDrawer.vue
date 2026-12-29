<script setup lang="ts">
import type { SubmitEventPromise } from 'vuetify'

defineProps<{
  title: string
  readonly?: boolean
  loading?: boolean
  saving?: boolean
  disabled?: boolean
  error?: string
}>()

const emit = defineEmits<{ submit: [event: SubmitEventPromise] }>()
const dialogSynced = defineModel<boolean>({ required: true })
const formId = useId()
</script>

<template>
  <VNavigationDrawer
    v-model="dialogSynced"
    location="right"
    temporary
    width="440"
    :scrim="true"
    :persistent="saving"
    :touchless="saving"
  >
    <VCard flat color="transparent" class="fill-height d-flex flex-column">
      <VToolbar density="comfortable" color="transparent">
        <VBtn icon="mdi-close" aria-label="Close" variant="text" :disabled="saving" @click="dialogSynced = false" />
        <VToolbarTitle>{{ title }}</VToolbarTitle>
      </VToolbar>
      <VCardText class="flex-grow-1 overflow-y-auto pt-4">
        <VProgressLinear v-if="loading" indeterminate />
        <VAlert v-if="error" :text="error" type="error" variant="tonal" class="mb-4" />
        <slot v-if="readonly" name="details" />
        <VForm
          v-else-if="dialogSynced && !loading && !disabled"
          :id="formId"
          :disabled="saving"
          @submit.prevent="emit('submit', $event)"
        >
          <slot />
        </VForm>
      </VCardText>
      <VCardActions class="mt-auto pa-4">
        <VSpacer />
        <VBtn :text="readonly ? 'Close' : 'Cancel'" variant="text" :disabled="saving" @click="dialogSynced = false" />
        <VBtn
          v-if="!readonly"
          color="primary"
          text="Save"
          variant="flat"
          type="submit"
          :form="formId"
          :disabled="disabled || loading || saving"
          :loading="saving"
        />
      </VCardActions>
    </VCard>
  </VNavigationDrawer>
</template>
