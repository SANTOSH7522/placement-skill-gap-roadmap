import mongoose from 'mongoose';
let connected=false;
export const isDbConnected=()=>connected&&mongoose.connection.readyState===1;
export async function connectDatabase(uri=process.env.MONGODB_URI){if(!uri)return false;mongoose.connection.on('connected',()=>{connected=true});mongoose.connection.on('disconnected',()=>{connected=false});mongoose.connection.on('error',()=>{connected=false});try{await mongoose.connect(uri,{serverSelectionTimeoutMS:5000,connectTimeoutMS:5000});connected=true;return true}catch{connected=false;return false;}}
export async function disconnectDatabase(){connected=false;try{await mongoose.disconnect()}catch{}}
