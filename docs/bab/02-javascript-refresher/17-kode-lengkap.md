# Kode Lengkap

> **Sesuai video:** Section 2 · seluruh contoh kode dari lecture 13–30

## Pengantar

Halaman ini mengumpulkan semua kode contoh Bab 2 dalam satu tempat. Kode dijalankan oleh demo di `source/src/demos/bab02` (buka `/?demo=bab02&topic=<nama>`) dan halaman statis di `source/public/bab02`. Setiap blok di bawah **sama persis** dengan yang dijalankan demo, sehingga outputnya bisa kamu cocokkan.

## Berkas modul (import & export)

```js
// util.js
export let apiKey = 'abc123xyz';
export const abc = 'Ini nilai abc';

export default 'Nilai default dari util.js';

// app.js (cuplikan yang dijalankan demo)
import defaultValue, { apiKey, abc as content } from './util.js';
import * as util from './util.js';

console.log(apiKey);
console.log(content);
console.log(defaultValue);
console.log(util.apiKey, util.abc, util.default);
```

Output: `abc123xyz`, `Ini nilai abc`, `Nilai default dari util.js`, lalu `abc123xyz Ini nilai abc Nilai default dari util.js`.

![import dan export](../../assets/img/bab02-import-export.png)

## Halaman web dengan type="module"

```html
<script type="module" src="app.js"></script>
```

```js
// util.js
export let apiKey = 'abc123xyz';
// app.js
import { apiKey } from './util.js';
document.getElementById('judul').textContent = 'apiKey dari util.js = ' + apiKey;
```

![Halaman yang diisi oleh app.js](../../assets/img/bab02-halaman.png)

## Variabel & Nilai

```js
console.log('Hello world');

let userMessage = 'Hello world!';
console.log(userMessage);
console.log(userMessage);

const fixedMessage = 'Tidak boleh diganti';
try {
  fixedMessage = 'Mencoba mengganti';
} catch (error) {
  console.log('Error:', error.message);
}

userMessage = 'Nilai baru dengan let';
console.log(userMessage);
```

![Variabel & Nilai](../../assets/img/bab02-variabel.png)

## Operator

```js
console.log(10 / 5);
console.log('hello' + 'world');
console.log(10 === 5);
console.log(10 === 10);
console.log(10 > 5, 10 <= 5);

if (10 === 10) {
  console.log('Kondisi terpenuhi');
}
```

![Operator](../../assets/img/bab02-operator.png)

## Fungsi & Parameter

```js
function greet() {
  console.log('Hello!');
}
greet();
greet();

function greetUser(userName, message = 'Hello!') {
  console.log(userName);
  console.log(message);
}
greetUser('Max');
greetUser('Manuel', 'Hello, what\'s up?');

function createGreeting(userName, message = 'Hello!') {
  return 'Hi, I am ' + userName + '. ' + message;
}
const greeting1 = createGreeting('Max');
const greeting2 = createGreeting('Manuel', 'Hello, what\'s up?');
console.log(greeting1);
console.log(greeting2);
```

![Fungsi & Parameter](../../assets/img/bab02-fungsi.png)

## Arrow Function

```js
const createGreeting = (userName, message) => {
  return 'Hi, I am ' + userName + '. ' + message;
};
console.log(createGreeting('Max', 'Hello!'));

// Bentuk singkat
const greetShort = (userName, message) => 'Hi, I am ' + userName + '. ' + message;
const double = n => n * 2;
const createUser = (name) => ({ name: name, active: true });

console.log(greetShort('Manuel', 'Hello!'));
console.log(double(4));
console.log(createUser('Max'));
```

![Arrow Function](../../assets/img/bab02-arrow.png)

## Objek & Class

```js
const user = {
  name: 'Max',
  age: 34,
  greet() {
    console.log('Hello!');
    console.log(this.age);
  },
};
console.log(user);
console.log(user.name);
user.greet();

class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  greet() {
    console.log('Hi!');
  }
}
const user1 = new User('Manuel', 35);
console.log(user1);
user1.greet();
```

