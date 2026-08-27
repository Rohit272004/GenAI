import { GoogleGenAI } from "@google/genai";
import readlineSync from "readline-sync";
import dotenv from "dotenv"

dotenv.config();

const APIKEY = process.env.APIKEY;

const ai = new GoogleGenAI({apiKey : APIKEY});

//manually add a;; responses 
// async function main() {
//     const response = await ai.models.generateContent({
//         model: 'gemini-3.6-flash',
//         contents: [ //Add context to the prompts
//             {
//                 role:'user', //initial text 
//                 parts:[{text:"Hi I am Rohit"}]
//             },
//             {
//                 role:'model', //response from the model for 1st text 
//                 parts:[{text:"Hi Rohit! Nice to meet you. How can I help you today?"}]
//             },
//             {
//                 role:"user", //next question
//                 parts:[{text:"Do you know my name"}]
//             },
//             // {
//             //     role :"model",
//             //     parts:[{text :"Yes, you mentioned that your name is Rohit!"}]
//             // }//context should not end with model 
//         ]
//     });
//     console.log(response.text);
// }


//maintain a history array 
let history = [];
async function chat(userProblem) {

    history.push({
        role:"user",
        parts:[{text:userProblem}]
    })

    const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents : history
    });

    //push the respone to maintain the context 
    history.push({
        role:"model",
        parts:[{text:response.text}]
    })

    console.log(response.text);
}

async function main() {
    const userProblem = readlineSync.question("Ask me a question --->");
    await chat(userProblem);
    main();
}

main();