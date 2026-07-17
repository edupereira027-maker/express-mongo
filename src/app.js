import express from 'express';
import conectaMongoDB from './config/dbConnect.js';
import routes from './routes/index.js';

const conexao = await conectaMongoDB();

//conexao.on("error", console.error.bind(console, "Erro de conexão:"));
//conexao.once("open", () => {
//  console.log("Conexão com o MongoDB estabelecida com sucesso!");
//});

const app = express();
app.use(express.json());

routes(app);

export default app;