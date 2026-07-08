export {}
const input = [1, 3, 2, 3, 4, 3, 2]
let refinedInput: number[] = []

let setInput = new Set(input)
console.log(setInput)
refinedInput = Array.from(setInput)

// for(let number of input) {
//     // console.log(number)
//     if(!refinedInput.includes(number)) {
//         refinedInput.push(number)
//     } 
// }

console.log(refinedInput)