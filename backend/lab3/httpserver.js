import http from "http";
const server=http.createServer((req,res)=>{
    const url=req.url;
    const method=req.method;
    if(url=="/msg" && method=="GET")
    {
        res.write("This is my first server");
        res.end();
    }
});
server.listen(3000,()=>{
    console.log('Server is running');
});