console.log('Success!')

function reverseString(name: string): string {
    let strLength = name.length
    let reversedString = ''
    for (let i = strLength - 1; i >= 0; i-- ) {
        reversedString += name[i]
    }
    return reversedString
}

function reverseStringUsingArray(name: string): string {
    return name.split('').reverse().join('')
}

console.log(reverseStringUsingArray('Aro'))

console.log('Success!')