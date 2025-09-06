var http = require('http');

http.createServer(function(req, res){
    res.write('this is my first node.js project');
    res.end();
}).listen(8080);