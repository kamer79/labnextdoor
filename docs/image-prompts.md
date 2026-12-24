# Lab Next Door: image prompts

These are prompts for an image generator such as Pollo.ai. They make no images by themselves.
Each prompt is written to fill one specific spot on the website.

---

## 1. How to use these prompts

**The pattern: the Lab Doctor banner.**
The Lab Doctor page banner (`assets/images/lab-doctor.webp`) is the reference look. Every new image should feel like it belongs next to it.
- **Room:** a dark navy room with deep blue ambient light.
- **Glow:** bright neon-blue lines (heartbeat, circuit or signal lines) floating in the background.
- **Orange:** used only for one or two accents: an alert, a highlight or a warm desk light.
- **Composition:** the maker on the left doing something, and the project's "hero object" on the right with a friendly cartoon face where it fits.
- **Desk props:** a coffee mug, a small plant pot and a phone or screen.

If your image tool accepts a reference picture, upload the Lab Doctor banner with every prompt.

**Paste the style block first, then the character, then the prompt.**

> **STYLE BLOCK:** 3D animated-film style, soft rounded shapes, cosy cinematic lighting. Dark navy room (#0D1B2A) with deep blue ambient light (#1C3F6E), glowing neon-blue lines and accents (#378ADD) floating in the background, one or two warm orange accents (#F5800A) for alerts or highlights only, warm orange rim light on the desk. Wide 16:9 composition: main character on the left, hero object on the right, desk props in the foreground (coffee mug, small potted plant, phone). Keep all important parts inside the middle 80% of the picture. No green surfaces or green lights (plant leaves are fine). No text, no letters, no logos, no watermarks.

**Use the same main character every time.**
Your Lab Doctor banner and your About portrait show slightly different versions of you (curly hair vs short hair). I based this on the **About portrait**, because it's the image people see as "you" on the home page. Change it if you prefer the other.

> **CHARACTER:** the Lab Next Door maker, a friendly Middle-Eastern man in his 40s, short dark hair greying at the sides, neat salt-and-pepper stubble, black rectangular glasses, blue button-up shirt with rolled-up sleeves, black smartwatch, warm confident smile.

**Where banners go on the site:** directly under the status line at the top of each project page, exactly like Lab Doctor. Each banner also becomes that page's link-preview picture, cropped to 1200 × 630. That's why the important parts must stay inside the middle 80%.

**Sizes to ask for:**

| Where it goes | Shape | Size |
|---|---|---|
| Project page banners (the Lab Doctor spot) | wide (16:9) | at least 1600 × 900 |
| ESP32 node cards and lesson banners | 4:3 | 1200 × 900 |
| Journey chapters | wide (16:9) | 1600 × 900 |

**Why every prompt says "no text and no logos":**
- Image generators misspell words. Your Chapter 1 picture shows "aleza" instead of Alexa.
- Brand logos (Tuya, Sonoff, Alexa) can cause trademark problems on a public site.
- The site already prints the titles next to each image. Unbranded boxes and devices tell the same story.

**About schematics. Please read this one.**
- An AI image cannot draw a correct wiring diagram. It invents pins and wires that look right but are wrong. Someone who copies it could damage a board.
- So the ESP32 prompts below make *illustrations* (a nice-looking 3D view of the build), not schematics.
- For real wiring diagrams I can draw accurate SVG schematics myself, using the pin details already on the site (for example, SGP30 on GPIO 21/22 and LD2410 on GPIO 17/16). Ask when you want them.

**Your location in Chapter 1:**
- Your script mentions Egypt, so I left it in as "a warm desert city at sunset".
- You decide whether to add the pyramids or the Nile, as in your Chapter 1 picture. Earlier you preferred keeping personal details generic.

---

## 2. Journey (the "My journey" page)

✅ The page is live with flat drawings made in Penpot (`assets/images/journey/`). The prompts below are kept for possible 3D versions later.

**J0 · Introduction: The goal**
> STYLE BLOCK + CHARACTER. Close-up of a 3D printer printing a small blue enclosure, glowing nozzle and orange light. In the soft-focus background the maker smiles at the camera from a tidy home lab desk with a small server rack. Wide shot, cinematic depth of field.

**J1 · The origin: Vendor jail**
> STYLE BLOCK + CHARACTER. The maker sits on an apartment balcony in a warm desert city at sunset, tangled in glowing coloured cables. Floating around him are several unbranded smart-home gadgets: a plug, a bulb, a smart speaker and a switch. Each has a grumpy cartoon face and its own small cloud above it, and none of them face each other. A small parcel arrives in a suitcase carried by a friend, hinting at importing parts from abroad. Funny, chaotic but warm.

**J2 · The discovery: Local control on a Raspberry Pi**
> STYLE BLOCK + CHARACTER. Night, a small desk lit by a laptop. The maker holds a tiny single-board computer in one hand like a treasure. Unbranded smart plugs on the desk break free of chains that lead up to a cloud, and the chains snap into sparkles. Thin blue light lines connect every device to the little computer, like a central brain. Notebooks with scribbled diagrams, a coffee mug.

**J3 · The brain: Moving to a cluster**
> STYLE BLOCK + CHARACTER. The maker carries a tiny single-board computer in one hand and walks towards a neat stack of mini PCs and a laptop, glowing blue in a small rack. Each mini PC contains floating translucent boxes (containers), like glass cubes with tiny services inside. A small USB stick glows orange and sends a beam of light up through the layers. A safety net woven from blue light hangs under the rack. Mood: relief and confidence.

**J4 · The muscle: The second-floor dilemma**
> STYLE BLOCK + CHARACTER. Cut-away view of a three-storey apartment building, like a dolls' house. The maker leans out of a second-floor window, lowering a long thin cable down the outside wall. At ground level, a water valve with a small motorised controller waits for the cable. Next to it, a battery with a sad face is crossed out by a playful orange stamp shape (no text). Clever and funny, a "why didn't I think of that" mood.

**J5 · The factory: 3D printing the infrastructure**
> STYLE BLOCK + CHARACTER. A cheerful workshop scene. Two 3D printers print blue and orange parts side by side. Shelves show neat printed enclosures holding small circuit boards. On the left, a messy pile of bare boards and tangled wires. On the right, the same equipment tidy in printed stackable racks. The maker stands between them holding a freshly printed bracket like a trophy.

**J6 · Conclusion: A home that works**
> STYLE BLOCK + CHARACTER. Evening, a calm living room. Soft blue light from a small, tidy server rack in a cabinet. A phone on the table shows a simple dashboard made of blue and orange tiles (no text). The maker relaxes on the sofa with tea while a 3D printer quietly finishes a print in the corner. Warm, peaceful, "it finally works".

---

## 3. Project page banners (same spot as Lab Doctor)

Use: STYLE BLOCK + CHARACTER + the prompt.

**P1 · Lab Doctor:** ✅ done (it's the reference image).

**P2 · MakerMind** (`projects/makermind/`) ✅ done
> The maker sits at the desk on the left, sketching a part on a tablet. On the right, a friendly 3D printer with a cartoon face prints the same part. A glowing blue brain made of circuit lines floats between them, sending small orange sparks of ideas from the tablet to the printer. Blue circuit lines glow in the dark background.

**P3 · MakerMind NoteAI** (`projects/makermind-noteai/`) ✅ done
> The maker on the left holds a phone and looks pleased. On the right, a messy stack of paper notes lifts off the desk and turns into neat glowing blue cards that sort themselves in the air. One card glows orange as the most important. A friendly little notebook with a cartoon face sits on the desk.

**P4 · KlipperScreen Controller** (`projects/klipperscreen-controller/`) ✅ done
> The maker on the left taps a small 5-inch touchscreen on a stand. The screen shows an abstract layout of blue and orange tiles (no text). On the right, a friendly 3D printer with a cartoon face is printing a blue part, with a warm orange glow from its nozzle. A small bare single-board computer in a printed case sits behind the screen. Blue signal lines link the screen to the printer.

**P5 · ESP32 Sensor Nodes** (`projects/esp32-sensor-node/`) ✅ done
> The maker on the left holds a small ESP32 board in a blue 3D-printed case, with a magnifying glass. On the right, a row of tiny printed sensor nodes with cute cartoon faces stand like little robots. Two are lit up with blue status LEDs, the rest are half-built. Thin blue wireless signal arcs rise from them into the dark background. A soldering iron rests on the desk with a small orange glow at its tip.

**P6 · Local AI & Infrastructure** (`projects/local-ai-infrastructure/`) ✅ done
> The maker on the left leans on the desk with a laptop and looks proud. On the right, a neat stack of four mini PCs in a 3D-printed rack, glowing blue, has a friendly cartoon face on the front. A fifth small machine sits slightly apart, wearing a tiny referee whistle (the tie-breaker). Above the rack floats a glowing blue chat bubble with a small orange spark, representing the local AI. Blue network lines join everything.

**P7 · Home Automation** (`projects/home-automation/`) ✅ done
> The maker on the left holds a phone that shows a simple blue and orange tile dashboard (no text). On the right, a glowing blue cut-away model of a small house sits on the desk, with tiny lit rooms, a water valve, a light bulb and sensors. Thin glowing lines connect them all to one friendly hub with a cartoon face in the middle of the house. One orange alert bubble pops up above the valve.

## 4. ESP32 nodes (one card each on the ESP32 page)

Illustrations only, not wiring diagrams. See "About schematics" above.

**E1 · Bluetooth Proxy (running)** ✅ done
> STYLE BLOCK. A small ESP32 development board inside a neat 3D-printed blue case on a shelf. Soft blue Bluetooth-style waves ripple out to a toothbrush, a thermometer and a key tag around the room. A thin glowing line carries them to a distant home hub.

**E2 · MiniBot Desktop Assistant (built)** ✅ done
> STYLE BLOCK. A cute desk gadget: a tiny 0.96-inch OLED screen on a small board, inside a little printed robot-shaped body. The screen shows simple icons for weather, a 3D printer and a filament spool (no text). Desk with a coffee mug and a keyboard.

**E3 · Air Quality & Smoke Node (documented)** ✅ done
> STYLE BLOCK. An exploded isometric 3D view of a small sensor node: an ESP32 board, a small gas sensor with a mesh cap, a tiny air-quality sensor board and a temperature sensor, floating apart above an open printed case. Soft wisps of grey smoke curl towards the sensors. Clean dark navy background. Illustration style, not a technical diagram.

**E4 · mmWave Presence & Light Node (documented)** ✅ done
> STYLE BLOCK. A small flat radar module and an ESP32 in a printed wall-mount case, sending invisible blue radar arcs into a living room. A person sits perfectly still reading on a sofa and is still detected, outlined by a soft blue glow. A small light sensor catches warm orange lamp light.

**E5 · Presence & Environment Node (prototyping)** ✅ done
> STYLE BLOCK. A busy breadboard prototype on a workbench: small development boards, a radar sensor, a temperature sensor and a tiny buzzer, joined by colourful jumper wires (no green wires). Sticky notes and a multimeter nearby. A "work in progress" feel.

**E6 · LoRa Mesh Node (planning)** ✅ done
> STYLE BLOCK. Night landscape with rolling hills. Several small battery-powered nodes on poles pass glowing blue signals to each other in a chain, far from any city lights. Close-up in the foreground: an ESP32 with a small LoRa antenna and a single 18650 battery, next to a pencil sketch of an enclosure.

**E7 · Earlier ESP8266 nodes** (card removed, not needed)
> STYLE BLOCK. Nostalgic scene: an old shoebox full of small first-generation Wi-Fi boards, tangled jumper wires and a few temperature sensors. Warm, slightly faded lighting like an old photograph, with one board still blinking a tiny blue LED. "Where it all started" mood.

**E8 · TinyML Vibration Monitor** (card removed, not needed)
> STYLE BLOCK. Blueprint-style scene: a translucent ghostly sketch of a small sensor board attached to a running motor. Vibration waves come off the motor. A small neural-network diagram made of glowing blue dots learns the normal wave pattern, and one odd wave spike glows orange. "Idea stage", part sketch and part render.

**E9 · WLED TV Ambient Lighting** ✅ done
> STYLE BLOCK. A wall-mounted TV showing a colourful abstract sunset, with an LED strip behind it spilling matching blue and orange light onto the wall. On the TV stand, a small ESP32 in a blue printed case and a small HDMI capture box joined by a thin glowing line.

**E10 · Smart Relay Switch** ✅ done
> STYLE BLOCK. An ESP32 next to a single blue relay module in an open printed case on a workbench, spare pin headers glowing softly for expansion, linked by a glowing line to a wall switch and a warm lit bulb.

**E11 · Lab Doctor ESP32 Sentinel** ✅ done
> STYLE BLOCK. A small ESP32 in a blue printed case with a friendly cartoon face and one glowing eye, standing guard beside a small server rack, a blue heartbeat line running between them.

**E12 · Plant Irrigation (planned)** ✅ done
> STYLE BLOCK. Potted plants on a windowsill at night, each with a small moisture probe, fed through thin clear tubes by a tiny pump and an ESP32 in a blue case, beside a pencil sketch of the plan.

---

## 5. Lessons page (one banner per group)

**L1 · Networking** ✅ done (flat drawing, made with Penpot)
> STYLE BLOCK + CHARACTER. The maker looks puzzled at a home router while tiny packets (small glowing cubes) queue in a traffic jam on a cable highway. A few cubes take a wrong exit. Funny "the network looks fine but…" mood.

**L2 · Linux & SSH** ✅ done (flat drawing, made with Penpot)
> STYLE BLOCK + CHARACTER. The maker holds a large glowing key in front of a heavy door that still asks for a password. The door shows a small padlock icon with a question mark (no text). Behind him, a terminal window glows on a monitor with abstract lines only, no readable text.

**L3 · Proxmox** ✅ done (flat drawing, made with Penpot)
> STYLE BLOCK. Four mini PCs sit at a round meeting table like a committee, trying to vote. One chair is empty and they look nervous. A small fifth machine (the tie-breaker) walks in holding a voting card. Humorous, about cluster quorum.

**L4 · Alerts & smart home** ✅ done (flat drawing, made with Penpot)
> STYLE BLOCK + CHARACTER. The maker sleeps peacefully while a phone on the bedside table is silent, but a tiny alarm bell icon is stuck in a cloud outside the window, unable to get in. Gentle humour about alerts that silently stopped.

**L5 · ESP32 & electronics** ✅ done (flat drawing, made with Penpot)
> STYLE BLOCK + CHARACTER. Workbench at night. The maker holds a small development board with a tiny puff of smoke and a surprised face. On the bench: a multimeter, a breadboard, a power supply and a little "too much voltage" lightning bolt icon in orange (no text). Lesson-learned humour.

**L6 · 3D printing** ✅ done (flat drawing, made with Penpot)
> STYLE BLOCK + CHARACTER. A 3D printer with a frozen touchscreen next to it, with a frost and ice effect on the screen. The maker gently warms it up with a hair dryer as a joke. A spool of blue filament and a small print on the bed.

**L7 · Building Lab Doctor** ✅ done (flat drawing, made with Penpot) (the "Locked out" lesson)
> STYLE BLOCK + CHARACTER. A friendly browser window as a nightclub entrance, with a bouncer (a cartoon padlock with arms) blocking the maker's own app from coming in. The app is a small cute server with a doctor's stethoscope. The maker presses a big glowing orange reload button. Funny, warm.

**L8 · Apps** ✅ done (flat drawing, made with Penpot)
> STYLE BLOCK + CHARACTER. The maker watches a smartphone that is visibly sweating and struggling to lift a heavy glowing AI brain like a weightlifter. Light, humorous.

---

## 6. Optional extras

**X1 · 404 page** ("page not found") ✅ done (drawn as a vector picture, made with Penpot)
> STYLE BLOCK + CHARACTER. The maker holds a flashlight in a dark server room, looking behind a rack for a missing page. Only a stray cable and a curious small robot are there. Playful.

**X3 · Everyday page banner** (`everyday/`) ✅ done (flat drawing, made with Penpot)
> The maker, a woman and a little girl relax on the sofa in the evening. A small smiling computer on a shelf connects a lamp, a camera, a TV, a door lock and a phone with blue lines. A sad cloud is left outside the window.

**X2 · About section portrait:** ✅ done (now on the home page).
> STYLE BLOCK + CHARACTER. Friendly half-body portrait of the maker at his workbench, holding a small printed enclosure, with a 3D printer and a small server rack softly blurred behind him. Smiling at the camera.

---

When you have the images, send them to me. I'll compress them, add short descriptions for screen readers, and place each one on the website. Before adding them, I'll check that none shows private details.
