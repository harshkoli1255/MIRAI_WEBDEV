import express from "express"
import axios from 'axios';
const app = express();
const port = 80;
const invokeUrl = "https://integrate.api.nvidia.com/v1/chat/completions";
const API_KEY = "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";

app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.set("view engine", "ejs");


async function run(userPrompt) {
    try {
        const res = await axios.post(invokeUrl, {
            model: "meta/llama-3.1-70b-instruct",
            messages: [{ role: "user", content: userPrompt }],
        }, {
            headers: { Authorization: `Bearer ${API_KEY}` }
        });
        return res.data.choices[0].message.content;
    } catch (err) {
        return "Error: " + err.message;
    }
}

app.get("/", (req, res) => {
    res.render("index");
})

app.post("/ask", async (req, res) => {
    let {userQuery}  = req.body;
    // res.send( await sendToAI(userQuery));
    let result = await run(userQuery);
    // console.log(result);
    res.send(result);
})

app.listen(port, () => {
    console.log(`port is listening at ${port}`)
})