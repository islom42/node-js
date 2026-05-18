const os = require('os');

// Get the operating system platform
console.log(os.platform());

// Get the operating system architecture
console.log(os.arch());

// Get the operating system release
console.log(os.release());

// Get the total memory of the system
console.log(os.totalmem());

// Get the free memory of the system
console.log(os.freemem());

// Get the CPU information
console.log(os.cpus());

// Get the network interfaces
console.log(os.networkInterfaces());

// Get the hostname of the system
console.log(os.hostname());

// Get the uptime of the system
console.log(os.uptime());