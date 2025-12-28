const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

// Usamos LocalAuth para guardar sesión automáticamente
const client = new Client({
    authStrategy: new LocalAuth({ clientId: "bot-lottus" }) // nombre único de tu bot
});

client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
    console.log('📌 Escanea este QR en tu WhatsApp (solo la primera vez)');
});

client.on('ready', () => {
    console.log('🤖 Bot conectado y listo');
});

// Bienvenida automática
client.on('group_join', async (notification) => {
    const chat = await notification.getChat();
    const contact = await notification.getContact();

    const welcomeMsg = `Hola 🌸 Gracias por unirte @${contact.number} a la Comunidad Lottus 🪷✨
Este es un espacio creado para convivir, compartir y crecer junt@s en calma y respeto.
Aquí cada persona es valiosa, como los pétalos de un mismo loto 🌸

🌸 ¿Qué puedes hacer ahora?
— Leer las reglas
— Participar con respeto
— Disfrutar del ambiente

Si tienes dudas o necesitas ayuda, el staff está disponible 🌙✨
Bienvenid@ a casa 💗`;

    chat.sendMessage(welcomeMsg, { mentions: [contact] });
    console.log('✅ Mensaje de bienvenida enviado a', contact.number);
});

client.initialize();
