import mongoose from "mongoose";

import { DBURL } from "./config.js";
import chalk from "chalk";


const connectionDB = async () => {

    try {
        // success 
        await mongoose.connect(DBURL);

        console.log(`${chalk.green.bold(`connected to the database: ${DBURL}`)}`);
        
    } catch (error) {
        // error message
        console.log(`${chalk.red.bold( `Error connecting to the database: ${error}`)}`);
        process.exit(1);
        
    }
}


export default connectionDB