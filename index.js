const fs = require("fs");
const path = require("path");

// // Create a directory if it doesn't exist
// fs.mkdir(path.join(__dirname, "template"), err => {
//     if (err) throw new Error();
//     console.log("Directory created successfully!");
// })

// fs.mkdir(path.join(__dirname, "notes"), err => {
//     if (err) throw new Error();
//     console.log("Directory created successfully!");
// })

// Writing to a file

fs.writeFile(path.join(__dirname, "template", "index.html"), "<h1>Hello World</h1>", err => {
    if (err) throw new Error();
    console.log("File created successfully!");
})

fs.appendFile(path.join(__dirname, "template", "index.html"), "<p>This is a paragraph.</p>", err => {
    if (err) throw new Error();
    console.log("File updated successfully!");

    fs.readFile(path.join(__dirname, "template", "index.html"), "utf-8", (err, data) => {
        console.log(Buffer.from(data).toString());
        
        if (err) throw new Error();
        console.log(data);
    })
})