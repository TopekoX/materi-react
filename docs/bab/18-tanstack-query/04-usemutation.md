# `useMutation`

`useMutation` dipakai untuk mengubah data di server (tambah, ubah, hapus) dan memperbarui tampilan sesudahnya.


```jsx
import { useMutation } from '@tanstack/react-query';

const { mutate, isPending, isError, error } = useMutation({
  mutationFn: createNewEvent,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['events'] });
    navigate('/events');
  },
});

function handleSubmit(formData) {
  mutate({ event: formData });
}
```

**Penjelasan:** mutasi dipakai untuk mengubah data (POST/PUT/DELETE). `invalidateQueries` menandai cache `events` usang sehingga diambil ulang.
