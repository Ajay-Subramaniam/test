import express from 'express'
import cors from 'cors'

const app = express()

app.use(cors())

app.get('/health',(req,res)=>{
   console.log('health endpoin triggerd')
   res.send({'msg':'healthy'})
})

app.listen(3000,()=>{
   console.log('server running at 3000')
})