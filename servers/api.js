const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const app = express();
const db = new sqlite3.Database("./words.db");

app.get("/search", (req,res) => {
    const word = req.query.word;

    db.get("SELECT arpabet FROM words WHERE word = ?",[word], (err,row) => {
        if(err){
            return res.json({error : 'db error'});
        }
        if(!row){
            return res.json({found : false });
        }
        res.json({ found : true, arpabet : row.arpabet })
    })
    
})
app.listen(3000, () => 
        console.log("API is running on port 3000..."))