import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";

// 1. CREATE MCP SERVER
function createServer() {

    const server = new McpServer({
        name: "my-first-mcp-server",
        version: "1.0.0"
    });

    // 2. REGISTER CUSTOM TOOL
    server.registerTool(
        "convertToCaps",
        {
            description:
                "Converts a given string of text to uppercase.",

            inputSchema: z.object({
                text: z.string().describe(
                    "The text to be converted."
                )
            }),

            annotations: {
                readOnlyHint: true,
                destructiveHint: false
            }
        },

        // 3. EXECUTE TOOL
        async ({ text }) => {

            const result = text.toUpperCase();

            return {
                content: [
                    {
                        type: "text",
                        text: result
                    }
                ]
            };
        }
    );

    return server;
}

// 4. START MCP TRANSPORT
await serveStdio(createServer);
