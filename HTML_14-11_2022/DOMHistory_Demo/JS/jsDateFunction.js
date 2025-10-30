function myDateDemo() {    

    //var str = new Date(document.getElementById("txtDate").value);
    var str = new Date();

    document.getElementById("lblRes").innerHTML = "getFullYear() : " + str.getFullYear() + "<br />";
    document.getElementById("lblRes").innerHTML += "getMonth() : " + Number(str.getMonth() + 1) + "<br />";
    document.getElementById("lblRes").innerHTML += "getDay() : " + str.getDay() + "<br />";
    document.getElementById("lblRes").innerHTML += "getDate() : " + str.getDate() + "<br />";
    document.getElementById("lblRes").innerHTML += "getHours() : " + str.getHours() + "<br />";
    document.getElementById("lblRes").innerHTML += "getMinutes() : " + str.getMinutes() + "<br />";
    document.getElementById("lblRes").innerHTML += "getSeconds() : " + str.getSeconds() + "<br />";
    document.getElementById("lblRes").innerHTML += "getMilliseconds() : " + str.getMilliseconds() + "<br />";   
    
    
}