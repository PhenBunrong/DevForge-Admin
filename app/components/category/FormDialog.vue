<script setup lang="ts">
import type { SubmitEventPromise } from 'vuetify'
import { DEFAULT_CATEGORY_FORM } from '~/domains/category/constant'
import type { CategoryEntity } from '~/domains/category/entity'

const props = defineProps<{
  categoryId?: number
  readonly?: boolean
}>()
const emit = defineEmits<{ saved: [] }>()
const dialogSynced = defineModel<boolean>({ required: true })

const store = useCategoryStore()

const category = ref<CategoryEntity>()
const form = ref<{ name: string, status: boolean }>({ ...DEFAULT_CATEGORY_FORM })
const loading = ref(false)
const saving = ref(false)
const error = ref('')
const title = computed(() => {
  if (props.readonly) return 'Category details'
  return props.categoryId === undefined ? 'Add category' : 'Edit category'
})

const nameRules = [
  (value: string) => !!value?.trim() || 'Name is required.',
  (value: string) => Array.from(value.trim()).length >= 3 || 'Use at least 3 characters.',
  (value: string) => Array.from(value.trim()).length <= 100 || 'Use at most 100 characters.',
]

watch([dialogSynced, () => props.categoryId], async ([open, id], _, onCleanup) => {
  if (!open) return
  category.value = undefined
  error.value = ''
  form.value = { ...DEFAULT_CATEGORY_FORM }
  loading.value = id !== undefined
  if (id === undefined) return

  let cancelled = false
  onCleanup(() => {
    cancelled = true
  })
  try {
    const item = await store.getItem(id)
    if (cancelled) return
    category.value = item
    form.value = { name: item.name, status: Boolean(item.status) }
  }
  catch {
    if (!cancelled) error.value = 'Could not load this category. Close the drawer and try again.'
  }
  finally {
    if (!cancelled) loading.value = false
  }
}, { immediate: true })

async function save(event: SubmitEventPromise) {
  if (saving.value || props.readonly || loading.value) return
  saving.value = true
  error.value = ''
  try {
    if (!(await event).valid) return
    const body = { name: form.value.name.trim(), status: form.value.status }
    if (props.categoryId === undefined) {
      await store.createItem(body)
    }
    else {
      await store.updateItem(props.categoryId, body)
    }
    dialogSynced.value = false
    emit('saved')
  }
  catch {
    error.value = 'Could not save this category. Please try again.'
  }
  finally {
    saving.value = false
  }
}
</script>

<template>
  <FormDrawer
    v-model="dialogSynced"
    :title
    :readonly
    :loading
    :saving
    :error
    :disabled="categoryId !== undefined && !category"
    @submit="save"
  >
    <template #details>
      <VList v-if="category" bg-color="transparent">
        <VListItem title="ID" :subtitle="String(category.id)" />
        <VListItem title="Name">
          <div class="text-body-2 text-medium-emphasis text-break">{{ category.name }}</div>
        </VListItem>
        <VListItem title="Status" :subtitle="category.status ? 'Active' : 'Inactive'" />
        <VListItem title="Created at" :subtitle="category.created_at" />
        <VListItem title="Updated at" :subtitle="category.updated_at" />
      </VList>
    </template>
    <template #default>
      <VTextField v-model="form.name" label="Name" name="name" :rules="nameRules" required />
      <VSwitch v-model="form.status" label="Active" name="status" color="white" />
    </template>
  </FormDrawer>
</template>
