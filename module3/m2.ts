{
 
    // inheritance
    class Person {
      constructor(public name: string, public age: number) {
      }
    }
    class Student extends Person {
      constructor(name: string, age: number) {
        super(name, age);
      }
      getSleepHours(num: number): number {
          return num * 1;
      }
    }
    class Teacher extends Person {
      constructor(name: string, age: number,public designation: string) {
        super(name, age);
      }
      getSleepHours(num: number): number {
          return num * 1;
      }
      getSalary(amount: number): number {
          return amount;
      }
      
    }


    const student = new Student("Alice", 20);
    const teacher = new Teacher("Mr. Smith", 40, "Math Teacher");



}