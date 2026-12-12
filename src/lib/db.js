import {promises as fs} from "fs";

const DB_PATH = "data/db.json";

export async function readDb() {
    const raw = await fs.readFile(DB_PATH, "utf-8");
    return JSON.parse(raw); //vuelve json el texto
}

export async function writeDb(data){
    //stringify vuelve string el json, convierte dato sin filtro (null), con 2 espacios de sangria
    await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), "utf-8"); 
}
