# Building Telentir Agent Persona Playground with Telentir

## Introduction
In this article, I will walk you through the development of the Telentir Agent Persona Playground, a tool designed to showcase configurable settings for personas, languages, voices, and conversation goals using the Telentir voice AI platform.

## Project Goals
The primary goal was to create a safe playground where developers could test and integrate different persona configurations and settings without the risk of affecting live systems.

## Key Features
- **Persona Editor**: A component to edit and configure personas.
- **Language Selector**: Allows switching between various languages seamlessly.
- **Voice Selection**: Choose different voice options for voice agents.
- **Goal Field**: Input and manage goals for conversations.
- **Guardrail Notes**: Document limits and edge cases.
- **Test-Call Action**: Initiate test calls to assess configurations.

## Technical Overview
The playground is built using **Next.js**, **React**, and **TypeScript**. The project is structured to ensure easy integration with the Telentir API for fetching and manipulating persona data.

## API Integration
Integrating with the Telentir API requires valid credentials through the environment variable `TELENTIR_API_KEY`. This ensures that sensitive keys remain server-side and are not exposed in the client code. 

## Security & Privacy
We ensure that sensitive information is never logged, and we adhere to best practices for API integrations to protect user data and comply with privacy standards.

## Conclusion
The Telentir Agent Persona Playground offers valuable insights into developing voice AI agents using Telentir's extensive capabilities. We encourage contributions and feedback from the community to improve and extend this project.

## Explore Further
For more details on the development and operational aspects, visit the GitHub repository or the official Telentir documentation. 

- [GitHub Repository](https://github.com/your-repo-url)
- [Telentir Documentation](https://telentir.com/docs)

## Keywords
- Telentir Personas
- Telentir API
- AI Voice Agent API
- Personas Voice AI