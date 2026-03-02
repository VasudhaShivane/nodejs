const http = require('http');

const server = http.createServer((req , res) =>{
    console.log('request made');

    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html');
    res.end('<h1>Hello World</h1>');

});


server.listen(3000 , 'localhost', () => {
    console.log('server is listening on port 3000');
});