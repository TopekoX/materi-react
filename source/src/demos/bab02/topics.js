import * as util from './utils.js';
import defaultValue, { apiKey, abc as content } from './utils.js';

// Setiap topik: kode yang ditampilkan = kode yang dijalankan (kecuali import/export).
export const TOPICS = {
  'variabel': { title: 'Variabel & Nilai', code: `console.log('Hello world');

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
console.log(userMessage);` },
  'operator': { title: 'Operator', code: `console.log(10 / 5);
console.log('hello' + 'world');
console.log(10 === 5);
console.log(10 === 10);
console.log(10 > 5, 10 <= 5);

if (10 === 10) {
  console.log('Kondisi terpenuhi');
}` },
  'fungsi': { title: 'Fungsi & Parameter', code: `function greet() {
  console.log('Hello!');
}
greet();
greet();

function greetUser(userName, message = 'Hello!') {
  console.log(userName);
  console.log(message);
}
greetUser('Max');
greetUser('Manuel', 'Hello, what\\'s up?');

function createGreeting(userName, message = 'Hello!') {
  return 'Hi, I am ' + userName + '. ' + message;
}
const greeting1 = createGreeting('Max');
const greeting2 = createGreeting('Manuel', 'Hello, what\\'s up?');
console.log(greeting1);
console.log(greeting2);` },
  'arrow': { title: 'Arrow Function', code: `const createGreeting = (userName, message) => {
  return 'Hi, I am ' + userName + '. ' + message;
};
console.log(createGreeting('Max', 'Hello!'));

// Bentuk singkat
const greetShort = (userName, message) => 'Hi, I am ' + userName + '. ' + message;
const double = n => n * 2;
const createUser = (name) => ({ name: name, active: true });

console.log(greetShort('Manuel', 'Hello!'));
console.log(double(4));
console.log(createUser('Max'));` },
  'objek': { title: 'Objek & Class', code: `const user = {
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
user1.greet();` },
  'array': { title: 'Array & Method map()', code: `const hobbies = ['Sports', 'Cooking', 'Reading'];
console.log(hobbies[0]);

hobbies.push('Working');
console.log(hobbies);

const index = hobbies.findIndex((item) => item === 'Sports');
console.log(index);

const editedHobbies = hobbies.map((item) => item + '!');
console.log(editedHobbies);

const objectHobbies = hobbies.map((item) => ({ text: item }));
console.log(objectHobbies);` },
  'destructuring': { title: 'Destructuring', code: `const userNameData = ['Max', 'Schwarzmuller'];
const [firstName, lastName] = userNameData;
console.log(firstName);
console.log(lastName);

const user = { name: 'Max', age: 34 };
const { name: userName, age } = user;
console.log(userName);
console.log(age);` },
  'spread': { title: 'Spread Operator', code: `const hobbies = ['Sports', 'Cooking'];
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
console.log(extendedUser);` },
  'control': { title: 'Control Structures', code: `const password = 'Hello'; // di video: prompt('Your password:')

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
}` },
  'fungsi-nilai': { title: 'Fungsi sebagai Nilai', code: `function handleTimeout() {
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
greeter(() => console.log('Hi'));` },
  'nested': { title: 'Fungsi di Dalam Fungsi', code: `function init() {
  function greet() {
    console.log('Hi');
  }
  greet();
}
init();` },
  'reference': { title: 'Reference vs Primitive', code: `let userMessage = 'Hello';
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
}` },
};

export function runTopic(id) {
  const lines = [];
  const fakeConsole = { log: (...args) => lines.push(args) };
  if (id === 'import-export') {
    lines.push([apiKey]);
    lines.push([content]);
    lines.push([defaultValue]);
    lines.push([util.apiKey, util.abc, util.default]);
    return lines;
  }
  // setTimeout palsu: menjalankan callback langsung dan mencatat jedanya
  const fakeSetTimeout = (fn, ms) => { lines.push([`(setelah ${ms} ms)`]); fn(); };
  new Function('console', 'setTimeout', TOPICS[id].code)(fakeConsole, fakeSetTimeout);
  return lines;
}

export const IMPORT_CODE = `// util.js
export let apiKey = 'abc123xyz';
export const abc = 'Ini nilai abc';
export default 'Nilai default dari util.js';

// app.js
import defaultValue, { apiKey, abc as content } from './util.js';
import * as util from './util.js';

console.log(apiKey);
console.log(content);
console.log(defaultValue);
console.log(util.apiKey, util.abc, util.default);`;
