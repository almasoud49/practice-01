# How do Generics allow you to build reusable components and functions that stay strictly typed regardless of the data structures passed in?

Generics use a special kind of variable called a Type Variable (commonly denoted as <T>). This variable captures the type the user provides, allowing us to use that information later. For example

```typescript 
function identity<T>(arg: T): T {
  return arg;
}

const output1 = identity<string>("Hello");
const output2 = identity<string>(123);
const output3 = identity<string>(true);

```

Generics keep our code DRY  by allowing a single logic definition to handle infinite data structures without sacrificing the compiler's protection. The keey benefits of it are described below:

* ***Type Persistence***: The compiler tracks the specific type through the function or component.  

* ***Reusable Logic***: We can write a complex algorithm (like a sorting or filtering function) once and apply it to numbers, strings, or custom objects.

* ***Refactoring Safety***: Since the types are linked, if you change an interface structure, TypeScript will immediately flag errors in any generic component using it.

## Practical Example of Generic Interfaces
We can use Generics to create flexible data structures, such as an API response wrapper.

```TypeScript
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}


type UserResponse = ApiResponse<{ id: number; name: string }>;
type PostResponse = ApiResponse<{ title: string; content: string }>;

```