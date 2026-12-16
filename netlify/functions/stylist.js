/* MERROR stylist: sends the visitor's photo and question to Google Gemini and returns outfit ideas.
   The API key is read from the GEMINI_API_KEY environment variable. Never write the key in this file. */
// Tried in order: if Google says one model is busy, the next one is used.
const MODELS = [process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'];
const MAX_IMAGE_CHARS = 4 * 1024 * 1024; // base64 length; the browser shrinks photos well below this

const reply = (statusCode, data) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  body: JSON.stringify(data)
});

const PROMPT = `You are the MERROR stylist, a friendly fashion assistant for young shoppers in India.
Look at the clothing or outfit in the photo (if there is one) and the visitor's request, then suggest how to wear it.
Talk only about clothing and styling. Do not comment on the person's body, weight, face, age or attractiveness, and do not identify anyone.
If the photo shows no clothing or accessory, say so in "summary" and leave the lists empty.
Answer with JSON only, in this shape:
{"summary":"one or two sentences naming what you see",
 "looks":[{"title":"short name","desc":"one sentence"}],
 "accessories":{"Footwear":"...","Bags":"...","Jewellery":"..."},
 "products":[{"name":"item to buy","search":"short shopping search phrase"}]}
Give 3 looks and up to 4 products. Do not invent prices or brands.`;

exports.handler = async function (event) {
  if (event.httpMethod !== 'POST') return reply(405, { error: 'Use POST.' });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return reply(503, { error: 'The stylist is not set up yet (no API key).' });

  let input;
  try { input = JSON.parse(event.body || '{}'); } catch (e) { return reply(400, { error: 'Bad request.' }); }

  const message = String(input.message || '').slice(0, 300);
  const occasion = String(input.occasion || '').slice(0, 30);
  const image = typeof input.image === 'string' ? input.image : '';
  if (!image && !message) return reply(400, { error: 'Add a photo or type a question.' });
  if (image.length > MAX_IMAGE_CHARS) return reply(413, { error: 'That photo is too large.' });

  const parts = [];
  if (image) parts.push({ inline_data: { mime_type: 'image/jpeg', data: image } });
  parts.push({ text: `Visitor's request: ${message || 'Style this for me.'}\nOccasion: ${occasion || 'any'}` });

  try {
    const body = JSON.stringify({
      systemInstruction: { parts: [{ text: PROMPT }] },
      contents: [{ role: 'user', parts }],
      generationConfig: { responseMimeType: 'application/json' }
    });
    let res;
    for (const model of MODELS) {
      try {
        res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
          body,
          signal: AbortSignal.timeout(12000)
        });
      } catch (e) {
        console.error(model, 'did not answer:', e.message);
        res = null;
        continue;
      }
      if (res.ok) break;
      console.error('Gemini error', model, res.status, (await res.text()).slice(0, 500));
      if (res.status !== 429 && res.status < 500) break; // another model will not help
    }
    if (res && res.status === 429) return reply(429, { error: 'The stylist has reached its free limit for now. Please try again later.' });
    if (!res || res.status >= 500) return reply(503, { error: 'The stylist is very busy right now. Please try again in a minute.' });
    if (!res.ok) return reply(502, { error: `The AI service returned an error (${res.status}).` });
    const data = await res.json();
    const text = (data.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('');
    return reply(200, JSON.parse(text));
  } catch (e) {
    console.error('Stylist failed', e.message);
    return reply(502, { error: 'The stylist could not answer. Please try again.' });
  }
};
