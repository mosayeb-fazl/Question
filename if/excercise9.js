// 9. Ask the user for coordinates of two points (x1, y1) and (x2, y2). Print which point is farther from the origin.
let x1 = Number(prompt('Enter the first X', 'x1'));
let y1 = Number(prompt('Enter the first Y', 'y1'));
let x2 = Number(prompt('Enter the second X', 'x2'));
let y2 = Number(prompt('Enter the second Y', 'y2'));
let point1=Math.sqrt(x1**2 + y1**2)
let point2=Math.sqrt(x2**2 + y2**2)
if(point1 > point2){
    console.log('(x1 , y1) is farther from the origin. ')
}
else if (point2 > point1){
    console.log('(x2 , y2) is farther from the origin. ')
}
else{
    console.log('Their distence is same.')
}

