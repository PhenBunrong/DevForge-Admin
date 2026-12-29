export function useCategory() {
  const search = ref('')
  const headers = [
    { title: 'Name', key: 'name' },
    { title: 'Status', key: 'status' },
    { title: 'Created At', key: 'created_at' },
    { title: '', key: 'action', sortable: false, align: 'end' as const },
  ]

  return {
    search,
    headers,
  }
}
