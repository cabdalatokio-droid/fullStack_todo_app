

import {port} from"./config/config.js"
import dbConnected from "./config/db.js";

import createdApp from "./app.js";

const startServer=async()=>{
try {
    dbConnected();
  const app=createdApp()
  app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);

});
  
} catch (error) {
   console.error("Server startup failed:", error);
    process.exit(1);
  
}

}

startServer();


