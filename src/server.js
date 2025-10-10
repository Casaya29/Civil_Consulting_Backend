import express from "express";
import { Resend } from "resend";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config(); // lee las variables del archivo .env

const app = express();
app.use(cors());
app.use(express.json());

// Inicializa Resend con tu API key
const resend = new Resend(process.env.RESEND_API_KEY);

// Ruta para recibir datos del formulario
app.post("/send", async (req, res) => {
  const { nombre, correo, mensaje } = req.body;

  try {
    // Envía el correo usando Resend
    await resend.emails.send({
      from: "Civil Consulting <no-reply@kmcdv.info>", // remitente 
      to: "civilasesoria100@gmail.com", // Correo  de la empresa
      subject: `Nuevo mensaje de ${nombre}`,
      html: `
        <h2>Nuevo mensaje del formulario</h2>
        <p><b>Nombre:</b> ${nombre}</p>
        <p><b>Correo:</b> ${correo}</p>
        <p><b>Mensaje:</b> ${mensaje}</p>
      `,
    });

    res.status(200).send("✅ Mensaje enviado correctamente");
  } catch (err) {
    console.error("❌ Error al enviar mensaje:", err);
    res.status(500).send("❌ Error al enviar mensaje");
  }
});

// Levantar servidor
app.listen(5000, () => {
  console.log("Servidor corriendo en http://localhost:5000");
});



