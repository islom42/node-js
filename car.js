const car = {name: "Tesla", model: "electric", year: 2020};
const LoggerCar = (car) => {
    console.log(`Car Name: ${car.name}`);
    console.log(`Car Model: ${car.model}`);
    console.log(`Car Year: ${car.year}`);
};
module.exports = { car, LoggerCar };