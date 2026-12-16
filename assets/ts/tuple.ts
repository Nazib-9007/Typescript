let chaTuple: [string, number]
chaTuple = ["Green Tea", 100]

// must remind value assign as per as sequence where declear the variable...
//chaTuple = [100, "Green Tea"] not like that...

let tuple: [string, number, boolean?]
console.log(tuple = ["Red Tea", 500])
tuple = ["Red Tea", 500, true]
console.log(tuple)
const location: readonly [string, string] = ["Dhaka", "Ctg"]

type Point = [number, number]
const locationPoint: Point [] = [
    [20.89, 30.02], [25.08, 10.01]
]
console.log(locationPoint)

type ProductItem = readonly [number, number]
const Product: ProductItem = [10, 20]
console.log(Product)

type Player = [string, number, boolean?]
const footBall: Player [] = [
    ["Ronaldo", 7, true], ["Kuddus", 10, false],
    ["Messi", 10, false]
]
console.log(footBall)
footBall.push(["Mushmellow", 11, true])
console.log(footBall)

type Division = [number, number]
function divide (a:number, b:number): Division {
    // const quotiant = Math.floor(a / b);
    // const reminder = a % b;
    // return [quotiant, reminder]
    return [Math.floor(a/b), a%b]
}

const result: Division = divide(9, 2);
console.log(result)