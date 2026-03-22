import express from "express";
import ejs from "ejs";
const port = 3000;
const app = express();
app.listen(port, ()=>{
    console.log(`Listening on port ${port}`);
});

app.get("/", (req, res)=>{
    const d = new Date();
    var date = d.getDay();
    var type = "a weekday";
    var adv = "its time to work hard";
    if(date===0||date===6){
        type = "a weekend";
        adv = "its time to have fun";
    }
    res.render("index.ejs", {
        dayType: type,
        advice: adv,
    });
})