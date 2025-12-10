// 5. Ask the user for a score (0–100). Print:
// "A" if 90–100
// "B" if 80–89
// "C" if 70–79
// "D" if 60–69
let numb=prompt('Enter a number between 0 to 100');
if( numb < 100 && numb >= 90 ){
    console.log('A')
}
else if( numb < 89 && numb >= 80 ){
    console.log('B')
}
else if(numb < 79 && numb >= 70 ){
    console.log('C')
}
else if( numb < 69 && numb >= 60){
    console.log('D')
}
else{
    console.log('F')
}

