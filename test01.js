//ใช้งานโมดูลแบบ commonjs 
const { displayHey } = require('./dti-woo')
const sau01 = require('./dti-wow.js')
require('./dti-woo.css')   

console.log(sau01.data1)
console.log(sau01.data2)

sau01.data1 = 'Eiei'
console.log(sau01.data1)

sau01.log(   sau01.sum(10,20) )   //argument  

console.log('------------------------')

displayHey()
console.log(total(10, 20))  