function myStringFunction() {

    var myStr = String(document.getElementById("txtName").value);

    document.getElementById("lblResult").innerHTML = "myStr.toUpperCase() : " + myStr.toUpperCase() + "<br/>";
    document.getElementById("lblResult").innerHTML += "myStr.toLowerCase() : " + myStr.toLowerCase() + "<br/>";
    document.getElementById("lblResult").innerHTML += "myStr.trim() : " + myStr.trim() + "<br/>";
    document.getElementById("lblResult").innerHTML += "myStr.bold() : " + myStr.bold() + "<br/>";
    document.getElementById("lblResult").innerHTML += "myStr.concat(' From HJD') : " + myStr.concat(" From HJD") + "<br/>";
    document.getElementById("lblResult").innerHTML += "myStr.length : " + myStr.length + "<br/>";
    document.getElementById("lblResult").innerHTML += "myStr.replace('BCA','B.C.A.') : " + myStr.replace("BCA", "B.C.A.") + "<br/>";
    document.getElementById("lblResult").innerHTML += "myStr.search(':') : " + myStr.search(":") + "<br/>";
    document.getElementById("lblResult").innerHTML += "myStr.slice(2,14) : " + myStr.slice(2, 14) + "<br/>";
    document.getElementById("lblResult").innerHTML += "myStr.substr(3,8) : " + myStr.substr(3, 8) + "<br/>";
    document.getElementById("lblResult").innerHTML += "myStr.substring(3,8) : " + myStr.substring(3, 8) + "<br/>";
    document.getElementById("lblResult").innerHTML += "myStr.split(' ',1) : " + myStr.split(" ",3) + "<br/>";
    
}