let arr = [10, 20, 30, 40];

arr.push(50);
arr.unshift(5);

console.log(`Now the array is ${arr}`);

console.log(`For loop`)
for (let i = 0; i < arr.length; i++) {
    console.log(`Element #${i} is ${arr[i]}`);
}

console.log(`For each`)
for (let num of arr) {
    console.log(num);
}