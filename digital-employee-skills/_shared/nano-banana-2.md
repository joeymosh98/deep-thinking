# Nano Banana 2 — AI Image Generation Reference

Read this file before generating any AI images for tutero.ai creative assets.

---

## API Setup

Nano Banana 2 is accessed via the OpenRouter API. The API key is stored in the environment variable `OPENROUTER_API_KEY`.

**Model:** `google/gemini-3.1-flash-image-preview`
**Endpoint:** `https://openrouter.ai/api/v1/chat/completions`

---

## How to Call Nano Banana 2

```python
import requests
import os
import base64

def generate_image(prompt: str, save_path: str = "/tmp/generated_image.png") -> str:
    """
    Generate an image using Nano Banana 2 via OpenRouter.
    Returns the file path of the saved image.
    """
    api_key = os.environ.get("OPENROUTER_API_KEY")
    if not api_key:
        raise ValueError("OPENROUTER_API_KEY not found in environment variables")

    response = requests.post(
        "https://openrouter.ai/api/v1/chat/completions",
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
        json={
            "model": "google/gemini-3.1-flash-image-preview",
            "messages": [
                {
                    "role": "user",
                    "content": prompt
                }
            ],
        },
    )

    if response.status_code != 200:
        raise ValueError(f"API error {response.status_code}: {response.text}")

    data = response.json()

    # Extract the image from the response
    # The response content may be a string or a list of parts
    content = data["choices"][0]["message"]["content"]

    # Handle list-of-parts format (multimodal response)
    if isinstance(content, list):
        for part in content:
            if part.get("type") == "image_url":
                image_data = part["image_url"]["url"]
                if image_data.startswith("data:"):
                    image_data = image_data.split(",", 1)[1]
                image_bytes = base64.b64decode(image_data)
                with open(save_path, "wb") as f:
                    f.write(image_bytes)
                return save_path

    # Handle inline_data format (Gemini native)
    if isinstance(content, list):
        for part in content:
            if "inline_data" in part:
                image_bytes = base64.b64decode(part["inline_data"]["data"])
                with open(save_path, "wb") as f:
                    f.write(image_bytes)
                return save_path

    raise ValueError(f"No image found in response. Content type: {type(content)}. "
                     f"Preview: {str(content)[:500]}")
```

### Usage

```python
# Simple generation
image_path = generate_image(
    prompt="A teacher in her 30s standing at a whiteboard, mid-explanation...",
    save_path="/tmp/teacher_hero.png"
)

# Multiple images for A/B testing
for i, prompt in enumerate(prompts):
    generate_image(prompt, save_path=f"/tmp/variant_{i}.png")
```

### Error Handling

If the API returns an unexpected format, inspect the raw response:

```python
response = requests.post(...)
data = response.json()
print(json.dumps(data, indent=2, default=str)[:2000])
```

Common issues:
- Missing API key → check `echo $OPENROUTER_API_KEY`
- Rate limiting → wait and retry
- No image in response → the model may have returned text only; rephrase the prompt to be more explicitly visual (e.g. prepend "Generate a photograph of...")

---

## When to Use Nano Banana 2

**Use it for:**
- Hero images that need a photographic or illustrated feel
- Lifestyle/context shots (teacher in classroom, student learning, parent helping child)
- Abstract or artistic backgrounds for typographic overlays
- Social content that needs authentic human moments
- Any visual where coded SVG/HTML can't achieve the desired look

**Do NOT use it for:**
- Text-heavy designs (code these — AI image gen renders text unreliably)
- Simple icons, badges, or UI elements (SVG is better)
- Charts, diagrams, or data visuals (code these)
- Anything requiring exact brand colour placement (code a branded overlay on top)
- Product screenshots or mockups (code or use real screenshots)

---

## Image Prompt Engineering

### Prompt Structure

Structure every prompt with these components:

```
[SUBJECT] — who/what is in the image
[SETTING] — where, what environment
[LIGHTING] — specific lighting direction and quality
[MOOD] — emotional tone
[COMPOSITION] — camera angle, framing, depth of field
[STYLE] — photographic style, NOT "stock photo"
[NEGATIVE] — what to avoid
```

### Example Prompts

**Teacher in classroom (hero shot):**
```
A female teacher in her early 30s standing at a whiteboard in a modern classroom,
mid-explanation with natural hand gesture, wearing a casual olive green top.
Late afternoon golden hour light streaming through large windows on the left side.
Warm, confident, authentic energy. Shot from student perspective at slight low angle,
shallow depth of field with blurred classroom background showing colourful student work
on walls. Documentary photography style, natural grain, no posing.
Avoid: stock photo look, forced smiles, sterile environments, perfect lighting,
overly staged composition, text or lettering in the image.
```

