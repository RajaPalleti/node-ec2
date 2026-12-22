const http = require("http");
const users = [
    {
        id: 1,
        name: 'raja',
        email: 'raja@test.com'
    },
    {
        id: 2,
        name: 'palleti',
        email: 'palleti@test.com'
    },
    {
        id: 3,
        name: 'hari',
        email: 'hari@test.com'
    }
]
const server = http.createServer((req, res) =>{
    res.writeHead(200, {"Content-Type": 'application/json'});
    res.end(JSON.stringify(users))
})

server.listen(4500, ()=>{
    console.log("server running on port 4500")
})