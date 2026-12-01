import pkg from 'whatsapp-web.js';
const { Client, LocalAuth } = pkg;
import qrcode from 'qrcode-terminal';
import express from 'express';

const app = express();
app.get('/', (req, res) => res.send('Bot da Sophia online! ✅'));
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Servidor ligado na porta ' + PORT));

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: { headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] }
});

client.on('qr', qr => {
    console.log('QR CODE:');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => console.log('✅ Bot conectado!'));

client.on('message', async msg => {
    const texto = msg.body.toLowerCase().trim();
    if (texto.includes('bom dia')) { msg.reply('Bom dia! ☀️ Como você tá hoje?'); return; }
    if (texto.includes('boa tarde')) { msg.reply('Boa tarde! 🌤️ Já tomou água hoje?'); return; }
    if (texto.includes('boa noite')) { msg.reply('Boa noite! 🌙 Descansa bem!'); return; }
    if (texto === 'oi' || texto === 'ola' || texto === 'opa') { msg.reply('Oii! 🥰 Digita *!menu* pra ver o que eu sei fazer!'); return; }
    if (texto.includes('obrigado') || texto.includes('obg') || texto.includes('valeu')) { msg.reply('De nadaaa! 💛'); return; }
});

client.initialize();
