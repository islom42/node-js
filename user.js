const user = {name: "John Doe", age: 30, email: "john.doe@example.com"};
const LoggerUser = (user) => {
    console.log(`User Name: ${user.name}`);
    console.log(`User Age: ${user.age}`);
    console.log(`User Email: ${user.email}`);
};
module.exports = { user, LoggerUser };