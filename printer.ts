class Printer{
    print(){
        console.log("I,m a printer");
    }
}
class ColoerPrinter extends Printer{
    print(){
        console.log("I,m color printer");
    }
}
const printer =new Printer();
printer.print();
const color = new ColoerPrinter();
color.print();