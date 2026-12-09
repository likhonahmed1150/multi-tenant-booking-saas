require("dotenv").config()

const { testConnection } = require('./src/DB/index')

const app = require('./src/app')

const PORT = process.env.PORT || 3000;

async function StartServer() {

    try {
        app.listen(PORT, () => {

            console.log(`server is running on port: ${PORT}`)

        })

        await testConnection();

    }catch(err){
       console.error('Database connection failed:', err.message);
       process.exit(1);
    }

   

}

StartServer();

