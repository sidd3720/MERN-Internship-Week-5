const fs = require("fs");

// Write data into a file
fs.writeFile("student.txt", "Welcome to Node.js!", (err) => {
    if (err) {
        console.error(err);
        return;
    }

    console.log("File written successfully!");

    // Read the file after writing
    fs.readFile("student.txt", "utf8", (err, data) => {
        if (err) {
            console.error(err);
            return;
        }

        console.log("File content:", data);
    });
});