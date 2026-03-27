require("dotenv").config()

const express = require('express')
const app = express()
const PORT = process.env.PORT || 8000;

app.get('/', (req, res) => {
    res.send(`Docker API running on PORT ${PORT}.`);
});
app.get('/api', (req, res) => {
    res.json({status: "success", port: PORT});
});

app.listen(PORT, ()=>{
    console.log(`Server running on the port ${PORT}`);
});