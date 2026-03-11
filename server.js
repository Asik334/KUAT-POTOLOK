import express from "express";
import fetch from "node-fetch";

const app = express();

app.use(express.json());

app.post("/lead", async (req, res) => {

    const { name, phone } = req.body;

    const lead = [
        {
            name: "Заявка с сайта KUAT POTOLOK",
            custom_fields_values: [
                {
                    field_code: "PHONE",
                    values: [
                        {
                            value: phone
                        }
                    ]
                }
            ]
        }
    ];

    try {

        await fetch("https://YOURDOMAIN.amocrm.ru/api/v4/leads/complex", {
            method: "POST",
            headers: {
                "Authorization": "Bearer YOUR_ACCESS_TOKEN",
                "Content-Type": "application/json"
            },
            body: JSON.stringify(lead)
        });

        res.send({ success: true });

    } catch (err) {

        res.send({ error: err });

    }

});

app.listen(3000, () => console.log("Server running"));