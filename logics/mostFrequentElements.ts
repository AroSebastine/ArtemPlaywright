const input = [1, 3, 1, 1, 1, 3, 2]

function mostRepeatedItem(numArray: number[]) {
    let counts: Record<number, number> = {}    
    for(let i = 0; i < numArray.length; i++) {
        let num = numArray[i]

        if(counts[num] === undefined)  {
            counts[num] = 1
        } else {
            counts[num] += 1
        }
    }
    
    let maxRepetition = 0
    let mostFrequentNumber = 0

    for(let key in counts) {
        if(counts[key] > maxRepetition) {
            maxRepetition = counts[key]
            mostFrequentNumber = Number(key)
        }
    }
    return mostFrequentNumber
}

console.log(mostRepeatedItem(input))