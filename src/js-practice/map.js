let myMap = new Map();

myMap.set("name", "Top");
myMap.set(1, "One");
myMap.set(true, "Yes!")

console.log(myMap.get("name"));
console.log(myMap.get(1));
console.log(myMap.get(true));

console.log(myMap.has("name"));

myMap.delete(1);
console.log(myMap.get(1));

console.log(myMap.size);

console.log('loop map');
for (let [key, value] of myMap) {
    console.log(`Key ${key} is valued ${value}`);
}