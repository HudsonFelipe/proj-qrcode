import prompt from 'prompt';
import { mainPrompt } from './prompts/prompt-main.js';

async function main(){
    prompt.get(mainPrompt, (err, choose) => {
        if(choose.select == 1 ) console.log("Você escolheu a ferramenta QRCODE");
        if(choose.select == 2 ) console.log("Você escolheu a ferramenta PASSWORD");
})
    prompt.start();
}

main();


