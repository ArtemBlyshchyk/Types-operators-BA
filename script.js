// ==================FIRST PART TASKS=======================
// 1. Виконай додавання 0, 1 і 0, 2 добийся математично правильної відповіді.
console.log(Number((0.1 + 0.2).toFixed(1)));

// 2. Виконай додавання рядка "1" і цифри 2 (обидві операнди повинні бути в змінних), добийся математично правильної відповіді.
let a = "1",
  b = 2;

console.log(Number(a) + b);
// console.log(+a + b);

// 3. Користувач вказує обсяг флешки в Гб. Програма повинна порахувати скільки файлів розміром в 820 Мб поміщається на флешку.
// let flashDriveCapacity = Number(
//   prompt("Enter the capacity (Gb) of the flash drive!"),
// );

// const fileSize = 820;

// console.log(
//   "Your flash drive includes: " +
//     Math.floor((flashDriveCapacity * 1024) / fileSize) +
//     " files",
// );

// console.log(
//   `Your flash drive includes: ${Math.floor((flashDriveCapacity * 1024) / fileSize)} files`,
// );

// ==================SECOND PART TASKS=======================
/*
4. Користувач вводить суму грошей в гаманці і ціну однієї шоколадки.Програма виводить скільки шоколадок може купити користувач і скільки здачі у нього залишиться.
*/
// const budget = Number(prompt("Enter the amount of money in your wallet!"));
// const priceChocolate = Number(prompt("Enter the price of the chocolate!"));

// const chocolates = Math.floor(budget / priceChocolate);

// const change = budget % priceChocolate;

// console.log(
//   `You can buy ${chocolates} chocolates and you will have ${change} money left`,
// );

/*
5. Запитай у користувача тризначне число і виведи його задом наперед. Для вирішення завдання тобі знадобиться оператор % (залишок від ділення).
*/

// const number = Number(prompt("Enter any three digit number!"));

// const firstDigit = Math.floor(number / 100);
// const secondDigit = Math.floor((number % 100) / 10);
// const thirdDigit = number % 10;

// console.log(`${thirdDigit}${secondDigit}${firstDigit}`);

// SECOND VARIANT
// const reversed =
//   (number % 10) * 100 +
//   Math.floor((number % 100) / 10) * 10 +
//   Math.floor(number / 100);

// console.log(reversed);

// ==================THIRD PART TASKS=======================
/*
6. Користувач вводить суму вкладу в банк на 2 місяці, з процентною ставкою депозиту 5% річних. Вивести суму нарахованих відсотків.
*/
// const deposit = Number(prompt("Enter deposit amont (UAH)!"));
// const annualRate = 5; //5%
// const month = 2;
// const interest = (((deposit * annualRate) / 100) * 2) / 12;

// console.log(`Accrued interest for 2 month: ${interest.toFixed(2)} UAH!`);

/*
7. Що повернуть вирази:
 2 && 0 && 3
 2 || 0 || 3
2 && 0 || 3
*/

2 && 0 && 3; // 0

2 || 0 || 3; // 2

(2 && 0) || 3; // 3
