# 2. How do Pick and Omit utility types prevent code duplication while creating specialized "slices" of a master interface? Discuss how this keeps your code DRY (Don't Repeat Yourself).

## Imagine a master interface representing a User in a database like below.

```typescript
interface User {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  createdAt: Date;
  isAdmin: boolean;
}
```


## Pick: Selecting Specific Properties
The Pick<Type, Keys> utility creates a new type by choosing a specific set of properties from the original interface.  

Scenario: We need a type for a "User Profile" page that only displays the name and email.

```TypeScript

type UserProfile = Pick<User, "name" | "email">;

```
Why it's DRY: We don't have to manually define name and email again. If we change name to an object (e.g., { first: string; last: string }) in the master User interface, UserProfile updates automatically.


## Omit: Removing Specific Properties
The Omit<Type, Keys> utility creates a new type by removing specific keys from the original interface.  

Scenario: We are creating a form to "Register" a user. The user doesn't have an id, createdAt, or isAdmin status yet.

```TypeScript

type RegisterUserRequest = Omit<User, "id" | "createdAt" "isAdmin">;

```

## The way of preventing Code Duplication
Without these utilities, we would likely write three separate interfaces. If we decided to rename email to userEmail, we would have to find and replace it in three different places.

Benefits of the "Master Interface" Strategy:
***Single Source of Truth***: Changes to property types only need to happen in the Master Interface.  

***Reduced Human Error***: We can't accidentally give a "slice" a slightly different type (e.g., string in one and string | null in another).  

***Readability***: It’s immediately clear to other developers that UserProfile is a subset of User.