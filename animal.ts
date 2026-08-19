class Animal{
    move(){
        console.log("สัตว์กำลังเคลื่อนที่");
    }
}
class Dog extends Animal{
    bark(){
        console.log("สุนัขกำลงัเห่า");
    }
}
const animal = new Animal();
animal.move();
const dog =new Dog();
dog.move();
dog.bark();