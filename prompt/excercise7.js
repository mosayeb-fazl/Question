// 7. Ask the user for two points (x1, y1) and (x2, y2). Compute the distance between them:
let x1 = Number(prompt('Enter the first X', 'x1'));
let y1 = Number(prompt('Enter the first Y', 'y1'));
let x2 = Number(prompt('Enter the second X', 'x2'));
let y2 = Number(prompt('Enter the second Y', 'y2'));
let d = Math.sqrt((x2 - x1)**2 + (y2 - y1)**2)
console.log('The distancd is',d)
