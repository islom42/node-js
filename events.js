const Events = require('events');

class Logger extends Events {
    log(a,b) {
        this.emit("calculate", a + b);
        console.log(a,b);

    }
}

const logger = new Logger();
logger.on("calculate", (result) => {
    console.log("The sum is: ", result);
});

logger.log(5, 10);
logger.log(20, 30);
logger.log(15, 25);