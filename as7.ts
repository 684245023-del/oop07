export{}
class Book {
  constructor(
    public title: string,
    public author: string,
    public price: number,
    public stock: number
  ) {}

  sellBook(quantity: number): void {
    if (quantity <= this.stock) {
      this.stock -= quantity;
      console.log(`[Book] Sold ${quantity} copy/copies of "${this.title}". Total: $${this.price * quantity}`);
    } else {
      console.log(`[Book] Out of stock for "${this.title}". Available: ${this.stock}`);
    }
  }
}
class EBook extends Book {
  constructor(
    title: string,
    author: string,
    price: number,
    public fileSize: number,
    public downloadLink: string
  ) {
    super(title, author, price, Infinity);
  }
  override sellBook(quantity: number): void {
    const total = this.price * quantity;
    console.log(`[EBook] Sold ${quantity} copy/copies of "${this.title}". Total: $${total}`);
    console.log(`Download Link: ${this.downloadLink}`);
  }
}
export class PrintedBook extends Book {
  constructor(
    title: string,
    author: string,
    price: number,
    stock: number,
    public weight: number,
    public shippingCost: number
  ) {
    super(title, author, price, stock);
  }
  override sellBook(quantity: number): void {
    if (quantity <= this.stock) {
      this.stock -= quantity;
      const total = (this.price * quantity) + this.shippingCost;
      console.log(`[PrintedBook] Sold ${quantity} copy/copies of "${this.title}". Total: $${total} (Includes shipping: $${this.shippingCost})`);
    } else {
      console.log(`[PrintedBook] Out of stock for "${this.title}". Available: ${this.stock}`);
    }
  }
}

const printed = new PrintedBook("Clean Code", "Robert C. Martin", 40, 10, 0.5, 5);
printed.sellBook(2);
const ebook = new EBook("Refactoring", "Martin Fowler", 30, 15, "https://example.com/download");
ebook.sellBook(1); 