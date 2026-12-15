const num: number[] = [1,2,5,10,20]
const fruits: string[] = ["Apple", "Banana", "Orange", "Mango"]
// console.log(num)
// console.log(fruits)
for (let idx in fruits){
    console.log(fruits[idx])
}

const cha: Array<string> = ["Red Tea", "Green Tea", "Black Tea"]
// console.log(cha)

type Cha = {
    naam: string,
    price: number
}
const menu: Cha[] = [
    {naam: "Green Tea", price: 100},
    {naam: "Red Tea", price: 50},
    {naam: "Black Tea", price: 350}
]
// console.log(menu)
menu.push({naam: "Coffee", price: 150})
// console.log(menu)
for(let i=0; i< menu.length; i++){
    console.log(menu[i])
}

// multi-dimentational array...
const myArray: number [][] = [
    [1,3,5,7,9], [2,4,6,8,10]
]
console.log(myArray)
