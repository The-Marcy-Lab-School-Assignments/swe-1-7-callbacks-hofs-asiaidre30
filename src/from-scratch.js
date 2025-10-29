// Create callback functions for Higher-Order Functions:
const logEachValue = (arr) => {
  arr.forEach((value, index) => {
    console.log(`Value: ${value}, index: ${index}.`);
  })

};


const makePeopleHappy = (arr) => {
  arr.forEach(person => {
    person.isHappy = true;
  });
};
const people = [
  { name: "Alice", isHappy: false },
  { name: "Bob", isHappy: false }
];

makePeopleHappy(people);
console.log(people);

const getEvenNumbers = (numbers) => {
  return numbers.filter(num => {
    return (num % 2 === 0);
  });
};
console.log(getEvenNumbers([1, 2, 3, 4, 5, 6]));

const doubleEveryNumber = (numbers) => {
  return numbers.map(num => {
    return num * 2;
  });
};

const convertToBooleans = (values) => {
  return values.map(value => Boolean(value));
};

// Create your own Higher Order Functions:
const myForEach = (array, callback) => {
  for (let i = 0; i < array.length; i++) {
    callback(array[i]);
  }
};

const myMap = (array, transform) => {
  const result = [];
  array.forEach(value => {
    result.push(transform(value));
  });
  return result;

};

const myFilter = (array, test) => {
  const result = [];

  array.forEach((value) => {
    if (test(value)) {
      result.push(value);
    }
  });
  return result;
};

const myFind = () => { };

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
