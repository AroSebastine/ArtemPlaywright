export { }

const input = 'hello123'
let validPassword = false
let hasUpperCase = false
let hasNumber = false

if (input.length >= 8) {
    for (let i = 0; i < input.length; i++) {
        if (input[i] >= 'A' && input[i] <= 'Z') {
            hasUpperCase = true
        }
        if (!isNaN(Number(input[i]))) {
            hasNumber = true
        }
    }
} 
console.log(input.length >= 8, hasUpperCase, hasNumber)
validPassword = input.length >= 8 && hasUpperCase && hasNumber

console.log(validPassword)