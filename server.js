// 1. SERVER CONFIGURATION
const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// 2. TOOL LOGIC
function convertToCaps(text) {
    if (typeof text !== "string") {
        throw new Error("Input must be a string.");
    }

    return text.toUpperCase();
}

// 3. DISCOVERY ENDPOINT
app.get("/mcp-tools", (req, res) => {
    res.json({
        tools: [
            {
                name: "convertToCaps",
                description: "Converts a given string of text to all uppercase.",
                parameters: {
                    type: "object",
                    properties: {
                        text: {
                            type: "string",
                            description: "The text to be converted."
                        }
                    },
                    required: ["text"]
                }
            }
        ]
    });
});

// 4. ACTION ENDPOINT
app.post("/mcp-actions/convertToCaps", (req, res) => {
    const { text } = req.body ?? {};

    if (typeof text !== "string") {
        return res.status(400).json({
            error: "Input must be a string."
        });
    }

    try {
        const result = convertToCaps(text);

        res.json({
            result: result
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// 5. START SERVER
app.listen(PORT, "127.0.0.1", () => {
    console.log(
        `My custom tool server is running on http://localhost:${PORT}`
    );
});