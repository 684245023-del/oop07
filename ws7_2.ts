class Shape{
    constructor(public color: string){}

}
class Circle extends Shape{
    constructor(color:string,public radius:number){
        super(color);
    }
    area():number{
        return Math.PI*this.radius*this.radius;
    }

}
class Square extends Shape{
    constructor(color:string,public side:number){
        super(color);
    }
    area():number{
        return this.side*this.side;
    }
}
const circle = new Circle("Red",7);
console.log(`วงกลมนี้ สี ${circle.color} รัศมี ${circle.radius} พ์้นที่ ${circle.area()}`)
const square = new Square("Blue",5);
console.log(`สี่เหลี่ยมนี้ สี ${square.color} ด้าน ${square.side} พ์้นที่ ${square.area()}`)