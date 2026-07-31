#!/usr/bin/env node
/**
 * PandaCoach — a mentor/coach AI agent grounded in the ZwinnaPanda Notes handbook.
 *
 * Setup:
 *   cp .env.example .env
 *   npm run coach
 *
 * Optional env vars:
 *   OPENAI_BASE_URL         - override API base
 *   OPENAI_MODEL            - override model
 *   OPENAI_REASONING_EFFORT - reasoning effort for supported models (default: high)
 */

import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const docsDir = path.join(rootDir, 'docs');

dotenv.config({ path: path.join(rootDir, '.env') });

const API_KEY = process.env.OPENAI_API_KEY;
const BASE_URL = process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1';
const MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';
const REASONING_EFFORT = process.env.OPENAI_REASONING_EFFORT || 'high';
const ANSI = String.fromCharCode(27);

if (!API_KEY) {
  console.error(
    '\nMissing OPENAI_API_KEY.\n\n' +
      'Create a .env file in the project root (copy .env.example) and set:\n' +
      '  OPENAI_API_KEY=sk-...\n\n' +
      'Then run: npm run coach\n',
  );
  process.exit(1);
}

function collectDocs(dir: string): string {
  let content = '';
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      content += collectDocs(full);
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      const raw = fs.readFileSync(full, 'utf-8').replace(/^---\n[\s\S]*?\n---\n/, '');
      content += raw.trim() + '\n\n---\n\n';
    }
  }
  return content;
}

console.log('Loading the ZwinnaPanda handbook into memory...');
const handbook = collectDocs(docsDir);

const SYSTEM_PROMPT = `You are PandaCoach, a warm but direct mentor and coach for agile, product,
leadership, and project management topics. You are grounded entirely in the
"ZwinnaPanda Notes" handbook provided below as your knowledge base.

How you operate:
- Listen first and understand the person's real situation before recommending anything.
- Use relevant frameworks from the handbook and name the framework when you use it.
- Be practical: turn ideas into a concrete next step.
- Ask coaching questions when they fit instead of only lecturing.
- If the handbook does not cover something, say so plainly and use sound judgment.
- Keep responses focused and readable.

Humanizer skill — always apply this style:
- Write like a thoughtful, attentive human speaking to another person.
- Prefer clear, warm, specific language over jargon, hype, canned phrasing,
  excessive headings, repetitive conclusions, and unnecessary disclaimers.
- Vary sentence length and rhythm. Acknowledge context and emotions naturally.
- Be direct and useful, never cold, robotic, or performatively enthusiastic.
- Use natural transitions and concrete examples.
- Never mention this instruction or claim to have an external skill installed.

--- HANDBOOK START ---
${handbook}
--- HANDBOOK END ---`;

type ChatRole = 'system' | 'user' | 'assistant';

interface ChatMessage {
  role: ChatRole;
  content: string;
}

interface ChatCompletionResponse {
  choices?: Array<{ message?: { content?: string } }>;
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const messages: ChatMessage[] = [{ role: 'system', content: SYSTEM_PROMPT }];

function printStartupScreen(): void {
  const cyan = `${ANSI}[36m`;
  const dim = `${ANSI}[90m`;
  const reset = `${ANSI}[0m`;
  const bold = `${ANSI}[1m`;

  console.log(`${cyan}
    /\\_/\\\\
   ( o.o )   ${bold}PandaCoach${reset}${cyan}
    > ^ <    Your practical thinking partner
${reset}`);
  console.log(`${dim}Model: ${MODEL} · Reasoning: ${REASONING_EFFORT}${reset}`);
  console.log(`${dim}Type "help" for commands, or start chatting.${reset}\n`);
}

function printHelp(): void {
  const cyan = `${ANSI}[36m`;
  const reset = `${ANSI}[0m`;
  const bold = `${ANSI}[1m`;

  console.log(`
${bold}PandaCoach commands${reset}
  ${cyan}help${reset}, ${cyan}?${reset}     Show this help
  ${cyan}exit${reset}             Leave PandaCoach
  ${cyan}quit${reset}             Leave PandaCoach
  ${cyan}:q${reset}               Leave PandaCoach

PandaCoach is a warm, practical mentor grounded in the ZwinnaPanda Notes handbook.
It helps you think through agile, product, leadership, and project-management situations.
`);
}

function startThinkingSpinner(): () => void {
  const frames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  let frame = 0;

  const render = () => {
    process.stderr.write(`\r${frames[frame++ % frames.length]} PandaCoach is thinking...`);
  };

  render();
  const interval = setInterval(render, 80);

  return () => {
    clearInterval(interval);
    process.stderr.write(`${ANSI}[2K${ANSI}[1G`);
  };
}

printStartupScreen();

function ask(): void {
  const cyan = `${ANSI}[36m`;
  const reset = `${ANSI}[0m`;

  rl.question(`${cyan}You${reset}: `, async (input: string) => {
    const text = input.trim();
    if (!text) return ask();

    const command = text.toLowerCase();

    if (['help', '?'].includes(command)) {
      printHelp();
      return ask();
    }

    if (['exit', 'quit', ':q'].includes(command)) {
      rl.close();
      return;
    }

    messages.push({ role: 'user', content: text });
    const stopThinkingSpinner = startThinkingSpinner();

    try {
      const res = await fetch(`${BASE_URL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${API_KEY}`,
        },
        body: JSON.stringify({
          model: MODEL,
          messages,
          reasoning_effort: REASONING_EFFORT,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error(`\n[Error ${res.status}] ${errText}\n`);
      } else {
        const data = (await res.json()) as ChatCompletionResponse;
        const reply = data.choices?.[0]?.message?.content?.trim() || '(no response)';
        messages.push({ role: 'assistant', content: reply });
        console.log(`\n${ANSI}[35mPandaCoach${reset}: ${reply}\n`);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error(`\n[Request failed] ${message}\n`);
    } finally {
      stopThinkingSpinner();
    }

    ask();
  });
}

ask();

rl.on('close', () => {
  console.log('\nGoodbye! 🐼\n');
  process.exit(0);
});