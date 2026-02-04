{
//    keyof operator on type parameter with constraint
type  Vehicle = {
    bike: string,
    car: string,
    cycle: string
}

type VehicleKey = keyof Vehicle;



function getVehicleProperty<T,K extends keyof T>(obj: T,key: K){
    return obj[key]
}

const user = {
    name: 'Mr. X',
    age: 25,
    bike: 'Yamaha',
    car: 'Toyota'
}

const bike1 = getVehicleProperty(user,'car')  // valid



}