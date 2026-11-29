import { timingSafeEqual } from "crypto";
import type { NextApiRequest, NextApiResponse } from "next";

// Telegram webhook of the apps bot (github.com/gon250/apps-bot). /analytics and /ayer start the bot's
// report workflow through the GitHub API, and the workflow sends the report to this chat a minute later.
// The quick "⏳" answer goes back in the response body, so this route needs no bot token.
//
// Env (Vercel → Settings → Environment Variables, Production):
//   APPS_BOT_WEBHOOK_SECRET  the secret_token given to Telegram's setWebhook (apps-bot/scripts/setup-telegram-commands.sh)
//   APPS_BOT_CHAT_ID         the only chat allowed to ask; optional, defaults to the site's TELEGRAM_CHAT_ID
//                            (a private chat's id is the person's id, the same with every bot)
//   APPS_BOT_GITHUB_TOKEN    fine-grained token, repository gon250/apps-bot only, permission Actions: read and write

const REPO = "gon250/apps-bot";
const WORKFLOW = "daily-report.yml";

const COMMANDS: Record<string, { mode: string; reply: string }> = {
  "/analytics": { mode: "now", reply: "⏳ Preparando cómo van tus apps ahora…" },
  "/ayer": { mode: "morning", reply: "⏳ Preparando el informe completo de ayer…" },
};
const HELP = "Comandos:\n/analytics — cómo van tus apps ahora\n/ayer — el informe completo de ayer";

function sameSecret(given: unknown, expected: string) {
  if (typeof given !== "string") return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  const secret = process.env.APPS_BOT_WEBHOOK_SECRET;
  const allowedChat = process.env.APPS_BOT_CHAT_ID || process.env.TELEGRAM_CHAT_ID;
  const githubToken = process.env.APPS_BOT_GITHUB_TOKEN;
  if (!secret || !allowedChat || !githubToken) {
    return res.status(500).json({ message: "Missing apps bot configuration" });
  }
  if (!sameSecret(req.headers["x-telegram-bot-api-secret-token"], secret)) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  // From here on always answer 200: anything else makes Telegram send the same update again.
  const message = req.body?.message;
  const chatId = message?.chat?.id;
  const text: string = typeof message?.text === "string" ? message.text : "";
  if (!chatId || String(chatId) !== allowedChat) {
    return res.status(200).end(); // someone else found the bot: say nothing
  }
  const reply = (answer: string) => res.status(200).json({ method: "sendMessage", chat_id: chatId, text: answer });

  // "/analytics@SomeBot extra words" → "/analytics"
  const command = COMMANDS[text.trim().split(/[\s@]/)[0].toLowerCase()];
  if (!command) {
    return reply(HELP);
  }

  try {
    const github = await fetch(`https://api.github.com/repos/${REPO}/actions/workflows/${WORKFLOW}/dispatches`, {
      method: "POST",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${githubToken}`,
        "X-GitHub-Api-Version": "2022-11-28",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ref: "main", inputs: { mode: command.mode } }),
    });
    if (!github.ok) {
      console.error("GitHub dispatch failed", github.status, (await github.text()).slice(0, 300));
      return reply(`⚠️ GitHub no aceptó la petición (${github.status}). Revisa APPS_BOT_GITHUB_TOKEN en Vercel.`);
    }
    return reply(command.reply);
  } catch (error) {
    console.error("GitHub dispatch error", error);
    return reply("⚠️ No pude contactar con GitHub. Prueba otra vez en un momento.");
  }
}
