import app from "./src/app.js"
const gracefulShutdown = (signal) => {
  console.log(`Nhận tín hiệu ${signal}. Đang đóng Server...`);
}

    
const port = 8001;
const server = app.listen(port, () => console.log(`Server is listening at localhost:${port}`));

process.on('SIGINT', ()=> {
  server.close(() => gracefulShutdown("SIGNIT"))
})  