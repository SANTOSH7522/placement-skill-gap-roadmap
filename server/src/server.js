import 'dotenv/config';
import app from './app.js';
import {connectDatabase,disconnectDatabase} from './config/database.js';
const port=Number(process.env.PORT)||5000;
await connectDatabase();
const server=app.listen(port,()=>console.log(`PlacementPath API listening on ${port}`));
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>{server.close(async()=>{await disconnectDatabase();process.exit(0);});});
