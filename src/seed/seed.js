 
import fs from "fs/promises";

import prismaClient from "../constantes/prisma.js";
// import { PrismaClient } from "@prisma/client";

async function runSeed(){

    try {
        const fichier= await fs.open("src/seed/data.json");
        const data= await fichier.readFile({
            encoding: "utf-8"
        });
        const jsonData=JSON.parse(data);

        await prismaClient.artwork.createMany({
            data: jsonData
        })

        fichier.close();

    } catch (error) {

        console.error(error);

        console.log("crashe  de seeder");
        
    }
}

runSeed();

console.log("tobi");

