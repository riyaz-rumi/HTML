
function myForLoop() {
    SN = document.getElementById("txtFVal").value;
    EN = document.getElementById("txtSVal").value;
    TN = document.getElementById("txtTable").value;
    document.getElementById("lblResult").innerHTML = "";
    if (SN < EN) {
        for (i = SN; i <= EN; i++) {            
            document.getElementById("lblResult").innerHTML += i + " X " + TN + " = " +  (i * TN) + "<br/>";
        }
    }
    else {
        for (i = SN; i >= EN; i--) {
            document.getElementById("lblResult").innerHTML += i + " X " + TN + " = " + (i * TN) + "<br/>";
        }
    }
}

function myWhileLoop() {
    SN = document.getElementById("txtFVal").value;
    EN = document.getElementById("txtSVal").value;
    TN = document.getElementById("txtTable").value;
    document.getElementById("lblResult").innerHTML = "";
    var i = Number(SN);
    while (i <= EN)
    {        
        document.getElementById("lblResult").innerHTML += i + " X " + TN + " = " + (i * TN) + "<br/>";
        i += 1;
    }   

}

function myDoWhileLoop() {
    SN = document.getElementById("txtFVal").value;
    EN = document.getElementById("txtSVal").value;
    TN = document.getElementById("txtTable").value;
    document.getElementById("lblResult").innerHTML = "";
    var i = Number(SN);
    do {
        document.getElementById("lblResult").innerHTML += i + " X " + TN + " = " + (i * TN) + "<br/>";
        i += 1;
    }while (i <= EN)

}