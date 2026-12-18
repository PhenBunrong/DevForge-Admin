<script setup lang="ts">
// Cookie-backed so the theme survives refresh and SSR doesn't flash
const theme = useCookie<'light' | 'dark'>('theme', { default: () => 'dark' })
const rail = ref(false)
const navItems = [
  { title: 'Dashboard', icon: 'mdi-view-dashboard', to: '/dashboard' },
  { title: 'Product', icon: 'mdi-package-variant', to: '/products' },
  { title: 'Category', icon: 'mdi-shape', to: '/categories' },
  { title: 'Inventory', icon: 'mdi-warehouse', to: '/inventories' },
  { title: 'Posts', icon: 'mdi-newspaper', to: '/posts' },
  { title: 'User', icon: 'mdi-account-group', to: '/users' },
  { title: 'Test', icon: 'mdi-test-tube', to: '/test' },
]

const crumbs = [
  { title: 'Production', to: '/', disabled: false },
  { title: 'Link 1', to: '/link-1', disabled: false },
  { title: 'Link 2', to: '/link-2', disabled: true },
]

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}
</script>

<template>
  <VApp :theme="theme" class="glass-bg">
    <VNavigationDrawer v-model:rail="rail" permanent rail-width="84" width="280">
      <VList class="pa-2">
        <VListItem
          prepend-avatar="https://randomuser.me/api/portraits/women/85.jpg"
          subtitle="sandra_a88@gmail.com"
          title="Sandra Adams"
          rounded="xl"
        />
      </VList>
      <VDivider :opacity="0.2" class="mx-4" />
      <VList density="comfortable" nav class="pa-2">
        <VListItem
          v-for="item in navItems"
          :key="item.to"
          :prepend-icon="item.icon"
          :title="item.title"
          :to="item.to"
          rounded="xl"
        />
      </VList>
    </VNavigationDrawer>
    <VAppBar color="transparent" flat>
      <VAppBarNavIcon aria-label="Toggle sidebar" @click.stop="rail = !rail" />
      <VAppBarTitle class="font-weight-medium">Title</VAppBarTitle>
      <VSpacer />
      <VBtn
        :prepend-icon="theme === 'light' ? 'mdi-weather-sunny' : 'mdi-weather-night'"
        :text="theme === 'light' ? 'Light' : 'Dark'"
        slim
        @click="toggleTheme"
      />
      <VBtn icon="mdi-magnify" aria-label="Search" />
      <VBtn icon="mdi-heart" aria-label="Favorites" />
      <VBtn icon="mdi-dots-vertical" aria-label="More" />
    </VAppBar>
    <VMain>
      <VContainer fluid class="h-100 px-3 pb-1">
        <VBreadcrumbs
          :items="crumbs"
          density="compact"
          class="rounded-pill d-inline-flex w-auto px-4 mt-2 mb-4"
        >
          <template #prepend>
            <VIcon icon="$vuetify" size="small" />
          </template>
        </VBreadcrumbs>

        <slot />
      </VContainer>
    </VMain>
  </VApp>
</template>
