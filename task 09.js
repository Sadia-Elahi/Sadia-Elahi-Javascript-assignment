function memoize(fn) {

    let cache = {};

    return function (...args) {

        let key = JSON.stringify(args);

        if (cache[key] !== undefined) {
            return cache[key];
        }

        let result = fn(...args);

        cache[key] = result;

        return result;
    };
}

// Example function
function factorial(n) {

    if (n === 0 || n === 1) {
        return 1;
    }

    return n * factorial(n - 1);
}

// Memoized version
const memoizedFactorial = memoize(factorial);

// Example
console.log(memoizedFactorial(5));
console.log(memoizedFactorial(5));