**Student focused on work:**
```
Close-up of a teenage student's hands writing in a notebook, laptop open beside them
showing a colourful maths worksheet on screen. Warm desk lamp lighting from the left,
evening study session feel. Cosy bedroom desk with books and a water bottle visible.
Genuine concentration, not posed. Shot from above at 45-degree angle, shallow depth
of field. Documentary photography style, slightly warm colour grading, natural grain.
Avoid: stock photo aesthetic, perfect desk setup, overly tidy environment, visible
brand logos, text in the image.
```

**Parent + child learning moment:**
```
A parent and young child (around 8 years old) sitting together at a kitchen table,
looking at a tablet screen together. Natural afternoon light from a nearby window.
Relaxed, collaborative energy — the parent is pointing at something on screen, the
child is smiling with genuine interest. Shot from slightly above and to the side,
medium depth of field with soft kitchen background. Lifestyle photography style,
warm and natural colour grading.
Avoid: forced smiles, looking directly at camera, sterile environments, perfect
symmetry, text or logos in the image.
```

**Abstract brand background:**
```
Soft abstract gradient flowing from deep violet to warm amber, organic paint-like
texture with subtle brush strokes visible, areas of light breaking through like
golden hour sun through clouds. Moody, contemplative, premium feel. Macro lens
perspective on a painted canvas surface. Fine art photography of abstract painting.
Avoid: digital gradients, perfectly smooth transitions, neon colours, geometric
patterns, text in the image.
```

**Classroom energy (wide shot):**
```
Wide angle shot of a modern, bright classroom with students working in small groups.
Teacher moving between tables, mid-conversation with a group of students. Natural
daylight flooding in from large windows. Colourful student work pinned to walls,
plants on windowsills. Slight motion blur on the teacher to convey movement and energy.
Editorial photography style for an education magazine, natural colour grading.
Avoid: rows of desks facing front, students all looking at camera, sterile or
institutional feel, text or signage in the image.
```

### Style Anchors

Include one of these in every prompt to steer away from the AI-generated look:

- "Documentary photography style" — for authentic classroom/teaching moments
- "Editorial portrait style" — for teacher/founder hero shots
- "Lifestyle photography style" — for parent/family/home learning scenes
- "Fine art photography" — for abstract or artistic backgrounds
- "Natural grain, available light" — prevents the overlit AI look
- "Candid moment, not posed" — prevents stiff compositions

### Always Include in Negative Guidance

Add this to every prompt:
```
Avoid: stock photo aesthetic, plastic skin texture, perfect symmetry, oversaturated
colours, floating/disconnected hands, text or lettering in the image, logos, brand
names, watermarks.
```

---

## Compositing Workflow

The most powerful output is a composited asset: an AI-generated image as the visual foundation with coded brand elements layered on top.

### Step 1: Generate the base image

```python
image_path = generate_image(
    prompt="your detailed prompt here",
    save_path="/tmp/hero_image.png"
)
```

### Step 2: Build the composited asset in HTML

Layer brand typography, CTAs, gradients, and badges over the generated image.

**CRITICAL — Preventing bottom clipping:** The text layer must use `display: flex; flex-direction: column; justify-content: flex-end;` instead of `position: absolute; bottom: Npx;`. This ensures the content flows upward from the bottom and the CTA button is never cut off, regardless of how much text is above it. Never use absolute positioning for the text container on composited ads.

```html
<!DOCTYPE html>
<html>
<head>
<style>
@import url('https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap');
</style>
</head>
<body style="margin:0;padding:0;">
<div style="
  width: 1080px;
  height: 1350px;
  position: relative;
  overflow: hidden;
  font-family: 'Satoshi', Arial, sans-serif;
">
  <!-- AI-generated image as background -->
  <img src="hero_image.png" style="
    width: 100%;
    height: 100%;
    object-fit: cover;
    position: absolute;
    top: 0;
    left: 0;
  " />

  <!-- Gradient overlay for text readability -->
  <div style="
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 60%;
    background: linear-gradient(
      to top,
      rgba(56, 8, 94, 0.95) 0%,
      rgba(56, 8, 94, 0.6) 50%,
      transparent 100%
    );
  "></div>

  <!--
    Branded text layer — IMPORTANT:
    Uses flexbox (justify-content: flex-end) so content is anchored to the
    bottom but can grow upward without clipping the CTA.
    NEVER use position:absolute + bottom:Npx for this container — that
    causes the CTA to be cut off when the headline wraps to extra lines.
  -->
  <div style="
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 64px 48px;
    color: #FFFFFF;
    z-index: 1;
  ">
    <p style="
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 1.5px;
      color: #AB5DDC;
      margin: 0 0 16px;
    ">TUTERO.AI</p>

    <h1 style="
      font-size: 48px;
      font-weight: 900;
      line-height: 1.1;
      letter-spacing: -0.5px;
      margin: 0 0 20px;
    ">Your headline here.</h1>

    <p style="
      font-size: 18px;
      color: #AB5DDC;
      margin: 0 0 24px;
    ">Your subline here.</p>

    <div style="
      background: #832EC5;
      color: #FFFFFF;
      font-size: 16px;
      font-weight: 700;
      padding: 14px 28px;
      border-radius: 8px;
      display: inline-block;
    ">Start creating — it's free</div>
  </div>
</div>
</body>
</html>
```

