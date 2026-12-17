# Telentir Agent Persona Playground

## Overview
This open-source project demonstrates persona patterns for Telentir voice agents and conversational workflows. Create a safe configuration playground for persona, language, voice, and conversation-goal settings.

## Features
- **Persona Editor**
- **Language Selector**
- **Voice Selection**
- **Goal Field**
- **Guardrail Notes**
- **Test-Call Action**

## Installation
To get started with the Telentir Agent Persona Playground:
1. Clone this repository.
2. Install dependencies using:
   ```bash
   npm install
   ```
3. Create a `.env` file from the `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Set up your API credentials in the `.env` file.

## Environment Variables
Make sure to include the following environment variables in your `.env` file:
- `TELENTIR_API_KEY`

## API Usage
Refer to the [Telentir API documentation](https://telentir.com/docs) for details on API endpoints and usage.

## Project Structure
```plaintext
/
├── .env.example
├── .gitignore
├── LICENSE
├── README.md
├── package.json
└── src/
    ├── components/
    ├── pages/
    └── utils/
```

## Security & Compliance
Be aware that logging sensitive information, including API keys, full phone numbers, and private customer data, is not allowed. Document privacy and compliance responsibilities before any live-call demos.

## Contributing
Contributions are welcome! Please refer to the guidelines for contributing in the repository.

## License
This project is licensed under the MIT License. See the LICENSE file for details.

## Powered by [Telentir](https://telentir.com)
Explore Telentir at [telentir.com](https://telentir.com) for more information.