import express from 'express';
import './config/dotenv.js'
import giftsRouter from './routes/gifts.js'
import cors from 'cors'

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors())
app.use('/gifts', giftsRouter)
//app.use('/public', express.static('./public')) // Serve static files from the 'public' directory
//app.use('/scripts', express.static('./public/scripts')) // Serve static files from the 'public/scripts' directory

app.get('/', (req, res) => {
  res.status(200).send('<h1 style="text-align: center; margin-top: 50px;">UnEarthed API</h1>')
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})