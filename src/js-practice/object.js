let user = {
    name: "Tom",
    age: 20,
    email: "Top@gmail.com"
};

console.log(user.email);

user.email = "hahaha@gmail.com";

console.log(user.email);
console.log(`loop in object`);

for (let key in user) {
    console.log(`Key named: ${key} value ${user[key]}`)
}