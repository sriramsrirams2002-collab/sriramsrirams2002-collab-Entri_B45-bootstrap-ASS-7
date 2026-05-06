//Add
function add(){
    let inp1=parseInt(document.getElementById("val1").value);
    let inp2=parseInt(document.getElementById("val2").value);

   
    const total= inp1+inp2;

    return document.getElementById("res").innerText ="Addition is : " +total;
    
}

//Sub
function sub(){
    let inp1=parseInt(document.getElementById("val1").value);
    let inp2=parseInt(document.getElementById("val2").value);

    const total= inp1-inp2;

    return document.getElementById("res").innerText ="Subtraction is : " +total;
}

//Mul
function mul(){
    let inp1=parseInt(document.getElementById("val1").value);
    let inp2=parseInt(document.getElementById("val2").value);

    const total= inp1*inp2;

    return document.getElementById("res").innerText ="Multiplication is : " +total;
}

//Div
function divi(){
    let inp1=parseInt(document.getElementById("val1").value);
    let inp2=parseInt(document.getElementById("val2").value);

    const total= inp1/inp2;

    return document.getElementById("res").innerText ="Division is : " +total;
}

//Mod
function mod(){
    let inp1=parseInt(document.getElementById("val1").value);
    let inp2=parseInt(document.getElementById("val2").value);

    const total= inp1%inp2;

    return document.getElementById("res").innerText ="Modulus is : " +total;
}

//Square Root
function sroot(){
    let inp1=parseInt(document.getElementById("val1").value);

    let result = Math.sqrt(inp1);

    return document.getElementById("res").innerText ="Square Root is : " +result;
}

//Cube Root
function croot(){
    let inp1=parseInt(document.getElementById("val1").value);

    let result = Math.cbrt(inp1);

    return document.getElementById("res").innerText ="Cube Root is : " +result;
}

//Power
function power(){
    let inp1=parseInt(document.getElementById("val1").value);
    let inp2=parseInt(document.getElementById("val2").value);

    const total= inp1**inp2;

    return document.getElementById("res").innerText ="Power is : " +total;
}