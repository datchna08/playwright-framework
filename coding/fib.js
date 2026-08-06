let n=12;
let isPrime = true;

for(let i=2;i<n;i++){
    if(n % i===0){
        isPrime = false;
        break;
    }
}
if(n <= 1){
    isPrime = false;
}
console.log(isPrime? "Prime Number":"Not a prime")
