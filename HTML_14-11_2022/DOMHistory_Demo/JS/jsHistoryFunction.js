function funBackward() {
    window.history.back()
}
function funForward() {
    window.history.forward()
}
function funGo() {
    var x = prompt("Enter Page No");
    if(Number(x) != 0)
        window.history.go(-(x))
    else window.history.go(0)
}
