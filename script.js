let botton= document.querySelector(".btn");

botton.addEventListener('click',calculateBMI);

function calculateBMI(){

    let Weight=document.getElementById("weight").value;
    let Height=document.getElementById("height").value;


    let bmi = (Weight/(Height/100)*(Height/100)).toFixed(2);
    let result="Your BMI is:" + bmi;
    if(bmi < 18.5){
    result =result + "(underweight)"
    }
   else if( bmi >= 18.5 && bmi < 25){
        result = result+"(normalweight)"
    } else if( bmi >= 25 && bmi < 30){
        result=result + "(overweight)"
    }
    else if( bmi>=30 && bmi<40){
        result=result + "(obese)"
    }
document.getElementById("result").innerText=result;
}