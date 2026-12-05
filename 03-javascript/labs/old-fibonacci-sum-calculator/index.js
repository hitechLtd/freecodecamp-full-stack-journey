function sumFibs(num) {
    let fibonacci = [1,1];


    while(true) {
        let last = fibonacci[fibonacci.length - 1];
        let secondLast = fibonacci[fibonacci.length - 2];

        let next = last + secondLast;

        if(next <= num) {
            fibonacci.push(next)
        } else {
            break;
        }
    }
        let sum = 0;
        for(let i = 0 ; i < fibonacci.length; i++) {
            if(fibonacci[i] % 2 !== 0 ) {
                sum += fibonacci[i];
            }
        }
    
    return sum;

}

console.log(sumFibs(1000));