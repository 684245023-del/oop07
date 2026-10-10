export{}
class Product {
  constructor(
    private _name: string,
    private _price: number,
    private _stock: number
  ) {}

  get name(): string { return this._name; }
  set name(v: string) { if (v.trim()) this._name = v; }
  get price(): number { return this._price; }
  set price(v: number) {
    if (v > 0) this._price = v;
    else console.log("Warning: Price must be greater than 0.");
  }
  get stock(): number { return this._stock; }
  set stock(v: number) {
    if (v >= 0) this._stock = v;
    else console.log("Warning: Stock cannot be negative.");
  }

  get inventoryValue(): number {
    return this._price * this._stock;
  }
}

const p = new Product("Laptop", 1000, 5);
p.price = -500; 
console.log(`Total Inventory Value: $${p.inventoryValue}`); 