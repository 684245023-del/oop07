class Staff{
    constructor(private name:string,private salary:number){}
    getDetails(){
        return `ชื่อ:${this.name} เงินเดือน ${this.salary} บาท`;
    }
}
class Manager extends Staff{
    constructor(name: string,salary:number,private dept:string){
        super(name,salary)
    }
    getDetails(): string{
        return `${super.getDetails()} เเผนก ${this.dept}`;
    }
}
const staff1 =new Staff("John",20000);
console.log(staff1.getDetails());
const manager1 = new Manager("Risa", 30000,"IT");
console.log(manager1.getDetails());