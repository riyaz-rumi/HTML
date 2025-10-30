// Array-methods

// Array-method :- pop

let arr = [10, 20, 30, 40, 50]; {
    console.log(arr);
    console.log(arr.length);
    console.log("array method :- 'pop' Removes the 'Last' element of an array.");
    console.log("array before pop", arr);
    console.log("array length before pop", arr.length);
    arr.pop();
    console.log("array after pop", arr);
    console.log("array length after pop", arr.length);
}


// Array-method :- shift

let arr2 = [10, 20, 30, 40, 50]; {
    console.log(arr2);
    console.log(arr2.length);
    console.log("array method :- 'shift' Removes the 'First' element of an array.");
    console.log("array before shift", arr2);
    console.log("array length before shift", arr2.length);
    arr2.shift();
    console.log("array after shift", arr2);
    console.log("array length after shift", arr2.length);
}

// Array-method :- push

let arr3 = ["Raju", "Rohan", "Krish", "mohan", "Rajesh"]; {
    console.log(arr3);
    console.log(arr3.length);
    console.log("array method :- 'push' add / append new element at the last in an array.");
    console.log("array before push", arr3);
    console.log("array length before push", arr3.length);
    arr3.push("Nimish");
    console.log("array after push", arr3);
    console.log("array length after push", arr3.length);
}

// Array-method :- unshift
let arr4 = ["Raju", "Rohan", "Krish", "mohan", "Rajesh"]; {
    console.log(arr4);
    console.log(arr4.length);
    console.log("array method :- 'unshift' add / append / insert new element at the first in the array.");
    console.log("array before unshift", arr4);
    console.log("array length before unshift", arr4.length);
    arr4.unshift("Nimish");
    console.log("array after unshift", arr4);
    console.log("array length after unshift", arr4.length);
}

// Array-method :- sort
let arr5 = ["Raju", "Rohan", "Krish", "mohan", "Rahul"];
let arr6 = [1, 12, 54, 112, 234, 432];
console.log(arr5);
console.log(arr6);
console.log("array method :- 'sort' replace the array's elements in the ascending. e.g. [1, 11, 2, 23, 4, 45, 457, 5] or [ 'Akash', 'Bhavya', 'Rohan', 'Ziya']");
console.log("array5 before sort", arr5);
arr5.sort();
console.log("array5 after sort", arr5);
console.log("array6 before sort", arr6);
arr6.sort();
console.log("array6 after sort", arr6);

// Array conversion 
let arr7 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(arr7.sort);

/*
// Array-Iteration
let myArr = [10, 20, 30, 40, 50];
let j = 0;
console.log(myArr);
console.log("myArr length", myArr.length);
// Array-Iteration through while-loop
while (j < myArr.length) {
    console.log(myArr[j]);
    j++;
}
// Array-Iteration through do-while-loop
let myArr2 = [10, 20, 30, 40, 50];
let j2 = 0;
console.log(myArr2);
console.log("myArr2 length", myArr2.length);

do {
    console.log(myArr2[j2]);
    j++;
} while (j2 < myArr2.length);
*/