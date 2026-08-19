class Character{
    constructor(protected name:string,protected health: number,protected level:number){}
    takeDamage(damage:number):void{
        this.health -= damage;
    }
    get status():string{
        return `${this.name} - Health: ${this.health}, Level ${this.level}`;
    }
}
class Mage extends Character{
    constructor(name:string, health:number,level:number,private mana:number){
        super(name,health,level);
    }
    get status():string{
        return `${super.status} , Mana: ${this.mana}`;
    }
    actack():void{
        console.log(`${this.name} กำลังร่ายเวทย์`)
    }
}
class Warrior extends Character{
    constructor(name:string, health:number,level:number,private stamina:number){
        super(name,health,level);
    }
    get status():string{
        return `${super.status} , Mana: ${this.stamina}`;
    }
    actack():void{
        console.log(`${this.name} กำลังเเเกว่งดาบ`)
    }
}
const mage =new Mage("John",100,50,300);
mage.takeDamage(20);
console.log(mage.status);
mage.actack();
const warrior = new Warrior("Conna",120,4,120);
warrior.takeDamage(15);
console.log(warrior.status);
warrior.actack();