![Objek & Class](../../assets/img/bab02-objek.png)

## Array & Method map()

```js
const hobbies = ['Sports', 'Cooking', 'Reading'];
console.log(hobbies[0]);

hobbies.push('Working');
console.log(hobbies);

const index = hobbies.findIndex((item) => item === 'Sports');
console.log(index);

const editedHobbies = hobbies.map((item) => item + '!');
console.log(editedHobbies);

const objectHobbies = hobbies.map((item) => ({ text: item }));
console.log(objectHobbies);
```

![Array & Method map()](../../assets/img/bab02-array.png)

## Destructuring

```js
const userNameData = ['Max', 'Schwarzmuller'];
const [firstName, lastName] = userNameData;
console.log(firstName);
console.log(lastName);

const user = { name: 'Max', age: 34 };
const { name: userName, age } = user;
console.log(userName);
console.log(age);
```

![Destructuring](../../assets/img/bab02-destructuring.png)

## Spread Operator

```js
const hobbies = ['Sports', 'Cooking'];
const newHobbies = ['Reading'];

const nested = [hobbies, newHobbies];
const mergedHobbies = [...hobbies, ...newHobbies];
console.log(nested);
console.log(mergedHobbies);

const user = { name: 'Max', age: 34 };
const extendedUser = {
  isAdmin: true,
  ...user,
};
console.log(extendedUser);
```

![Spread Operator](../../assets/img/bab02-spread.png)

## Control Structures

```js
const password = 'Hello'; // di video: prompt('Your password:')

if (password === 'Hello') {
  console.log('Hello works!');
} else if (password === 'hello') {
  console.log('Hello with lowercase h works!');
} else {
  console.log('Access not granted.');
}

const hobbies = ['Sports', 'Cooking'];
for (const hobby of hobbies) {
  console.log(hobby);
}
```

![Control Structures](../../assets/img/bab02-control.png)

## Fungsi sebagai Nilai

```js
function handleTimeout() {
  console.log('Timed out');
}
const handleTimeout2 = () => {
  console.log('Timed out ... again');
};

setTimeout(handleTimeout, 2000);   // tanpa tanda kurung
setTimeout(handleTimeout2, 3000);
setTimeout(() => {
  console.log('Timed out (anonymous)');
}, 4000);

function greeter(greetFn) {
  greetFn();
}
greeter(() => console.log('Hi'));
```

![Fungsi sebagai Nilai](../../assets/img/bab02-fungsi-nilai.png)

## Fungsi di Dalam Fungsi

```js
function init() {
  function greet() {
    console.log('Hi');
  }
  greet();
}
init();
```

![Fungsi di Dalam Fungsi](../../assets/img/bab02-nested.png)

## Reference vs Primitive

```js
let userMessage = 'Hello';
const concatenated = userMessage.concat(' World');
console.log(userMessage);
console.log(concatenated);

const hobbies = ['Sports', 'Cooking'];
hobbies.push('Working');
console.log(hobbies);

try {
  hobbies = ['Baru'];
} catch (error) {
  console.log('Error:', error.message);
}
```

![Reference vs Primitive](../../assets/img/bab02-reference.png)

## Manipulasi DOM (cara klasik)

```js
document.getElementById('hapus').addEventListener('click', () => {
  document.querySelector('ul').remove();
});
```

![Sebelum](../../assets/img/bab02-dom-sebelum.png)

![Sesudah](../../assets/img/bab02-dom-sesudah.png)

## Ringkasan bab

Bab ini menyegarkan JavaScript yang dibutuhkan untuk React, mengikuti urutan Section 2 di video: JavaScript di halaman web, build process, `import`/`export`, variabel dan konstanta, operator, fungsi, arrow function, objek dan class, array (`push`, `findIndex`, `map`), destructuring, spread, control structures, DOM, fungsi sebagai nilai, fungsi di dalam fungsi, serta referensi vs primitif.
