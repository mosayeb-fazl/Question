// 6. Ask the user for three side lengths. Print whether they can form a valid triangle (sum of any two sides > third side).
let le1=prompt('Enter the first number')
let le2=prompt('Enter the second number')
let le3=prompt('Enter the third number')
if( (le1+le2) > le3){
  console.log('valid')
}
else{
    console.log('unvalid')
}
