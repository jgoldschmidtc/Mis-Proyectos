console.log('hello world');

//types

var myString: string = "hello world";
myString = 22 + "";

var myNumber:number = 22;
var myBool: boolean = false;

var myVar: any = "hello";
myVar = false;

//array

var StringArray: string[] = ["item1", "item2", "item3"];
var NumberArray: number[] = [1, 2, 3, 4];
var BooleanArray: boolean[] = [true, false, true];
var AnyArray: any [] = [1,2,true, "hello", [], {}];

//tupla
var strNumTuple: [string, number];
strNumTuple = ["Hello", 22]
strNumTuple = ["world", 245];

//void, undefined, null
//let myVoid: void = undefined;
//let myNull: null = null;
//let myUndefined: undefined = undefined

//funciones

function getSum(num1: number, num2: number): number{
    return num1 + num2;
}

let mySum = function(
    num1: number | string,
    num2: number | string): number{
        if(typeof(num1) === 'string') {
            num1 = parseInt(num1);
        }
        if(typeof(num2) === 'string') {
            num2 = parseInt(num2);
        }
        return num1 + num2;

}
/*
function getName(
    firstName: string, 
    lastName?: string): string {
    if(lastName == undefined) {
        return firstName;
    }
    return `${firstName} ${lastName}`;
}

function myVoidFunction():void {
    return;
}
*/

//interfaces
interface ITodo {
    title: string;
    text: string;
}

function showTodo(todo: {title: string; text: string}) {
    console.log (`${todo.title} - ${todo.text}`)
}

let myTodo: ITodo = {title: 'Eat', text:'lorem'}

showTodo(myTodo)


//CLASES

class User {
    private name: string;
    public email: string;
    protected age: number;

    constructor(
        name: string, 
        email: string, 
        age: number) {
        this.name = name;
        this.email = email;
        this.age = age;
    }

    register(){
        console.log(`${this.name} is registered`);
    }
    showmeAge(){
        return this.age;
    }
    public AgeInYears(){
        return this.age + ' years';
    }

    payInvoice(){
        console.log (`${this.name} paid invoice` );

    }

}
var john= new User('john', 'john@hello.com', 24);
console.log(john.AgeInYears());

class Member extends User {
    id : number;

    constructor(id, name, email, age){
        super(name, email, age);
        this.id = id
    }
    payInvoice(){
        super.payInvoice();
        
    }

}

var gordon =new Member(1, 'gordon', 'gordon@gordon.com', 24);
gordon.payInvoice();

//document.write();