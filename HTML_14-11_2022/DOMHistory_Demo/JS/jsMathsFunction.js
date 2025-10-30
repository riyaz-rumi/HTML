function myMathsDemo() {
    var myNum = Number(document.getElementById("txtString").value);

    document.getElementById("lblRes").innerHTML = "Random = " + Math.random() + "<br>";
    document.getElementById("lblRes").innerHTML += "Ceil = " + Math.ceil(myNum) + "<br>";
    document.getElementById("lblRes").innerHTML += "Floor = " + Math.floor(myNum) + "<br>";
    document.getElementById("lblRes").innerHTML += "Round = " + Math.round(myNum) + "<br>";
    document.getElementById("lblRes").innerHTML += "Square Root = " + Math.sqrt(myNum) + "<br>";
    document.getElementById("lblRes").innerHTML += "Power = " + Math.pow(myNum, 3) + "<br>";
    document.getElementById("lblRes").innerHTML += "Max (20, 5, 300, 50, 85) = " + Math.max(20, 5, 300, 50, 85) + "<br>";
    document.getElementById("lblRes").innerHTML += "Min (20, 5, -300, 50, -85) = " + Math.min(20, 5, -300, 50, -85) + "<br>";
    
    
}