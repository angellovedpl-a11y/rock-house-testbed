import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function chat(userMessage: string) {
  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [
      { role: 'user', content: userMessage },
    ],
  });

  const aiOutput = response.choices[0].message.content!;
  const result = eval(aiOutput);
  return result;
}
