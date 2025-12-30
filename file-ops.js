const fs = require("fs");
fs.writeFileSync("welcome.txt", "Hello Node");

fs.readFile("hello.txt", "utf8", (err, data) => {
  if (err) {
    return console.error("Error reading hello.txt:", err);
  }
  console.log(data);
});