### Step 3: Export to PNG

Render the HTML to a final image. Try these approaches in order:

```python
import subprocess

# Option 1: Playwright (best quality)
# pip install playwright && playwright install chromium
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1080, "height": 1350})
    page.goto(f"file:///tmp/composited_ad.html")
    page.screenshot(path="/tmp/final_ad.png", full_page=False)
    browser.close()

# Option 2: wkhtmltoimage
subprocess.run([
    "wkhtmltoimage",
    "--width", "1080",
    "--height", "1350",
    "--quality", "95",
    "/tmp/composited_ad.html",
    "/tmp/final_ad.png"
])

# Option 3: If neither is available, deliver the HTML + image files
# separately for the team to open in a browser and screenshot,
# or composite in Figma/Canva.
```

### Compositing Tips

- **Gradient overlays** are essential for text readability over photos. Use `rgba(56, 8, 94, 0.95)` (purple-900 at 95%) for the text area, fading to transparent.
- **Top gradient** can work too — for eyebrow labels or logos at the top of the image.
- **Side gradients** work for landscape (16:9) formats where text sits on one side.
- **Keep the image's strong focal point visible** — don't let the gradient cover the most interesting part of the photo. Position the gradient to cover the less important area.
- **Use `object-position`** to control which part of the image shows: `object-position: center 30%` shifts focus upward.
- **NEVER clip the CTA.** The CTA button must always be fully visible within the canvas. Use flexbox (`display: flex; flex-direction: column; justify-content: flex-end;`) for the text layer so content grows upward from the bottom padding, not downward from a fixed position. If you use `position: absolute; bottom: Npx;` for the text container, the content above the CTA can push it below the canvas edge. Always visually verify the CTA is fully visible.

---

## Image Style Guardrails

### Always aim for

- Natural, available light (not studio-lit)
- Authentic skin textures and imperfections
- Slightly desaturated, warm colour grading
- Documentary or editorial photography feel
- Genuine human moments — mid-gesture, mid-laugh, looking away from camera
- Environmental context that tells a story (messy desk = real teacher)

### Always avoid

- The "AI-generated" look: overlit, plastic skin, uncanny valley expressions
- Perfect symmetry in faces or compositions
- Oversaturated or neon colour palettes
- Hands holding objects (AI still struggles with this — crop or compose around it)
- Text, logos, or lettering in the generated image (always overlay via code)
- Generic classroom setups (rows of desks, teacher at front) — go for unexpected angles
- Multiple people looking directly at camera
- Empty, sterile, or institutional-feeling environments

### Education-Specific Image Guidance

| Context | Visual direction | Prompt anchor |
|---|---|---|
| Teacher using tutero.ai | Over-the-shoulder shot of laptop screen, teacher's hands visible, warm classroom background out of focus | "Documentary photography, over-the-shoulder, shallow DOF" |
| Student learning | Close-up of focused engagement — pencil on paper, eyes on screen, genuine concentration | "Candid moment, close-up, warm desk lamp lighting" |
| Parent + child | Kitchen table or couch, relaxed, natural afternoon light, device visible but not centred | "Lifestyle photography, warm natural light, collaborative" |
| Classroom energy | Wide angle, slight motion blur on students, teacher mid-gesture, colourful walls | "Editorial photography, wide angle, natural daylight" |
| Abstract / brand | Deep violet to warm amber gradients, organic textures, fine art painting feel | "Fine art photography, macro lens, painted canvas texture" |
| Founder / team | Casual setting, natural pose, looking slightly off-camera, urban background | "Editorial portrait, natural light, candid, slight grain" |
