{
    // nullable:
    const searchName = (value: string| null)=>{
        if(value){
            console.log('Search');
        }else{
            console.log("no se");
        }
    }

    searchName(null);


    // unknown:
    const getSpeedmeterperSec = (value:unknown) =>{
        if(typeof value === 'number'){
            console.log(value*1000);
        }else if(typeof value === "string"){
            const valueInNum = parseFloat(value.split(" ")[0]);
            console.log(valueInNum*1000);
        }
    }

    getSpeedmeterperSec("1000 g");



    function throwError(msg: string):never{
        throw new Error(msg)
    }
    throwError("Error")
}