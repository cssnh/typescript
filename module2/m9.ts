{

    // conditional type
     type A1 = null;
     type A2 = A1 extends null ? string : number;
    
     type She ={
        bike: string;
        car: string;
        ship: string;
     }


     type CheckVehicle<T> = T extends keyof She ? true : false;
     type hasBike = CheckVehicle<'bike'>;  // true 


}