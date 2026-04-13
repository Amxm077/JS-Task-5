let users = {};

for (let i = 1; i <= 10; i++) {

    let name = prompt(`Введите имя пользователя ${i} :`);
    let age = +prompt(`Введите возраст пользователя ${i} :`);

    users["user" + i] = {
        name: name,
        age: age
    };

    console.log(`Пользователь - ${i}, Имя - ${name}, Возраст - ${age}`);
}

console.log("Вся база пользователей:");
console.log(users);

console.error('Без отсылок и тут тоже =(')