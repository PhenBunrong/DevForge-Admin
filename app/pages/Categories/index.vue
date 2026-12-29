<script setup lang="ts">
import type { CategoryEntity } from '~/domains/category/entity'

definePageMeta({
  title: 'Categories',
  middleware: ['sanctum:auth'],
  layout: 'default',
})

const { search, headers } = useCategory()
const store = useCategoryStore()
const { fetchItems } = useDatatable({
  fetchFn: store.getItems,
  query: { limit: -1 },
})

const showCategoryDialog = ref<boolean>()
const categoryId = ref<number>()
const viewOnly = ref(false)
const successMessage = ref('')
const categoryToDelete = ref<CategoryEntity>()
const deleting = ref(false)
const deleteError = ref(false)

function openCategory(id?: number, readonly = false) {
  categoryId.value = id
  viewOnly.value = readonly
  showCategoryDialog.value = true
}
function onCommit() {
  successMessage.value = categoryId.value === undefined ? 'Category created.' : 'Category updated.'
  void fetchItems()
}
function closeDeleteDialog() {
  categoryToDelete.value = undefined
  deleteError.value = false
}
async function onDelete() {
  if (!categoryToDelete.value || deleting.value) return
  deleting.value = true
  deleteError.value = false
  try {
    await store.deleteItem(categoryToDelete.value.id)
    closeDeleteDialog()
    successMessage.value = 'Category deleted.'
    await fetchItems()
  }
  catch {
    deleteError.value = true
  }
  finally {
    deleting.value = false
  }
}

void fetchItems()
</script>

<template>
  <div>
    <LazyCategoryFormDialog
      v-if="showCategoryDialog !== undefined"
      v-model="showCategoryDialog"
      :category-id="categoryId"
      :readonly="viewOnly"
      @saved="onCommit"
    />
    <VSnackbar :model-value="!!successMessage" :timeout="2500" @update:model-value="successMessage = ''">
      {{ successMessage }}
    </VSnackbar>
    <DeleteConfirmDialog
      :model-value="!!categoryToDelete"
      resource="category"
      :item-name="categoryToDelete?.name"
      :loading="deleting"
      :error="deleteError"
      @cancel="closeDeleteDialog"
      @confirm="onDelete"
    />
    <VCard class="glass products-panel" flat>
      <VDataTable
        :headers
        :search
        :filter-keys="['name']"
        :items="store.items"
        :loading="store.loading"
        :items-per-page="20"
        :items-per-page-options="[10, 20, 50, 100]"
        height="calc(100vh - 294px)"
        fixed-header
        hover
        class="bg-transparent"
        :header-props="{ class: 'glass-th' }"
      >
        <template #top>
          <VToolbar color="transparent">
            <VTextField
              v-model="search"
              class="ms-2"
              density="compact"
              label="Search"
              prepend-inner-icon="mdi-magnify"
              rounded="pill"
              hide-details
              single-line
              clearable
              max-width="320"
            />
            <VSpacer />
            <VBtn color="primary" prepend-icon="mdi-plus" variant="flat" height="40" :disabled="store.loading" @click="openCategory()">
              Add category
            </VBtn>
          </VToolbar>
          <VDivider :opacity="0.2" />
        </template>
        <template #item.status="{ item }">
          <VChip
            :color="item.status ? 'green-accent-2' : 'red-lighten-2'"
            :text="item.status ? 'Active' : 'Inactive'"
            class="text-uppercase glass-chip"
            size="small"
            variant="tonal"
          />
        </template>
        <template #item.action="{ item }">
          <VBtn
            icon="mdi-eye"
            variant="text"
            size="small"
            :disabled="store.loading"
            :aria-label="`View ${item.name}`"
            @click="openCategory(item.id, true)"
          />
          <VBtn
            icon="mdi-pencil"
            variant="text"
            size="small"
            :disabled="store.loading"
            :aria-label="`Edit ${item.name}`"
            @click="openCategory(item.id)"
          />
          <VBtn
            icon="mdi-delete"
            variant="text"
            size="small"
            color="red-lighten-2"
            :disabled="store.loading"
            :aria-label="`Delete ${item.name}`"
            @click="categoryToDelete = item"
          />
        </template>
      </VDataTable>
    </VCard>
  </div>
</template>
