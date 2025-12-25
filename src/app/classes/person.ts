export class Person {
    constructor(
        public name: string,
        public age : string,
        public email: string
    ){}

    greet(): string{
        return "Hello, my name is ${this.name}, I'm ${this.age} years old "
    }
}
