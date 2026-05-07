//solution-01:
function filterEvenNumbers(numbers :number[]):number[]{
return numbers.filter(num => num % 2 ===0);
};


//solution-02:
function reverseString(str: string):string{
return str.split('').reduce((acc, char)=> char + acc, "");
};


//solution-03:
type StringOrNumber = string | number;

function checkType(input: StringOrNumber): "String" | "Number"{
if(typeof input === "string"){
    return "String";
}else{
    return "Number";
}
};


//solution-04:
function getProperty<T extends object, K extends keyof T>(obj:T,key:K):T[K]{
return obj[key];
};

const user = { id: 1, name: "John Doe", age: 21 };


// solution-05:
interface Book{
    title: string;
    author: string;
    publishedYear: number
};

type BookWithReadStatus = Book & {isRead:boolean};

function toggleReadStatus(book: Book , isRead:boolean= true):BookWithReadStatus{
    return {
        ...book,
        isRead
    };
};

const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };


// solution-06:
class Person{
    name: string;
    age: number;

    constructor(name: string, age: number){
        this.name = name;
        this.age = age;
    }
};

class Student extends Person{
    grade: string;

    constructor(name: string, age:number, grade: string){
        super(name,age);
        this.grade= grade;
    };

    getDetails():string{
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
};

const student = new Student("Alice", 20, "A");

// solution-07:
function getIntersection(arr1: number[], arr2:number[]):number[]{
 const commonValue= new Set(arr2);
 return [...new Set(arr1.filter(num => commonValue.has(num)))];
};

