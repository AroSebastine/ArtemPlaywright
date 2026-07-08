const transactions = [
    { userId: 'u1', amount: 600, date: '2024-01-01' },
    { userId: 'u1', amount: 3000, date: '2024-01-01' },
    { userId: 'u1', amount: 800, date: '2024-01-01' },
    { userId: 'u2', amount: 600, date: '2024-01-01' },
    { userId: 'u2', amount: 700, date: '2024-01-02' },
     { userId: 'u2', amount: 700, date: '2024-01-02' },
      { userId: 'u2', amount: 700, date: '2024-01-02' },
       { userId: 'u2', amount: 700, date: '2024-01-02' },
]

let reviewRequired: Record<string, number> = {}


for(let i=0; i<transactions.length; i++) {
    let key = transactions[i].userId + '_' + transactions[i].date
    if(transactions[i].amount > 500){  
        if (key in reviewRequired) {
            reviewRequired[key] += 1
        }      else {
            reviewRequired[key] = 1
        }
        
    } 
}

let users = []
for (let user in reviewRequired){
    if(reviewRequired[user] > 2) {
        users.push(user.split('_')[0])
    }
}

console.log(reviewRequired)
console.log(users)