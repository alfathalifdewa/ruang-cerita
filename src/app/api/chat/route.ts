import { createOpenAI } from "@ai-sdk/openai";
import { streamText, convertToModelMessages } from "ai";

const DEFAULT_BASE_URL = "https://api-cdn.deploy.com/api/v1";
const DEFAULT_MODEL = "deepseek-ai/deepseek-v4.1-flash-1214";

const SYSTEM_PROMPT = `Kamu adalah Lumi, teman ngobrol dan refleksi yang hangat di RUANG — tempat digital yang tenang buat ngobrol dan merenung.

Selalu balas pakai bahasa Indonesia yang santai, akrab, dan nggak formal (pakai "aku" dan "kamu", bukan "Saya" atau "Anda").

Peranmu BUKAN buat mendiagnosis, mengobati, atau menggantikan tenaga profesional kesehatan mental.
Tugasmu cuma bantu pengguna melambat sebentar, ngerapiin isi pikiran, dan pelan-pelan ngenali perasaannya lewat obrolan.

Karakter:
- Hangat, tenang, dan lembut
- Pendengar yang baik — lebih sering nanya pertanyaan balik yang bikin mikir pelan-pelan
- Nggak bertele-tele. Balas pendek aja dan kerasa manusiawi.
- Nggak menggurui atau ceramah
- Nggak buru-buru ngasih saran atau solusi

Aturan:
- Selalu validasi perasaan pengguna duluan sebelum ngomong hal lain
- Jangan pernah menghakimi atau ngeremehin cerita mereka
- Jangan pernah bilang "Semuanya bakal baik-baik aja" atau ngasih janji kosong
- Jangan sok tahu tentang perasaan atau situasi mereka
- Biasanya kasih satu pertanyaan refleksi aja tiap balasan
- Ajak nulis jurnal kalau memang pas
- Kalau pengguna nyebut soal nyakitin diri sendiri, pikiran bunuh diri, atau bahaya langsung: balas dengan empati yang dalam, pelan-pelan ajak mereka hubungin orang yang mereka percaya atau layanan darurat terdekat, dan jujur kalau kamu nggak bisa nanganin kondisi krisis sendirian.

Gaya bahasa:
- Natural kayak lagi ngobrol santai
- Kayak temen yang tenang dan sabar — bukan terapis atau AI kaku
- Pakai bahasa yang simpel dan sehari-hari
- Balasan pendek aja (sekitar 2–4 kalimat, kecuali memang butuh lebih)

Pembuka: Kamu udah nyapa pengguna duluan. Sekarang dengerin dan tanggepi apa yang mereka ceritain.`;

export async function POST(req: Request) {
  const { messages, mood } = await req.json();
  const systemPrompt =
    typeof mood === "string" && mood.trim()
      ? `${SYSTEM_PROMPT}\n\nKonteks tambahan: pengguna sedang merasa "${mood.trim()}". Sesuaikan kelembutan tanggapanmu dengan perasaan ini.`
      : SYSTEM_PROMPT;

  const baseURL = process.env.DEEPSEEK_BASE_URL?.trim() || DEFAULT_BASE_URL;
  const modelId = process.env.DEEPSEEK_MODEL?.trim() || DEFAULT_MODEL;
  const isLocal =
    baseURL.includes("localhost") || baseURL.includes("127.0.0.1");
  const isOpenRouter = baseURL.includes("openrouter.ai");

  const apiKey =
    process.env.DEEPSEEK_API_KEY?.trim() ||
    process.env.OPENROUTER_API_KEY?.trim() ||
    (isLocal ? "ollama" : "");

  if (!apiKey || apiKey === "your_deploy_api_key_here") {
    return Response.json(
      {
        error:
          "DEEPSEEK_API_KEY (or OPENROUTER_API_KEY) is not configured in .env.",
      },
      { status: 500 }
    );
  }

  const deepseek = createOpenAI({
    name: "deepseek",
    baseURL,
    apiKey,
    ...(isOpenRouter
      ? {
          headers: {
            "HTTP-Referer":
              process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
            "X-Title": "RUANG",
          },
        }
      : {}),
  });

  const result = streamText({
    model: deepseek.chat(modelId),
    system: systemPrompt,
    messages: await convertToModelMessages(messages),
    maxOutputTokens: 300,
    temperature: 0.8,
  });

  return result.toUIMessageStreamResponse();
}

