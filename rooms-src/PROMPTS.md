# Room photos for Gemini: 9 images, one at a time

For each image below:

1. Open a **new Gemini chat**.
2. **Attach the base photo** named under "Attach".
3. Paste the prompt.
4. Download the result and save it in this folder (`rooms-src/`) under the name in "Save as".

When all 9 are done, run this from the `builder-site` folder. It puts the photos on the site as `public/rooms/<room>-<time>.webp`:

```bash
python3 scripts/rooms.py rooms-src
```

If Gemini moves furniture or the camera, reply "Keep the room exactly the same as the photo I attached, only change the light", or start a new chat and try again.

---

## Living room

### 1. Living room: morning
**Attach:** `living-evening.webp` · **Save as:** `living-morning.png`

```
Edit this photo. Keep everything exactly the same: same camera position, angle and framing, same room, walls, columns, furniture, sofa, rug, plants, lamps and the view through the windows. Change only the lighting to early morning, about 8 am: soft cool daylight from a low sun, pale clear blue sky with a light haze over the city, gentle soft shadows, a fresh and calm mood. All lamps and the ceiling cove lights are off. Photorealistic interior photography, natural exposure, no people, no text.
```

### 2. Living room: afternoon
**Attach:** `living-evening.webp` · **Save as:** `living-afternoon.png`

```
Edit this photo. Keep everything exactly the same: same camera position, angle and framing, same room, walls, columns, furniture, sofa, rug, plants, lamps and the view through the windows. Change only the lighting to bright midday, about 1 pm: a high sun so the shadows are short and crisp, clear sky, bright even daylight filling the room, neutral white balance. All lamps and the ceiling cove lights are off. Photorealistic interior photography, natural exposure, no people, no text.
```

### 3. Living room: night
**Attach:** `living-evening.webp` · **Save as:** `living-night.png`

```
Edit this photo. Keep everything exactly the same: same camera position, angle and framing, same room, walls, columns, furniture, sofa, rug, plants, lamps and the view through the windows. Change only the lighting to night, about 9 pm: a dark navy sky with city lights glowing beyond the windows. The room is lit only by warm interior lights: the cove lighting along the ceiling glows warm and the table lamps in the bedrooms beyond are on, making soft pools of light and gentle shadows. Photorealistic interior photography, natural exposure, no people, no text.
```

---

## Kitchen & dining

### 4. Kitchen: morning
**Attach:** `kitchen-afternoon.webp` · **Save as:** `kitchen-morning.png`

```
Edit this photo. Keep everything exactly the same: same camera position, angle and framing, same room, kitchen island, cabinets, dining table, chairs, curtains, rug and the view of the neighbourhood through the large window. Change only the lighting to early morning, about 8 am: soft cool daylight from a low sun, pale clear blue sky with a light haze, gentle long soft shadows, a fresh and calm mood. All pendant lights, downlights and lamps are off. Photorealistic interior photography, natural exposure, no people, no text.
```

### 5. Kitchen: evening
**Attach:** `kitchen-afternoon.webp` · **Save as:** `kitchen-evening.png`

```
Edit this photo. Keep everything exactly the same: same camera position, angle and framing, same room, kitchen island, cabinets, dining table, chairs, curtains, rug and the view of the neighbourhood through the large window. Change only the lighting to golden hour, about 6 pm: a warm low sun streaming in sideways through the large window, long amber shadows across the floor and the dining table, an orange-gold sky over the city. The three pendant lights over the kitchen island have just been switched on with a warm glow. Photorealistic interior photography, natural exposure, no people, no text.
```

### 6. Kitchen: night
**Attach:** `kitchen-afternoon.webp` · **Save as:** `kitchen-night.png`

```
Edit this photo. Keep everything exactly the same: same camera position, angle and framing, same room, kitchen island, cabinets, dining table, chairs, curtains, rug and the view of the neighbourhood through the large window. Change only the lighting to night, about 9 pm: a dark navy sky with house and street lights glowing across the neighbourhood outside. The room is lit only by warm interior lights: the three pendant lights over the kitchen island and the ceiling downlights are on, the bedroom seen through the doorway has its lamp on, and the window shows faint reflections of the room. Photorealistic interior photography, natural exposure, no people, no text.
```

---

## Master bedroom

### 7. Master bedroom: morning
**Attach:** `master-evening.webp` · **Save as:** `master-morning.png`

```
Edit this photo. Keep everything exactly the same: same camera position, angle and framing, same room, bed, bedding, throw, bedside tables, lamps, rug, picture frame, curtains and the city view through the windows. Change only the lighting to early morning, about 8 am: soft cool daylight from a low sun, pale clear blue sky with a light haze over the city, gentle soft shadows, a fresh and calm mood. Both bedside lamps and the ceiling lights are off. Photorealistic interior photography, natural exposure, no people, no text.
```

### 8. Master bedroom: afternoon
**Attach:** `master-evening.webp` · **Save as:** `master-afternoon.png`

```
Edit this photo. Keep everything exactly the same: same camera position, angle and framing, same room, bed, bedding, throw, bedside tables, lamps, rug, picture frame, curtains and the city view through the windows. Change only the lighting to bright midday, about 1 pm: a high sun so the shadows are short and crisp, clear sky, bright even daylight filling the room, neutral white balance. Both bedside lamps and the ceiling lights are off. Photorealistic interior photography, natural exposure, no people, no text.
```

### 9. Master bedroom: night
**Attach:** `master-evening.webp` · **Save as:** `master-night.png`

```
Edit this photo. Keep everything exactly the same: same camera position, angle and framing, same room, bed, bedding, throw, bedside tables, lamps, rug, picture frame, curtains and the city view through the windows. Change only the lighting to night, about 9 pm: a dark navy sky with the city lights glowing beyond the windows. The room is lit only by both bedside lamps glowing warm and the ceiling downlights dimmed low, making soft pools of light and gentle shadows, and the windows show faint reflections of the room. Photorealistic interior photography, natural exposure, no people, no text.
```
