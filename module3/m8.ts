{
    // polymorphism
    class Person{
        getsleepHours(){
            console.log("7 hours");
        }
    }

    class Student extends Person{
        getsleepHours(){
            console.log("8 hours");
        }
    }

        class Teacher extends Person{
        getsleepHours(){
            console.log("6 hours");
        }
    }
    
    const getSleepDetails = (person: Person) : void => {
        person.getsleepHours();
    }

    const person1: Person = new Student();
    const person2: Person = new Teacher();  




    class Shape{
        getArea(): number {
            return 0;
        } 
    }  
    
    class Circle extends Shape{
        radius: number;
        constructor(radius: number){
            super();
            this.radius = radius;
        }
        getArea(): number {
            return Math.PI * this.radius * this.radius;
        }
    }
    
    class Rectangle extends Shape{
        height: number;
        width: number;
        constructor(height: number, width: number){
            super();    
            this.height = height;
            this.width = width;
        }
     getArea(): number {
        return this.height * this.width;
     } 
    }


}