# Kenapa Redux?

Sebelum belajar Redux, pahami dulu masalah yang diselesaikannya dan kapan ia lebih cocok dibanding Context.


Redux adalah manajemen state **global** di satu tempat (store). Alternatif Context API; unggul pada state yang sering berubah, DevTools, dan logika kompleks.

| | Context | Redux |
|---|---|---|
| Setup | ringan | lebih banyak |
| State sering berubah | bisa boros render | efisien dengan selector |
| DevTools | tidak ada | ada (time travel) |
