<script setup lang="ts">
definePageMeta({
  title: 'Posts',
  middleware: ['sanctum:auth'],
  layout: 'default',
})

const store = usePostStore()
const { fetchItems } = useDatatable({
  fetchFn: store.getItems(),
})

const search = ref()
const headers = [
  { title: 'Title', key: 'title' },
  { title: 'Slug', key: 'slug' },
  { title: 'Thumbnail', key: 'thumbnail' },
  { title: 'Status', key: 'status' },
  { title: 'Created At', key: 'created_at' },
  { title: '', key: 'action', sortable: false, align: 'end' as const },
]

store.pagination.items_per_page = 20

onMounted(async () => {
  fetchItems()
})
</script>

<template>
  <div>
    <VCard class="glass products-panel" flat>
      <VDataTable
        :headers
        height="calc(100vh - 294px)"
        fixed-header
        hover
        class="bg-transparent"
        :header-props="{ class: 'glass-th' }"
        :items="store.items"
        :items-length="store.pagination.items_length"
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
            <VBtn
              color="primary"
              prepend-icon="mdi-plus"
              variant="flat"
              height="40"
            >
              Add for production
            </VBtn>
          </VToolbar>
          <VDivider :opacity="0.2" />
        </template>
        <template #item.action="{ item }">
          <VBtn
            icon="mdi-pencil"
            variant="text"
            size="small"
            :aria-label="`Edit ${item.id}`"
          />
          <VBtn
            icon="mdi-delete"
            variant="text"
            size="small"
            color="red-lighten-2"
            :aria-label="`Delete ${item.id}`"
          />
        </template>
      </VDataTable>
    </VCard>
  </div>
</template>
