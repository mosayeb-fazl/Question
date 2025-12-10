// 8. Ask the user for electricity units consumed. Calculate bill:
// First 100 units = free
// Next 100 units = 5 per unit
// Above 200 units = 10 per unit
// Print the bill amount.
let unit=Number(prompt('Enter the unit'))
if( unit <= 100 ){
    console.log('Free')
}
else if (unit >= 100 && unit <= 200){
    console.log(unit * 5)
}
else if (unit > 200){
    console.log(unit * 10)
}
