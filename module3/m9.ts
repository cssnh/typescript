{

    // abstract class
    interface Vechile {
        startEngine(): void;
        stopEngine(): void;
        move(): void;
    }


    class Car implements Vechile {
        startEngine(): void {
            console.log("Car engine started");
        }
        stopEngine(): void {
            console.log("Car engine stopped");
        }
        move(): void { }
        test() {
            console.log("test");
        }
    }


    // abstract class
    abstract class Car2 {
        abstract startEngine(): void;
        abstract stopEngine(): void;
        abstract move(): void;
    }

    class Toyota extends Car2 {
        move(): void {
            console.log("Toyota is moving");
        }
        startEngine(): void {
            console.log("Toyota engine started");
        }
        stopEngine(): void {
            console.log("Toyota engine stopped");
        }
    }

    



}
