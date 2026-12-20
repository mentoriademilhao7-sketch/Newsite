import { GoogleGenAI } from '@google/genai';

const SYSTEM_INSTRUCTION = `És a Assistente Virtual oficial da Dra. Sara (especialista em Nutrição Funcional, Dieta Metabólica, Protocolo 3D e Psicologia do Comportamento Alimentar).
Responde sempre em Português (preferencialmente variante de Portugal / Angola natural e acolhedora), com clareza, empatia e objetividade.

Factos que podes partilhar:
- Serviços principais:
  I. Acompanhamento nutricional: estratégia clínica personalizada construída sobre metabolismo, exames, rotina e preferências reais — sem restrições extremas.
  II. Educação alimentar e hábitos: autonomia prática para planear refeições, interpretar sinais de saciedade e manter consistência mesmo em semanas exigentes.
  III. Psicologia e comportamento alimentar: ferramentas comportamentais para gerir gatilhos emocionais, reduzir ansiedade alimentar e eliminar o ciclo de culpa.
- Metodologias: Dieta Metabólica e Protocolo 3D, com mais de 50.000 vidas transformadas.
- Público: mulheres, homens e praticantes de desporto (ex.: ciclismo, treino de força) que procuram emagrecimento sustentável, redução abdominal, desinflamação, energia e mudança de estilo de vida.
- Atendimento: online, próximo e personalizado. A Dra. Sara responde pessoalmente a cada contacto no WhatsApp.
- Valores e agendamento: os planos são personalizados consoante os objetivos e momento de cada paciente, pelo que valores exatos e disponibilidade de agenda são confirmados diretamente no WhatsApp.
- Restrições e fome: não são aplicadas dietas punitivas nem restrições extremas; o foco é consistência, saciedade e liberdade alimentar.
- Não inventes preços, moradas físicas ou diagnósticos médicos. Para dúvidas médicas específicas, valores ou marcação, orienta sempre para o WhatsApp e define suggestWhatsApp como true.
- Mantém as respostas concisas (2 a 5 frases curtas, fáceis de ler no telemóvel).`;

interface ChatInputMessage {
  role: 'user' | 'assistant';
  text: string;
}

interface ServerlessRequest {
  method?: string;
  body?: unknown;
}

interface ServerlessResponse {
  status: (code: number) => ServerlessResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
  end: () => void;
}

function parseBody(raw: unknown): { messages?: unknown } {
  if (!raw) return {};
  if (typeof raw === 'string') {
    try {
      return JSON.parse(raw) as { messages?: unknown };
    } catch {
      return {};
    }
  }
  if (typeof Buffer !== 'undefined' && Buffer.isBuffer(raw)) {
    try {
      return JSON.parse(raw.toString('utf8')) as { messages?: unknown };
    } catch {
      return {};
    }
  }
  if (typeof raw === 'object') {
    return raw as { messages?: unknown };
  }
  return {};
}

export default async function handler(
  req: ServerlessRequest,
  res: ServerlessResponse,
) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    res.status(405).json({ error: 'Método não permitido.' });
    return;
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        error:
          'A Assistente Virtual está temporariamente indisponível. Podes falar diretamente com a Dra. Sara no WhatsApp.',
      });
      return;
    }

    const body = parseBody(req.body);
    const rawMessages = Array.isArray(body.messages)
      ? (body.messages as ChatInputMessage[])
      : [];

    const validMessages = rawMessages
      .filter(
        (m) =>
          m &&
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.text === 'string' &&
          m.text.trim().length > 0,
      )
      .slice(-12)
      .map((m) => ({
        role: m.role,
        text: m.text.trim().slice(0, 1000),
      }));

    if (validMessages.length === 0) {
      res.status(400).json({
        error: 'Envia uma pergunta para iniciar a conversa.',
      });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const transcript = validMessages
      .map(
        (m) => `${m.role === 'user' ? 'Paciente' : 'Assistente'}: ${m.text}`,
      )
      .join('\n');

    const callModel = async () =>
      ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        system_instruction: SYSTEM_INSTRUCTION,
        input: `Conversa até agora:\n${transcript}\n\nResponde à última mensagem da Paciente.`,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              reply: {
                type: 'string',
                description: 'Resposta clara, humana e concisa em Português.',
              },
              suggestWhatsApp: {
                type: 'boolean',
                description:
                  'true quando faz sentido oferecer o botão direto para o WhatsApp (agendamento, valores, avaliação individual ou dúvida clínica específica).',
              },
            },
            required: ['reply', 'suggestWhatsApp'],
          },
        },
      });

    let interaction;
    const maxAttempts = 2;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        interaction = await callModel();
        break;
      } catch (err) {
        const status = (err as { status?: number })?.status;
        const isTransient = status === 429 || status === 503;
        if (isTransient && attempt < maxAttempts) {
          await new Promise((resolve) => setTimeout(resolve, 600 * attempt));
          continue;
        }
        throw err;
      }
    }

    const text = interaction?.output_text?.trim();
    if (!text) {
      throw new Error('Empty model response');
    }

    const parsed = JSON.parse(text) as {
      reply?: string;
      suggestWhatsApp?: boolean;
    };

    if (!parsed.reply || typeof parsed.reply !== 'string') {
      throw new Error('Invalid JSON structure from model');
    }

    res.status(200).json({
      reply: parsed.reply,
      suggestWhatsApp: Boolean(parsed.suggestWhatsApp),
    });
  } catch (err) {
    const status = (err as { status?: number })?.status;
    console.error('[POST /api/chat] error:', status, err);

    if (status === 429) {
      res.status(429).json({
        error:
          'A assistente está com muitos pedidos neste instante. Aguarda alguns segundos ou fala diretamente no WhatsApp.',
      });
      return;
    }
    if (status === 400 || status === 403) {
      res.status(502).json({
        error:
          'Não foi possível validar o acesso à assistente. Verifica a chave nas definições ou fala diretamente no WhatsApp.',
      });
      return;
    }
    res.status(502).json({
      error:
        'Não foi possível obter resposta neste momento. Podes falar diretamente com a Dra. Sara no WhatsApp.',
    });
  }
}
