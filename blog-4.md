# How do the four pillars of OOP—Inheritance, Polymorphism, Abstraction, and Encapsulation—help manage logic and reduce complexity in large-scale TypeScript projects?

The four pillars of Object-Oriented Programming (OOP) serve as a framework for organizing complex codebases, making them easier to scale, test, and maintain by turning "spaghetti code" into modular, reusable structures.

##  Encapsulation
**Encapsulation** is the practice of bundling data (properties) and methods that operate on that data into a single unit (a class) while hiding the internal state from the outside world. The reasens to use it as below:

*   **The way of manageing logic:** It prevents external code from accidentally corrupting an object's internal state.
*   **TypeScript Advantage:** Use access modifiers like `private`, `protected`, and `public` to enforce boundaries.
```typescript
class BankAccount {
  private _balance: number = 0; 

  public deposit(amount: number): void {
    if (amount > 0) this._balance += amount;
  }

  public get balance(): number {
    return this._balance; 
  }
}

```

## Abstraction
Abstraction involves hiding complex implementation details and showing only the essential features of an object. Users interact with a simple interface without needing to understand the "under-the-hood" logic. The reasens to use it as below:

***To reduces complexity***: It allows developers to focus on what an object does rather than how it does it.

***TypeScript Advantage***: Use abstract classes and interfaces to define templates.

### Example using Using Abstract 
An `abstract` class cannot be instantiated directly. It serves as a blueprint for other classes.


```typescript
abstract class ElectronicDevice {
   abstract turnOn(): void;

  reboot(): void {
    console.log("System rebooting...");
  }
}

class Laptop extends ElectronicDevice {
  turnOn(): void {
    console.log("Laptop is booting up Windows...");
  }
}

class Smartphone extends ElectronicDevice {
  turnOn(): void {
    console.log("Smartphone screen is lighting up...");
  }
}

const myMac = new Laptop();
myMac.turnOn(); 
myMac.reboot(); 

```
### Example Using Interfaces
Interfaces are another way to achieve abstraction by defining the "shape" of an object.  

```TypeScript
interface Camera {
  takePhoto(): void;
  saveToGallery(): void;
}

class DSLR implements Camera {
  takePhoto() {
    console.log("Click! High-resolution photo captured.");
  }
  saveToGallery() {
    console.log("Saving to SD Card.");
  }
}
```

## Inheritance
Inheritance allows a class (subclass) to derive properties and behaviors from another class (superclass). This promotes code reuse and establishes a natural hierarchy. The reasen to use it as below:

***To keeps code DRY***: Common logic is written once in a base class and shared across multiple specialized classes.

```TypeScript
class Logger {
  log(message: string) {
    console.log(`[${new Date().toISOString()}] ${message}`);
  }
}

class DatabaseService extends Logger {
  save() {
    this.log("Saving to DB..."); 
  }
}
```

## Polymorphism
Polymorphism (meaning "many forms") allows different classes to be treated as instances of the same interface or parent class, even though each implements its behavior differently.The reasen to use it as below:

***To reduces complexity***: It allows us to write generic code that works with different types of objects without using massive if/else or switch blocks.

```TypeScript
interface Shape {
  render(): void;
}

class Circle implements Shape {
  render() { console.log("Drawing a circle"); }
}

class Square implements Shape {
  render() { console.log("Drawing a square"); }
}


function drawShapes(shapes: Shape[]) {
  shapes.forEach(s => s.render());
}

```
