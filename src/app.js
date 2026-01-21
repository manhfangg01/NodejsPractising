import express from 'express'
import morgan from 'morgan';
import helmet from 'helmet';
import compression from 'compression';

const app = express();


// init middlewares
app.use(morgan("dev"))  // thư viện hỗ trợ logging request
// morgan("combined") --> dành cho production
app.use(helmet()) // bảo mật header khỏi bị khai thác
app.use(compression())  // giúp nén các phản hồi HTTP (HTTP responses) trước khi gửi chúng đến trình duyệt của người dùng.

// init db

// init routes
app.get('/', (req, res, next )=>{
    return res.status(200).json({
        message:"Hello javascript !"
    })
})

// handling errors

export default app;