// 10. The population of a town is p = 312032486. Each year:
// one birth every 7 seconds
// one death every 13 seconds
// one new immigrant every 45 seconds
// Write a program to calculate the population after 1 year. (Hint: 1 year = 365 × 24 × 60 × 60 seconds).
var p=312032486
var birth=7
var death=13
var imeigrant=45
var year=365*24*60*60
var births= year/birth
var deaths= year/death
var imigrants= year/imeigrant
var after= births+ p + imigrants - deaths
console.log('The population after 1 year is:',after)
