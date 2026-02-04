{
    // statics:
    class Counter{
        static count: number = 0;
        static increment(){
            return Counter.count = Counter.count + 1;
        }
        decrement(){
           return Counter.count = Counter.count - 1;
        }
    }

    const counter1 = new Counter();
    const counter2 = new Counter();
    

    console.log(Counter.increment()); // 1
    console.log(Counter.increment());
    
}