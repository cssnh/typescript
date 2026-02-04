{
    // instanceof type guard
    class Animal {
        constructor(public name: string,public species: string) {}
        makeSound() {
            console.log(`${this.name} makes a sound.`);
        }
    }


    class Dog extends Animal {
        constructor(name:string,species:string) {
            super(name, "Dog");
        }  
        makeBark() {
            console.log(`${this.name} barks.`);
        }      
     }

    class Cat extends Animal {
        constructor(name:string,species:string) {
            super(name, "Cat");
        }  
        makeMeow() {
            console.log(`${this.name} meows.`);
        }      
     }

     const getAnimal = (animal: Animal) : void => {
          if (animal instanceof Dog) {
              animal.makeBark();
          } else if (animal instanceof Cat) {
              animal.makeMeow();
          } else {
              animal.makeSound();
          }
        }


}