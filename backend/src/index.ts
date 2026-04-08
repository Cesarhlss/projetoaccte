import express, { Express, Request, Response } from 'express';
import sequelize from './config/database';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRoutes from './routes/api.routes';

// Carrega as variáveis de ambiente do arquivo .env
dotenv.config();

// ============================================================================
// CONFIGURAÇÃO DA APLICAÇÃO
// ============================================================================

const app: Express = express();
const port = process.env.PORT || 3001;

// ============================================================================
// MIDDLEWARES
// ============================================================================

// Habilita CORS - permite requisições de outros domínios
app.use(cors());

// Middleware para parsear JSON no corpo das requisições
app.use(express.json());

// ============================================================================
// ROTAS
// ============================================================================

// Usa as rotas definidas em api.routes.ts para o caminho /api
app.use('/api', apiRoutes);

// ============================================================================
// MIDDLEWARE DE TRATAMENTO DE ERROS
// ============================================================================

/**
 * Middleware global para tratamento de erros
 * IMPORTANTE: Este middleware deve estar por último no código
 */
app.use((err: any, req: Request, res: Response, next: express.NextFunction) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message
  });
});

// ============================================================================
// INICIAR O SERVIDOR
// ============================================================================

/**
 * Sincroniza o banco de dados e inicia o servidor
 */
sequelize.sync()
  .then(() => {
    app.listen(port, () => {
      console.log(`Servidor rodando em http://localhost:${port}`);
      console.log('Banco de dados sincronizado com sucesso.');
    });
  })
  .catch(err => {
    console.error('Falha ao conectar ao banco de dados:', err);
  });