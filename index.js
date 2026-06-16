const  HeightInput = document.getElementById("HeightInput");
const  WeightInput = document.getElementById("WeightInput");
const  BMIbtn = document.getElementById("BMIbtn");
const  ResultInput = document.getElementById("ResultInput");
const  statusText = document.getElementById("statusText");






HeightInput.addEventListener("input" , function(){
    console.log("");
})

WeightInput.addEventListener("input" , function(){
    console.log("");

})

BMIbtn.addEventListener("click" , function(){
    const heightValue = HeightInput.value;
    const weightValue = WeightInput.value;
    const height = Number(heightValue);
    const weight = Number(weightValue);
    const heightInMeter = height / 100;
    const bmi = weight / (heightInMeter*heightInMeter);

let status = "";

if (bmi < 18.5) {
    status = "Underweight";
} 
else if (bmi >= 18.5 && bmi < 25) {
    status = "Normal weight";
} 
else if (bmi >= 25 && bmi < 30) {
    status = "Overweight";
} 
else {
    status = "Obese";
}

statusText.innerText = status;
   
    ResultInput.value = bmi.toFixed(2);
    console.log(HeightInput.value, WeightInput.value);

})

