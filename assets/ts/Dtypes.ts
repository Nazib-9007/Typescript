//string datatype
let username: string = "John Doe";
console.log(username);

//number datatype
let id: number = 25;
console.log(id);

//boolean datatype
let isStudent: boolean = true;
console.log(isStudent);
let course = "INNS";
console.log(course);

//any and unknown types...
//But any is most risky to use in program..
let data: any = "John Doe";
data = 25;
data = true;
console.log(data);

let value: any = "typescript";
value = 25;
// console.log(value.toUpperCase());

//Unknown data type
//first check data type then perform operation...

let userName: unknown = "alice";
//print(userName.toUpperCase())// error cos no type check

if (typeof userName === "string") {
  console.log(userName.toUpperCase());
}
type User = {
  id: number;
  userName: string;
  city: string;
};
let Person: User = {
  id: 25,
  userName: "John Doe",
  city: "Dhaka",
};
console.log(`User name is: ${Person.userName} and userId is ${Person.id}`);

interface AppBild {
  appName: string;
  version: string;
  debug: boolean;
  portNumber: number;
  dataBase: Database;
  features: Features;
}

type Database = {
  dbName: string;
  host: string;
  userName: string;
  port: number;
  password: string;
};

type Features = {
  registration: string;
  colorMode: boolean;
}