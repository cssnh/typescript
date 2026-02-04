{
    // Asynchronous 
    const fetchData = async (): Promise<string> =>{
        return new Promise<string>((resolve, reject) => {
            const data = "sameple data";
            if(data){
                resolve(data);
            } else {
                reject("No data found");
            }
        });
    }


    const getData = async () => {
        try {
            const result: string = await fetchData();
            console.log("Data fetched:", result);
        } catch (error) {
            console.error("Error fetching data:", error);
        } 
    }    
    
    getData();
}