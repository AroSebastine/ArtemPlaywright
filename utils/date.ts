export const options: Intl.DateTimeFormatOptions = {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Australia/Adelaide'
}

export function getTodaysDate() {
    return new Date().toLocaleDateString('en-US', options)
}

export function getTodaysDatePlus(numberOfDays: number) {
    const date = new Date()
    date.setDate(date.getDate() + numberOfDays)    
    return date.toLocaleDateString('en-US', options)
}

// console.log(getTodaysDate())
// console.log(getTodaysDatePlus(2))