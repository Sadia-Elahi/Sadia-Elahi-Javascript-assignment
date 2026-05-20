function removeDuplicates(arr) {
    return arr.filter((item, index) => {
        return arr.indexOf(item) === index;
    });
}

// Example
console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));