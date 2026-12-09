# Gemini prompt design
**Model:** `gemini-2.5-flash`, called with the key in the `x-goog-api-key` header (not the URL), a 15 s timeout, and a rule-based fallback if it fails.

**Prompt structure (js/app.js → `askAI`)**
1. *Role + audience:* advisor for small Indian farmers, very short simple sentences, reply in the selected language (English/Hindi).
2. *Context:* crop, quantity, and the farmer's cost assumptions.
3. *Grounding:* only JSON rows from the data source (market, grade, unit, date, price, min/max, km, net estimate), labelled as verified sample data.
4. *Output contract:* exactly three headings — VERIFIED DATA, ESTIMATE, SUGGESTION — so facts, calculations and advice are never mixed.
5. *Guardrails:* never promise profit or guarantee prices, never invent numbers, mention FPO pooling for small quantities, name one risk.
