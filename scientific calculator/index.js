let display = document.getElementById("display");

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

function calculate(){

    try{
        display.value = eval(display.value);
    }
    catch{
        display.value = "Error";
    }
}

function square(){
    display.value = display.value * display.value;
}

function squareRoot(){
    display.value = Math.sqrt(display.value);
}

function sinValue(){
    display.value = Math.sin(display.value);
}

function cosValue(){
    display.value = Math.cos(display.value);
}

function tanValue(){
    display.value = Math.tan(display.value);
}