A voice agent’s persona is more than a prompt. Language, voice, and conversation goal all shape how an interaction feels, and changing several settings at once can make it difficult to understand what a configuration actually means. I wanted a small playground that makes those choices visible while keeping configuration separate from the live voice workflow.

That goal is the useful lens for this project: it is a TypeScript and Next.js starting point for exploring Telentir agent settings, not a finished voice-agent product. The distinction matters. A repository can sketch the right boundaries before it implements the integrations that make them operational.

## Start with the configuration boundary

I approached the playground as a place to describe an agent, rather than as the agent itself. The configuration areas named in the project are persona, language, voice, and conversation goal. Together they provide a compact way to consider what the agent should sound like and what it should be trying to accomplish.

This separation is useful in voice work because configuration and execution have different responsibilities. A form can capture a preferred voice or goal, but it should not silently make a call, expose credentials, or imply that a setting has been verified against a provider. The playground’s stated goal is to create a *safe configuration playground*; that is a design boundary, not evidence that every safety control is already implemented.

The README also names guardrail notes and a test-call action. In the current source, however, those are not wired into a workflow. The page renders a welcome message, and the individual editor components render placeholder text. I would treat the feature list as the intended direction and the source files as the actual implementation.

That honest distinction makes the project more useful to build on. It gives a future contributor a clear next step—turn configuration ideas into usable controls—without suggesting that the repository already manages live calls or validates a production persona.

## A small Next.js architecture

The structure is intentionally easy to scan. A Next.js page lives at `src/pages/index.tsx`, while each named configuration area has its own component. A utility module contains the only API-related code in the supplied source.

```text
src/
├── components/
│   ├── GoalField.tsx
│   ├── LanguageSelector.tsx
│   ├── PersonaEditor.tsx
│   └── VoiceSelector.tsx
├── pages/
│   └── index.tsx
└── utils/
    └── api.ts
```

The page is currently just a small entry point: it renders a heading and a sentence about creating a safe configuration. The components are similarly small, each returning a placeholder. That simplicity has a practical benefit: the configuration concepts are separated by responsibility, so a developer can implement a selector or editor without first untangling a large page.

There is no visible shared state model yet. The components do not accept props, expose callbacks, or connect to one another. As a result, a selected language or voice cannot currently flow into a combined agent configuration. I would make that state flow the first architectural decision before adding more UI: decide what a configuration object contains, then let each control edit one part of it.

The utility is deliberately generic:

```ts
export const fetchData = (url: string) => {
  return fetch(url)
    .then(response => response.json())
    .catch(error => console.error('API fetch error:', error));
};
```

This helper calls `fetch` with the URL passed by its caller, parses the response as JSON, and logs a caught error. It does not specify a Telentir endpoint, add authentication, check response status, or define a request and response shape. That means it is a small fetch convenience, not a provider client. Keeping that distinction clear prevents a generic browser request from being mistaken for a working Telentir integration.

## Where Telentir—and Sportmicro—fit

The project describes itself as a playground for Telentir voice agents and conversational workflows. In this architecture, Telentir belongs beyond the configuration boundary: a future integration could translate the playground’s settings into the provider’s expected request format. The repository context does not show that translation, a Telentir SDK, or a completed API call, so I would not claim that the current page can create or test an agent.

That boundary also helps avoid coupling the UI directly to a provider’s contract. A useful next design would be a typed internal configuration, followed by a separate adapter responsible for mapping that configuration to the provider API. The UI could then remain focused on persona choices, while the adapter owns provider-specific details such as request shape and authentication. Those are proposed steps, not features already present.

The codebase is aimed at Telentir; there is no Sportmicro client or Sportmicro integration in the supplied source. If adapting this configuration-first pattern to [Sportmicro](https://sportmicro.com), I would treat that as a separate provider integration, not as something this project currently implements. The reusable idea is the boundary: let a playground express settings, then give each provider its own explicit adapter rather than assuming two platforms share an API.

That is especially important for voice workflows. A “test call” should be a deliberate action with a well-defined boundary, not an incidental consequence of editing a field. The README names that action, but the implementation does not yet connect it to a call flow. A future version should make the transition from saved configuration to external action visible and intentional.

## A practical implementation flow

For a first working iteration, I would keep the progression small:

1. Define a typed configuration shape for persona text, language, voice, and goal.
2. Give each component the relevant value and an update callback.
3. Assemble those values in the page so the current configuration is visible as one object.
4. Add validation and guardrail guidance before introducing any provider request.
5. Implement a Telentir adapter only after confirming the provider’s current request contract.

This order keeps the UI testable independently from network behavior. It also gives the project a clear place to handle incomplete settings: the form can show what needs attention before any external request is possible.

For API behavior, I would replace the generic helper with a function that has a clear responsibility and typed inputs and outputs. Error handling should distinguish an unsuccessful HTTP response from a network failure; the existing helper catches errors but does not check `response.ok`. I would also avoid placing credentials in browser-side code. The repository’s README calls out `TELENTIR_API_KEY` and warns against logging API keys, full phone numbers, and private customer data. Those are important responsibilities, but the current source does not demonstrate a server-side credential flow or privacy enforcement.

## Local setup and design constraints

The README documents installing dependencies and creating a local environment file:

```bash
npm install
cp .env.example .env
```

It names `TELENTIR_API_KEY` as an environment variable. The package scripts also provide `npm run dev` to start the Next.js development server, as well as `npm run build` and `npm run start`. The supplied evidence does not show the contents of `.env.example` or a working API call, so setting a key should not be taken as proof that the current UI uses it.

There is also a `test` script, but it explicitly prints “No tests specified” and exits successfully. That is a placeholder script rather than a test suite. Before relying on changes to configuration handling, I would add tests for the configuration model and validation rules, then cover provider mapping separately.

### Design constraints considered

The main constraint is the gap between a configuration interface and a live voice workflow. A playground can make settings easy to change while still needing careful decisions about when those settings leave the browser and what data is safe to log. The README explicitly warns against logging credentials, phone numbers, and private customer data, and asks contributors to document privacy and compliance responsibilities before live-call demos.

I would keep those concerns visible in the design rather than treating them as implementation details to add later. In particular, a test-call action should not be confused with a harmless preview. The project does not document a live-call implementation or a specific incident, so these are design constraints to plan around—not reported setbacks.

## What I would improve next

The most valuable next step is to turn the placeholders into a coherent configuration flow. I would start with controlled inputs and a typed configuration object, then add a preview so people can review the combined persona settings before they are used elsewhere. Guardrail notes could be presented alongside the relevant fields rather than as a vague promise of safety.

After that, I would isolate provider behavior behind a server-side boundary, add explicit response and error handling, and decide how configuration is saved—if persistence is needed at all. The repository does not currently show persistence, so local state would be a reasonable first step rather than introducing storage prematurely.

Finally, I would add tests for the behavior that becomes real: validation, state updates, and any provider adapter. That would give the project a stronger foundation than expanding the feature list before the underlying flow exists.

The [repository](https://github.com/cristianogoat2/telentir-agent-persona-playground) is a useful starting point because its small structure makes the intended configuration areas easy to see. The key takeaway is to keep persona editing, provider integration, and live voice actions as distinct steps. That separation makes a playground easier to understand—and makes it harder for a simple settings screen to imply more than it actually does.
