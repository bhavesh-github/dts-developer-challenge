import express from 'express';
import * as path from 'path';
import nunjucks from 'nunjucks';
import indexRouter from './routes/index';

// 1. Initialise the central Express Application instance
const app = express();

// 2. Setup Parse Middlewares so Express can read incoming HTML Form payloads
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. Serve up static client assets (CSS / JS layouts) out of your asset trees
app.use(express.static(path.join(__dirname, 'assets')));

// 4. Configure the Nunjucks Server-Side HTML Rendering Engine context
nunjucks.configure([
    path.join(__dirname, 'views'),              // Looks inside dist/views/ (Production)
    path.join(process.cwd(), 'src/main/views') // Looks inside src/main/views/ (Development fallback)
], {
    autoescape: true,
    express: app,
    noCache: true
});

app.set('view engine', 'njk');

// 5. Inject your Custom CRUD Task router right into the main routing matrix
app.use('/', indexRouter);

// 6. Explicitly export the module so your server.ts listener bootstrapper can read it
export { app };
export default app;
