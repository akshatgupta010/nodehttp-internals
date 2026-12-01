const http = require('http');
const fs = require('fs');

const myServer = http.createServer((req, res) => {
    const log = `${Date.now()}: ${req.url} New Req Received \n`
    fs.appendFile('log.txt', log, (err, data) => { //alaways use non-blocking code for file operations because it will block the event loop and make the server unresponsive
        // using blocking code for file operations will block the event loop and make the server unresponsive
        // should not use cpu intensive operations in the event loop because it will block the event loop and make the server unresponsive
        // only use for parallel operations like file operations, database operations, network operations, etc.
        switch(req.url) { 
            case "/":
                res.end("HomePage");
                break;
            case "/about":
                res.end("I am Akshat");
                break;
            default:
                res.end("404 Not Found");
        }
    });
});

myServer.listen(8000, () => console.log("Server Started!"));