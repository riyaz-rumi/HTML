function myStringDemo() {
    var str = String(document.getElementById("txtString").value);
    document.getElementById("lblRes").innerHTML = "Text Length : " + str.length + "<br>";
    document.getElementById("lblRes").innerHTML += "Upper Case : " + str.toUpperCase() + "<br>";
    document.getElementById("lblRes").innerHTML += "Lower Case : " + str.toLowerCase() + "<br>";
    document.getElementById("lblRes").innerHTML += "Replace String : " + str.replace("You", "We") + "<br>";
    document.getElementById("lblRes").innerHTML += "Search String : " + str.search("You") + "<br>";
    document.getElementById("lblRes").innerHTML += "SubStr String : " + str.substr(1,8) + "<br>";
    document.getElementById("lblRes").innerHTML += "SubString String : " + str.substring(1, 8) + "<br>";
}