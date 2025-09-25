import express from "express"
import {write,read} from "./db.js"

const app = express()

app.use(express.json())

// get information all.
app.get("/books", async (req,res)=>{
    try{
    const data = await read();

    res.status(200).json({ data, message: "OK" })


    }catch(err){

        res.status(500).send(`Tizim xaatosi: ${err}`)

    }
}); 

// get information by id
app.get("/books/:id",async(req,res)=>{
    try{
        const {id} = req.params;
        const data = await read()
        const index = data.findIndex((user)=>user.id === id );

        if(index === -1){
            return res.status(404).send(`${index} bunday id mavjud emas.`)
        }

        res.status(200).send(data[index])

    }catch(err){

        res.status(500).send(`Tizim xatoligi: ${err}`)
    }
})

// create information
app.post("/books",async (req,res)=>{
    try{
        const {title,author,year} = req.body

        if(!title || !author || !year){
            return res.send("title,author va year maydonlarni majburiy to'ldirish kerak..")
        }
        const data = await read()
        let info = {id:Math.random().toString(36).substr(2,9),title,author,year}
        data.push(info)

        await write(data)
        res.send(info)

    }catch(err){
        res.status(500).send(`Tizim xatoligi: ${err}`)
    }
})

// update information
app.put("/books/:id",async (req,res)=>{
    try{
        const {id} = req.params
        const {title,author,year} = req.body
        const data = await read()
        let index = data.findIndex((user)=>user.id === id)

        if(index == -1){
            return res.status(404).send(`${id} bunday id mavjud emas.`)
        }
        
        let info = data[index]
        if(title !== undefined){
            info.title = title
        }else if(author !== undefined){
            info.author = author
        }else if(year !== undefined){
            info.year = year
        }
        
        data[index] = info 

        await write(data)

        res.send(info)

    }catch(err){
        res.status(500).send(`Server xatosi ${err}`)
    }
})

// delete  one information

app.delete("/books/:id", async (req,res)=>{
    try{
        const {id} = req.params
        const data = await read()

        let index = data.findIndex((user)=>user.id === id)

        if(index == -1){
            return res.status(404).send(`${id} bunday id mavjud emas.`)
        }

        data.splice(index, 1)
        await write(data)
        res.status(200).json({message: "O'chirildi"})
   
    }catch(err){
        res.status(500).json({ message: "Tizim xatoligi", error: err.message });

    }

})

app.listen(3003,()=>{
    console.log("Server runned on port 3003")
})
