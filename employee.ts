export{};
class Employee{
    constructor(public name:string){}
}
class Programmer extends Employee{
    constructor(name:string,public lang: string){
        super(name);
    }
}
const emp1 = new Employee("Juye");
console.log(emp1.name);
const prog1 =new Programmer("Mark","TypeScript");
console.log(prog1.name,prog1.lang);