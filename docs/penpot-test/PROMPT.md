# Penpot test: prompt for Claude Code on the PC

Paste everything below the line into a Claude Code session on the computer where the Penpot MCP is connected.

---

I want to test the Penpot MCP for making the remaining pictures of my website "Lab Next Door" (repo kamer79/labnextdoor, live at https://kamer79.github.io/labnextdoor/). This is a TEST ONLY: don't change the website or open a pull request.

Context:
- The site is dark navy with a circuit-diagram background. Brand colours: navy #0D1B2A, deep blue #1C3F6E, blue #378ADD, orange #F5800A, off-white #F2F4F7. No green anywhere in the identity.
- Privacy rule: no IP addresses, host names, user names, passwords or personal device models in any picture.
- The picture list and prompts are in docs/image-prompts.md (lesson banners L1–L8, 404 picture X1, journey J0–J6). Pictures are 1600 × 900, with the important parts inside the middle 80% (they're also cropped to 1200 × 630 for link previews). No text and no logos in the pictures.
- A first test drawing of X1 (the 404 picture: the maker with a flashlight in a dark server room, a stray orange cable and a curious small robot peeking from behind a rack) already exists as an SVG on the branch claude/amazing-hamilton-5iz7xs:
  - SVG: https://raw.githubusercontent.com/kamer79/labnextdoor/claude/amazing-hamilton-5iz7xs/docs/penpot-test/lnd-404.svg
  - Preview: https://raw.githubusercontent.com/kamer79/labnextdoor/claude/amazing-hamilton-5iz7xs/docs/penpot-test/lnd-404-preview.png

What to do, step by step, telling me what you're doing in plain words (I'm not a terminal user):
1. First list the Penpot MCP tools you have and tell me in one short paragraph what they can and can't do (for example: create boards and shapes, import SVG, export PNG). Don't guess tool names; use only what is actually listed.
2. In my Penpot, create a file named "Lab Next Door – illustrations" with a board named "X1 – 404" of 1600 × 900.
3. Build the X1 scene inside that board as editable, well-named layers (room, racks, beam, cable, robot, maker), using the SVG above as the reference. If the MCP can import SVG, importing it is fine, then tidy the layer names. If it can only draw shapes, rebuild it with shapes.
4. Export the board as PNG at 1600 × 900, show it to me, and tell me where it was saved.
5. Finish with a short report: what worked, what didn't, how long it took, and whether Penpot looks like a good way to make the rest of the pictures (L1–L8, J0–J6), compared with drawing the SVG directly.

If anything is unclear or a tool is missing, stop and ask me instead of guessing.
