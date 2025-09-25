import fs from "fs/promises";
import { json } from "node:stream/consumers";
const filePath = "./books.json";

export async function read() {
    try{
       await fs.access(filePath).catch(async ()=>{
        await fs.writeFile(filePath,JSON.stringify([]))
       })
       const info = await fs.readFile(filePath,"utf-8");
       return JSON.parse(info)
    }catch(err){
        throw new Error("File ni oqishda xatolik mavjud.",err.message);
    }
}

export async function write(data) {
    try {
        await fs.writeFile(filePath, JSON.stringify(data, null, 2));
    } catch(err) {
        throw new Error("Faylga yozishda xatolik mavjud: " + err.message);
    }
}


