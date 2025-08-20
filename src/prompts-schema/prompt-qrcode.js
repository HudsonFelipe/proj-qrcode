import chalk from 'chalk';
import message from 'prompt';

const promptQRCode = [
    {
        name: "link",
        description: chalk.yellow("Digite o link para gerar o QR Code"),
    },
    {
        name: "type",
        description: chalk.yellow("Escolha o tipo de QR Code (1- NORMAL, (2- TERMINAL"),
        pattern: /^[1+2]+$/,
        message: chalk.red("Escolha apenas entre 1 e 2 "),
        required: true,
    },
    
];

export default promptQRCode;