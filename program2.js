// Given two integers a and b, which can be positive or negative,
//  find the sum of all the integers between and including them and return it.
//  If the two numbers are equal return a or b.

// Note: a and b are not ordered!

// Examples (a, b) --> output (explanation)
// (1, 0) --> 1 (1 + 0 = 1)
// (1, 2) --> 3 (1 + 2 = 3)
// (0, 1) --> 1 (0 + 1 = 1)
// (1, 1) --> 1 (1 since both are same)
// (-1, 0) --> -1 (-1 + 0 = -1)
// (-1, 2) --> 2 (-1 + 0 + 1 + 2 = 2)

function getsum(a,b) {
    if ( a === b) {
        return a ;   
    }
     let start = Math.min(a,b);
     let end = Math.max(a,b);
     let sum = 0 ;
      for (let i = start; i <=end; i++) {
    sum += i;
        
      }
      return sum ;   
}

console.log(getsum(1,5));
console.log(getsum(10,5));
console.log(getsum(5,5));
console.log(getsum(1,3));