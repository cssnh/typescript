{
    // class
    class Animal {
        constructor(public name: string, public species: string) {
        }

        makeSound() {
            console.log(`${this.name} the ${this.species} makes a sound.`);
        }
    }

    const dog = new Animal("Buddy", "Dog");




}