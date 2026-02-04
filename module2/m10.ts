{
    // mapped types
    const arrayOfNumbers: Array<number> = [1, 2, 3, 4, 5];
    const arrayOfStrings: Array<string> = arrayOfNumbers.map((num) => num.toString()); 

    type AreaNumber={
        length: number;
        width: number;
        }

    type Height = AreaNumber['length']; // number 
    
     type AreaString<T> = {
       [K in keyof T]: T[K];
    }   
    const area1 :AreaString<{length: string; width: number}> ={
        length: "10",
        width: 5
    }

}