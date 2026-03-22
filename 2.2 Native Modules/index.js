const fs = require("fs");
fs.writeFile("dhruvansh.txt", "Node testing", (err) => {
    if (err) throw err;
    console.log("File saved");
});
fs.readFile("message.txt", "utf8", (err,data)=> {
    if (err) throw err;
    console.log(data);
})