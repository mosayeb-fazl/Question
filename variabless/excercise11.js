// 11. Write a program to compute body mass index (BMI). Formula:
// BMI = weight / (height * height)
var weight=prompt('Enter your weight in kg',60)
var height=prompt('Enter your height in meter',)
var BMI= weight / (height*height)
if(BMI<18.5){
    console.log('You are Underweight.')
}
else if (BMI <24.9){
    console.log('You are normal.')
}
else if (BMI <29.9){
    console.log('You are overweight.')
}
else{
    console.log('You are fat.')
}
console.log('Your BMI is:', BMI)