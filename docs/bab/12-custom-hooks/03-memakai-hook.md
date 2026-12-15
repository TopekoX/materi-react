# Memakai Hook

Setelah hook dibuat, begini cara memakainya di komponen. Hasilnya, komponen jauh lebih pendek dan fokus pada tampilan.


```jsx
const { isFetching, error, data: places } = useFetch(fetchAvailablePlaces, []);
```
