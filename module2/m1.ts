{
    // type assertion:
    let any: any;
    any = "Next";
    (any as string).at


    const kgToGm = (val: string|number|undefined)=>{
        if(typeof val === 'string'){
            const convertedValue = parseFloat(val);
            return `con ${convertedValue}`;
        }else if(typeof val === 'number'){
            return val;
        }
    }

    const res1 = kgToGm(1000) as number;

 type CustomError={
    message: string
 }


    try{

    }catch(error){
        console.log((error as CustomError).message);
    }
}