function myArrayFunction() {    

    const myArr = [];
    myArr[0] = 10,
    myArr[1] = 100,
    myArr[2] = 1000,

    document.getElementById("lblRes").innerHTML = "Array : " + myArr + "<hr>";
    document.getElementById("lblRes").innerHTML += "myArr.concat([20,30,40]) : " + myArr.concat([20,30,40]) + "<hr>";
    document.getElementById("lblRes").innerHTML += "Array : " + myArr + "<hr>";
    document.getElementById("lblRes").innerHTML += "myArr.length : " + myArr.length + "<hr>";
    document.getElementById("lblRes").innerHTML += "myArr.reverse() : " + myArr.reverse() + "<hr>";
    document.getElementById("lblRes").innerHTML += "myArr.push([5000]) : " + myArr.push([5000]) + "<hr>";
    document.getElementById("lblRes").innerHTML += "Array : " + myArr + "<hr>";
    document.getElementById("lblRes").innerHTML += "myArr.pop() : " + myArr.pop() + "<hr>";
    document.getElementById("lblRes").innerHTML += "Array : " + myArr + "<hr>";
    document.getElementById("lblRes").innerHTML += "myArr.shift() : " + myArr.shift() + "<hr>";
    document.getElementById("lblRes").innerHTML += "Array : " + myArr + "<hr>";
    myArr[2] = 1;
    myArr[3] = 0.5;
    document.getElementById("lblRes").innerHTML += "Array : " + myArr + "<hr>";
    document.getElementById("lblRes").innerHTML += "myArr.slice(2,4) : " + myArr.slice(2,4) + "<hr>";
    document.getElementById("lblRes").innerHTML += "Array : " + myArr + "<hr>";
    document.getElementById("lblRes").innerHTML += "myArr.splice(0,2) : " + myArr.splice(0,2) + "<hr>";
    document.getElementById("lblRes").innerHTML += "Array : " + myArr + "<hr>";
    
    
}