/* 
Important correction to a common misunderstanding

What you said before about OOP had some good intuition, but it needs fixing:

    class is not “the object”
    object is not “the inputs from the user”
    polymorphism is not “a class taking many attributes”

Better version:
    class = blueprint
    object = instance created from that blueprint
    inheritance = one class extends another
    polymorphism = different classes respond to the same method in different ways
    abstraction = hide complexity
    encapsulation = control access to data

That is the clean foundation.
*/

class User {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
  profile(): string {return `My name is ${this.name}.`}
}

const user1 = new User("Fares") // user1 is an object, an instance of the User class
console.log(user1.profile()) // Output: My name is Fares.

/** this is a simple use for a class */