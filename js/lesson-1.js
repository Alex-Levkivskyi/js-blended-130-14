// const a = alert('hello!');
// confirm("tak chy ni");
// const b = confirm('tak chy ni');
// console.log(b);
// const c = prompt('vvedy chyslo');
// console.log(c);

// const number = Number(prompt('Введи число'));
// if (number === null || number === '') {
//     console.log('Введи щось');
// }
// console.log(typeof number, number);

// const number = Number(prompt('vvedy chyslo'));
// if (number === 10) {
//     alert('virno!')
// } else if (number !== 10) {
//     alert('Ne virno!');
// }


// Завдання 2:

// У змінній min лежить випадкове число від 0 до 59.
// Визначте, в яку чверть години потрапляє
// це число (у першу, другу, третю чи четверту).
// Виведіть в alert відповідне повідомлення, наприклад:
// "10 входить в першу чверть"

// const min = Math.floor(Math.random() * 59);
// console.log(min);
// let message = '';
// if (min < 15) {
//     message = `${min} vhodyt v pershu chvertj`;
// } else if (min < 30) {
//     message = `${min} vhodyt v drugu chvertj`;
// } else if (min < 45) {
//     message = `${min} vhodyt v tretiu chvertj`;
// } else {
//     message = `${min} vhodytj v chetvertu chvertj`;
// }
// alert(message);

// Завдання 3:
// Змінна num може набувати 4 значення: '1', '2', '3' або '4'
// (запитуй це значення у користувача через prompt).
// Якщо вона має значення '1', то у змінну result запишіть 'зима',
// якщо має значення '2' - 'весна' і так далі.
// Розв'яжіть завдання через switch-case.
// Не забудьте про дефолтне значення, на випадок, якщо користувач
// введе в prompt щось інше. В такому випадку result має набувати значення:
// "Вибачте, але ви маєте ввести значення від 1 до 4 включно".
// Значення змінної result виведіть в консоль.

// const number = Number(prompt("Vveditj chyslo vid 1 do 4:"));
// let message = "";
// switch (number) {
//     case 1:
//         message = "zima";
//         break;
//     case 2:
//         message = "vesna";
//         break;
//     case 3:
//         message = "lito";
//         break;
//     case 4:
//         message = "osinj";
//         break;
//     default:
//         message = "Вибачте, але ви маєте ввести значення від 1 до 4 включно";
// }
// alert(message);

// Завдання 4:
// Отримуйте від користувача число (кількість хвилин) через prompt
// і виводьте у консоль рядок у форматі годин та хвилин.
// Приклад: користувач вводить в prompt '70' -> в консолі відобразиться '01:10'.
// Корисне посилання для відображення годин та хвилин у потрібному форматі ('01' замість '1'):
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/padStart#examples
// "abc".padStart(2, "0"); // "0abc"

// const number = Number(prompt('Vveditj chyslo'));
// const hours = Math.floor(number / 60);
// const minutes = number % 60;
// console.log('hours', hours);
// console.log('minutes', minutes);
// const normalizeHours = String(hours).padStart(2, '0');
// const normalizeMinutes = String(minutes).padStart(2, '0');
// console.log('${normalizeHours}:${normalizeMinutes}');

// Завдання 5:
// Напишіть код, який запитуватиме у користувача
// логін за допомогою prompt і виводить результат в консоль браузера
// Після цього додайте перевірку введеного користувачем значення:
// Якщо відвідувач вводить "Адмін",
// то prompt запитує пароль (не забудьте зберігти його у змінну для подальшої перевірки).
// Якщо нічого не ввели або натиснули Cancel,
// Вивести в alert строку "Скасовано"
// В іншому випадку вивести в alert рядок "Я вас не знаю"
// Пароль перевіряти так:
// Якщо введено пароль "Я головний",
// то вивести в alert рядок "Добрий день!",
// в іншому випадку вивести в alert рядок "Невірний пароль!"

// const login = prompt("Login:");
// console.log(login);
// if (login === 'Адмін') {
//     console.log("ok");
//     const password = prompt("Password:");
//     if (password === "Я головний") {
//         alert("Добрий день!");
//     } else {
//         alert("Невірний пароль!")
//     }
// } else if( login === null || login === ""){
//     alert("Cancel");
// } else {
//     alert("Я вас не знаю");
// }


// Завдання 6:
// Використайте цикл while, щоб вивести в console всі числа від 0 до 20 включно.

// let count = 0;
// while (count <= 20) {
//     console.log(count);
//     count += 1;
// }


// Завдання 7:
// Напишіть функцію getNumbers(min, max), що приймає 2 параметри -
// мінімальне і максимальне число відповідно.
// Напишіть цикл всередині функції, який виводить у консоль
// всі числа від max до min за спаданням.
// Окрім цього, підрахуйте суму всіх парних чисел в цьому циклі
// і поверніть її з функції.


// function getNumbers(min, max) {
//     let sum = 0;
//     for (let i = max; i >= min; i--) {
//         console.log("number", i);
//         if (i % 2 === 0) {
//             sum += i;
//         }
//     }
//     return sum;
// }
// const a = getNumbers(0, 20);
// console.log(a);


// Завдання 8:
// Напишіть функцію min(a, b), яка приймає 2 числа і повертає меньше з них.
// Потрібно додати перевірку, що функція отримує саме числа, в іншому випадку
// повертати з функції рядок - 'Not a number!'.

// function min(a, b) {
//     if (typeof a !== 'number' || typeof b !== 'number') {
//         return 'Not a number!';
//     }
//     // if (a < b) {1
//     //     return a;1
//     // } else {1
//     //     return b;1
//     // }1
//     // return a < b ? a : b;2
//     // return Math.min(a, b);3
// }
// console.log(min(10, 50));

// Завдання 9:
// Напишіть функцію isAdult(age), яка  приймає число - вік користувача і повертає true,
// якщо параметр age більше чи дорівнює 18.
// В іншому випадку вона запитує підтвердження через confirm
// і повертає його результат (true/false).

// function isAdult(age) {
//     // if (age >= 18) {1
//     //     return true;1
//     // } else {1
//     //     return confirm("Pidtverditj vik");1
//     // }1
//     // return age >= 18 ? true : confirm("Pidtverditj vik");2
//     return age >= 18 || confirm("Pidtverditj vik");
// }
// const a = isAdult(17);
// console.log(a);

// Завдання 10:
// Напишіть функцію fizzBuzz(num), яка приймає число і перевіряє кожне число від 1 до num:
// Якщо число ділитися  без остачі на 3 - виводить в консоль 'fizz',
// якщо ділиться  без остачі на 5 - виводить в консоль 'buzz',
// якщо ділиться  без остачі і на 3, і на 5 - виводить в консоль 'fizzbuzz'.

// function fizzBuzz(num) {
//     for (let i = 1; i <= num; i++) {
//         if (i % 3 === 0 && i % 5 === 0) {
//             console.log('fizzBuzz', i);
//         } else if (i % 3 === 0) {
//             console.log('fizz', i);
//         } else if (i % 5 === 0) {
//                 console.log('buzz', i);
//             }
//         }
//     }
// fizzBuzz(35);

