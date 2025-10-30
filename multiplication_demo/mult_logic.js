var a = parseInt(document.getElementById('f1').value);
var b = parseInt(document.getElementById('f2').value);
function myLoop() {
    // if(a <= b)
    // {
        for (a=1; a<=5; a++)
        {
            document.getElementById('print').innerHTML += a;
        }
    // }
}