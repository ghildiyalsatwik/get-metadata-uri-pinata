import express from 'express'
import dotenv from 'dotenv'
dotenv.config()
import pinataSDK from '@pinata/sdk'
import cors from 'cors'

const app = express()

app.use(cors())

app.use(express.json())

const PORT = process.env.PORT

const pinata = new pinataSDK(process.env.API_KEY, process.env.API_SECRET)

app.post('/uri', async (req, res) => {

    const metadata = req.body

    try {

        const result = await pinata.pinJSONToIPFS(metadata, {pinataMetadata: {name: `${metadata.name}_metadata`}})

        res.json({uri: `https://gateway.pinata.cloud/ipfs/${result.IpfsHash}`})

        
    } catch(err) {

        res.status(500).json({error: 'Pinata upload failed', details: err || err.message})
    }


})


app.listen(PORT, () => {

    console.log(`Server listening at PORT: ${PORT}`)

})