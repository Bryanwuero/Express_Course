import express from 'express'
import type { NextFunction, Request, Response } from 'express'

const app = express()


app.use(express.json())


// Middleware functions
const middleware = ({name}:{name: string})=> {
   return  (req: Request, res: Response, next:NextFunction)=>{
        res.locals.name = name

        next()
    }
}

app.use(middleware({name: 'Bryan does tech'}))

app.get('/api/books/:booksId/:authorId', (req, res)=>{
    console.log(res.locals.name)
    res.send(res.locals.name)
})

// URL encoded bodies
// app.use(express.urlencoded({extended: true}))


// Error handling
app.get('/error',()=>{
    throw new Error(errpr)
})

//Json example
app.get('/', (req:Request, res:Response)=>{
    return res.json({
        success: true,
        name: 'BryanDoesTech'
    })
})

// redirect example
app.get('/', (req:Request, res:Response)=>{
    return res.redirect('http//:www.example.com')
})

// several Requests in 1
app.route('/api/books')
.get((req: Request, res: Response)=>{
    res.send('You made a GET request')
}).post((req: Request, res: Response)=>{
    res.send('You made a POST request')
}).put((req: Request, res: Response)=>{
    res.send('You made a PUT request')
}).all((req: Request, res: Response)=>{
    res.send('You made a X request')
})

app.get('/api/books/:bookId/:authorId', (req, res)=>{
    console.log('params', req.params)
    res.send(req.params)
})

app.post('/api/data', (req:Request, res:Response) => {
    res.status(200).json({
        message: "¡Recibido!",
        receivedData: req.body
    });
});
 

app.all('api/all', (req:Request, res:Response)=>{
    res.sendStatus(200)
})
app.listen(8080, ()=>{
    console.log('Aplication listening at http://localhost:8080')
})