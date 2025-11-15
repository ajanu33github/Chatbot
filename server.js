import express from "express";
import cors from "cors";


const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyAlwLcN_Cu9pHBM713rg7WNIJeOEPSL3SI"; // tumhari key

app.post("/chat", async (req, res) => {
    const { message, file } = req.body;

    let body = {
        contents: [
            {
                parts: [
                    { text: message },
                    ...(file?.data
                        ? [
                              {
                                  inline_data: {
                                      mime_type: file.mime_type,
                                      data: file.data
                                  }
                              }
                          ]
                        : [])
                ]
            }
        ]
    };

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyAlwLcN_Cu9pHBM713rg7WNIJeOEPSL3SI`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body)
            }
        );

        const data = await response.json();

        if (!data.candidates) {
            return res.json({ reply: "ERROR: " + (data.error?.message || "Unknown error") });
        }

        const reply = data.candidates[0].content.parts
            .map((p) => p.text || "")
            .join(" ");

        res.json({ reply });
    } catch (err) {
        res.json({ reply: "Server Error: " + err.message });
    }
});

app.listen(3000, () => console.log("Backend running on http://localhost:3000"));
