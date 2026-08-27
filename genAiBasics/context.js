import { GoogleGenAI } from "@google/genai";
import readlineSync from "readline-sync";
import dontenv from 'dotenv';

dontenv.config();

const APIKEY = process.env.APIKEY;

const ai = new GoogleGenAI({ apiKey: APIKEY });


 const chat = ai.chats.create({
        model:"gemini-3.6-flash",
        history :[]
    });


async function main() {
    const userProblem = readlineSync.question("Ask me a question -->");
    const respone = await chat.sendMessage({
        message : userProblem,
    });
    console.log(respone.text);

    main();
}

main();
