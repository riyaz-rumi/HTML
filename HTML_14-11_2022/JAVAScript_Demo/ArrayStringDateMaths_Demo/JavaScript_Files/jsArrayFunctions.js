function myArray() {
    const myArr = [];
    const myArr2 = new Array();
    myArr[0] = 10;
    myArr[1] = 20;
    myArr[2] = 30;
    myArr[3] = 40;
    myArr[4] = 80;

    for(i=0; i < myArr.length;i++)
    {
        document.getElementById("lblResult").innerHTML += "MyArr["+i+"] = "+ myArr[i].toString() + "<br/>";
    }
    myArr2.concat(myArr);
    document.getElementById("lblResult").innerHTML += "<hr>Array Function<hr>";
    document.getElementById("lblResult").innerHTML += "myArr.slice(0,3) : "+ myArr.slice(0,3) + "<hr/>";
    document.getElementById("lblResult").innerHTML += "myArr.length : "+ myArr.length + "<hr/>";    
    document.getElementById("lblResult").innerHTML += "myArr.concat([99,88,77]) : "+ myArr.concat([99,88,77]) + "<hr/>";
    document.getElementById("lblResult").innerHTML += "myArr.push([100]) : "+ myArr.push([100]) + "<hr/>";    
    for(i=0; i < myArr.length;i++)
    {
        document.getElementById("lblResult").innerHTML += "MyArr["+i+"] = "+ myArr[i].toString() + "<br/>";
    }
    document.getElementById("lblResult").innerHTML += "<hr>myArr.pop : "+ myArr.pop() + "<hr/>";
    for(i=0; i < myArr.length;i++)
    {
        document.getElementById("lblResult").innerHTML += "MyArr["+i+"] = "+ myArr[i].toString() + "<br/>";
    }    
}