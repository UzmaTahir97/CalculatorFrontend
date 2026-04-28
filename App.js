let input = document.getElementById("input");

function append(value){
   input.value += value;
}

function clearDisplay(){
    input.value = "";
}

function calculate(){
    try{
        input.value = eval(input.value);
    }
    catch{
        input.value = "Error";
    }
}