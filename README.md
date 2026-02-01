# Code Reviewer

A simple web application that reviews JavaScript and TypeScript code for readability, structure, and maintainability using the Groq AI API.

This tool is meant for quick feedback and learning, not as a replacement for ESLint or professional static analysis tools.

## Features

- Reviews pasted code using Groq (Llama 3)
- Reports issues as errors, warnings, and suggestions
- Provides basic quality scores
- Clean and simple UI
- Uses Groq’s free API tier

## Requirements

- Node.js 18 or higher
- npm or yarn
- Groq API key (free)

Get your key from:
https://console.groq.com

## Installation

npm install

## Groq API Key Setup

1. Go to https://console.groq.com
2. Create a free account
3. Generate an API key
4. Copy the key (starts with gsk_)

You will paste this key into the app when it runs.

## Run Locally

npm start

Open in your browser:
http://localhost:4200

How to use:
1. Paste your Groq API key
2. Paste your code
3. Click Review Code

## Build for Production

npm run build

Build output:
dist/code-reviewer/browser

## Deployment (Vercel)

1. Push the project to GitHub
2. Import the repository into Vercel
3. Deploy

## Tech Stack

- Angular 17
- TypeScript
- Tailwind CSS
- Groq API (Llama 3)

## Notes

- This tool does not execute user code
- Code is analyzed as text only
- API keys are not stored permanently

## License

MIT
