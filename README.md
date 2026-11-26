# My First MCP Server

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![MCP](https://img.shields.io/badge/Protocol-MCP-blue)
![OpenAI](https://img.shields.io/badge/OpenAI-Codex-412991)

## Project Overview

My First MCP Server is an educational AI Engineering project
designed to demonstrate how to build, test, and integrate
custom tools using the Model Context Protocol (MCP).

The project explores two approaches to exposing custom tools:

- A REST API implementation using Node.js and Express.
- A standard MCP Server using the official MCP SDK.

Both implementations provide a simple text transformation
tool called `convertToCaps`.

The MCP implementation has been successfully tested with
MCP Inspector and integrated with OpenAI Codex CLI,
allowing an AI assistant to execute a custom tool through
natural language instructions.

## Project Objectives

- Understand client-server architecture.
- Build custom tools for AI applications.
- Understand tool discovery and tool execution.
- Implement the Model Context Protocol.
- Validate MCP communication using MCP Inspector.
- Integrate a custom MCP Server with OpenAI Codex.
- Practice AI-assisted software development.
- Apply Git and GitHub version control practices.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| JavaScript | Server and tool logic |
| Express | REST API development |
| MCP SDK | Model Context Protocol implementation |
| Zod | Input schema definition and validation |
| MCP Inspector | MCP testing and debugging |
| OpenAI Codex CLI | AI assistant and MCP integration |
| Git | Version control |
| GitHub | Remote repository hosting |

## Project Structure

```text
my-first-mcp-server/
├── .gitignore
├── mcp-server.mjs
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

| File | Description |
|---|---|
| server.js | Educational REST API implementation |
| mcp-server.mjs | Standard MCP Server implementation |
| package.json | Project configuration and dependencies |
| package-lock.json | Dependency version management |
| .gitignore | Git exclusion rules |
| README.md | Project documentation |

## Architecture

### Version 1 - REST API

The first implementation demonstrates the fundamental
concepts of tool discovery and execution through HTTP.

```mermaid
flowchart TD
    A[HTTP Client] --> B[Express Server]
    B --> C[GET /mcp-tools]
    B --> D[POST /mcp-actions/convertToCaps]
    C --> E[Tool Definition]
    D --> F[convertToCaps Function]
    F --> G[JSON Response]
```

This version illustrates MCP-like concepts using REST,
but it does not implement the official MCP protocol.

### Version 2 - Standard MCP Server

The second implementation uses the official MCP SDK
and the STDIO transport.

```mermaid
flowchart TD
    A[User Prompt] --> B[OpenAI Codex]
    B --> C[MCP Client]
    C <-->|JSON-RPC over STDIO| D[Custom MCP Server]
    D --> E[convertToCaps Tool]
    E --> D
```

The MCP SDK handles protocol communication, tool
registration, discovery, and execution.

## Prerequisites

Before running the project, make sure you have:

- Node.js and npm
- Git
- A terminal or Visual Studio Code

For AI integration:

- OpenAI Codex CLI
- An authenticated Codex session

## Installation

Clone the repository:

```bash
git clone https://github.com/lrvillarreal/my-first-mcp-server.git
```

Navigate to the project directory:

```bash
cd my-first-mcp-server
```

Install the project dependencies:

```powershell
npm.cmd ci
```

On macOS or Linux, use `npm ci` instead.

## Version 1 - Running the REST API

Start the Express server:

```bash
node server.js
```

The server will run locally at:

```text
http://localhost:3000
```

### Tool Discovery

Open the following endpoint in your browser:

```text
http://localhost:3000/mcp-tools
```

The endpoint returns the available tool definitions,
including their names, descriptions, and parameters.

### Tool Execution

Open a second PowerShell terminal and execute:

```powershell
Invoke-RestMethod `
  -Uri "http://localhost:3000/mcp-actions/convertToCaps" `
  -Method Post `
  -ContentType "application/json" `
  -Body '{"text":"Hello AI Engineering"}'
```

Expected response:

```json
{
  "result": "HELLO AI ENGINEERING"
}
```

## Version 2 - Running the MCP Server

The standard MCP Server implements a custom tool
using the official MCP SDK.

### Available Tools

| Tool | Description | Input |
|---|---|---|
| convertToCaps | Converts text to uppercase | text: string |

Example input:

```json
{
  "text": "Hello AI Engineering"
}
```

Example MCP response:

```json
{
  "content": [
    {
      "type": "text",
      "text": "HELLO AI ENGINEERING"
    }
  ]
}
```

## Testing with MCP Inspector

Run MCP Inspector from the project directory:

```powershell
npx.cmd @modelcontextprotocol/inspector node mcp-server.mjs
```

On macOS or Linux, use `npx` instead of `npx.cmd`.

Once MCP Inspector opens:

1. Connect to the MCP Server.
2. Navigate to the Tools section.
3. Select `convertToCaps`.
4. Enter a text value.
5. Execute the tool.
6. Verify the returned result.

The following MCP operations were successfully validated:

- initialize
- notifications/initialized
- tools/list
- tools/call

## Integration with OpenAI Codex

### Step 1 - Verify Codex Installation

```powershell
codex.cmd --version
```

### Step 2 - Verify Authentication

```powershell
codex.cmd login status
```

### Step 3 - Register the Custom MCP Server

From the project directory, execute:

```powershell
codex.cmd mcp add my-first-mcp-server -- node "$($PWD.Path)\mcp-server.mjs"
```

### Step 4 - Verify MCP Registration

```powershell
codex.cmd mcp list
```

### Step 5 - Start Codex

```powershell
codex.cmd
```

Use the following command inside Codex to inspect the
available MCP servers:

```text
/mcp
```

### Step 6 - Execute the Custom Tool

Example prompt:

> Use the convertToCaps tool from my-first-mcp-server
> to convert the following text to uppercase:
> "I am building my first custom MCP server using Codex".
> Execute the MCP tool instead of converting the text yourself.

Verified tool execution:

```text
Called my-first-mcp-server.convertToCaps(
    {"text":"I am building my first custom MCP server using Codex"}
)
```

Result:

```text
I AM BUILDING MY FIRST CUSTOM MCP SERVER USING CODEX
```

## Testing and Validation

| Test | Status |
|---|---|
| REST API Server | Passed |
| REST Tool Discovery | Passed |
| REST Tool Execution | Passed |
| MCP Server Initialization | Passed |
| MCP Tool Discovery | Passed |
| MCP Tool Execution | Passed |
| MCP Inspector Integration | Passed |
| Codex CLI Integration | Passed |
| AI Tool Calling | Passed |
| GitHub Repository Publication | Passed |

## Security and Design Considerations

- The REST API is restricted to the local machine.
- The MCP Server uses local STDIO communication.
- Input parameters are validated before execution.
- The tool performs a non-destructive operation.
- No custom API keys are required for the tool itself.
- Environment files and dependencies are excluded
  from Git through .gitignore.

This project is intended for local educational use.
A production implementation would require additional
security, authorization, monitoring, and testing.

## Key Learning Outcomes

This project demonstrates practical experience in:

- AI-assisted software development
- Client-server architecture
- REST API development
- Model Context Protocol
- Custom AI tool development
- JSON-RPC communication
- STDIO transport
- Tool discovery and execution
- AI Tool Calling
- Input validation
- MCP debugging
- Git and GitHub workflows
- Command-line interfaces

## Potential Business Applications

The same architectural pattern could be extended to
develop custom MCP tools for:

- Manufacturing KPI analysis
- Financial planning and analysis
- Maintenance management
- Database queries
- Excel data processing
- Invoice processing
- Budget variance analysis
- Business process automation

## Future Improvements

- Add additional custom tools.
- Integrate structured data sources.
- Implement database connectivity.
- Add automated unit and integration tests.
- Implement Streamable HTTP transport.
- Add authentication and authorization.
- Develop business-oriented MCP tools.
- Explore multi-tool AI agent workflows.

## Development Methodology

This project was developed as part of an AI Engineering
learning journey using AI-assisted software development.

The development process included:

1. Understanding the problem and requirements.
2. Designing the server architecture.
3. Implementing the REST API.
4. Implementing the standard MCP Server.
5. Testing and debugging.
6. Integrating the server with an AI assistant.
7. Managing source code with Git.
8. Publishing the project on GitHub.

## Resources

- [Model Context Protocol](https://modelcontextprotocol.io/)
- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)
- [MCP Inspector](https://github.com/modelcontextprotocol/inspector)
- [OpenAI Codex](https://developers.openai.com/codex/)
- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [GitHub CLI](https://cli.github.com/)

## Author

**Luis Villarreal**

Mechatronics Engineer | Operations & FP&A Specialist |
AI Engineering Learner

[GitHub Portfolio](https://github.com/lrvillarreal)

---

Built as part of my AI Engineering learning journey,
exploring how artificial intelligence can interact with
custom tools and real-world business systems.
