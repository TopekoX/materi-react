# Optimistic Update

Memperbarui tampilan lebih dulu sebelum server membalas, lalu mengembalikannya jika gagal.


```jsx
useMutation({
  mutationFn: updateEvent,
  onMutate: async ({ id, event }) => {
    await queryClient.cancelQueries({ queryKey: ['events', id] });
    const previous = queryClient.getQueryData(['events', id]);
    queryClient.setQueryData(['events', id], event);
    return { previous };
  },
  onError: (_e, { id }, ctx) => queryClient.setQueryData(['events', id], ctx.previous),
  onSettled: () => queryClient.invalidateQueries({ queryKey: ['events'] }),
});
```
