// console.log('Hello, World!', __dirname);
// console.log('This is a test file to demonstrate the use of __dirname in Node.js');

// console.log('Hello, World!', __filename);
// console.log('This is a test file to demonstrate the use of __filename in Node.js');

const userData = require("./user");
const carData = require("./car");

console.log('User Data:', userData.user);
userData.LoggerUser(userData.user);

console.log('Car Data:', carData.car);
carData.LoggerCar(carData.car);