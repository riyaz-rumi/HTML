
function myAdd(FV,SV) {

    document.getElementById("lblResult").innerHTML = FV + " + " + SV + " = " + (FV + SV)
        
}
function mySub(FV, SV) {

    document.getElementById("lblResult").innerHTML = FV + " - " + SV + " = " + (FV - SV)
}
function myMult(FV, SV) {

    document.getElementById("lblResult").innerHTML = FV + " X " + SV + " = " + (FV * SV)
}
function myDivi(FV, SV) {

    document.getElementById("lblResult").innerHTML = FV + " / " + SV + " = " + (FV / SV)
}

function myCalc() {

   var FV = Number(document.getElementById("txtFVal").value);
   var SV = Number(document.getElementById("txtSVal").value);

    if (document.getElementById("rdbAdd").checked) {
        myAdd(FV,SV);
    }
    else if (document.getElementById("rdbSub").checked) {
        mySub(FV, SV);
    }
    else if (document.getElementById("rdbMult").checked) {
        myMult(FV, SV);
    }
    else if (document.getElementById("rdbDiv").checked) {
        myDivi(FV, SV);
    }
    else {
        document.getElementById("lblResult").innerHTML = "Kindly Select Any One Operation";
    }
    

}