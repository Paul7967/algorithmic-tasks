function flat(arr) {
    const result = [];
    
    function flatten(array) {
        for (let i = 0; i < array.length; i++) {
            if (Array.isArray(array[i])) {
                flatten(array[i]);
            } else {
                result.push(array[i]);
            }
        }
    }
    
    flatten(arr);
    return result;
}

// Примеры использования:
const arr1 = [1, [2, 3], [4, [5, 6]]];
console.log(flat(arr1)); // [1, 2, 3, 4, 5, 6]

const arr2 = [1, 2, [3, 4, [5, 6, [7, 8]]]];
console.log(flat(arr2)); // [1, 2, 3, 4, 5, 6, 7, 8]


function flatObject(obj) {
    const result = [];
    
    function flattenObj(object) {
        for (let key in object) {
            if (typeof object[key] === 'object' && object[key] !== null) {
                flattenObj(object[key]);
            } else {
                result.push(object[key]);
            }
        }
    }
    
    flattenObj(obj);
    return result;
}

// Примеры использования:
const obj1 = {
    a: 1,
    b: {
        c: 2,
        d: {
            e: 3,
            f: 4
        }
    },
    g: 5
};
console.log(flatObject(obj1)); // [1, 2, 3, 4, 5]

const obj2 = {
    name: "John",
    info: {
        age: 30,
        address: {
            city: "Moscow",
            zip: 12345
        }
    },
    active: true
};
console.log(flatObject(obj2)); // ["John", 30, "Moscow", 12345, true]
