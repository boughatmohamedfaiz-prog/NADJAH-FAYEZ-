# FAYEZ ❤️ NADJAH — 4th Anniversary Website Guide

## 1. Local Installation & Commands

Run these commands inside the project folder:

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (port 3000)
npm run dev

# 3. Build for production
npm run build
```

---

## 2. How to Replace Placeholder Photos With Your Real Photographs

You have **two easy options**:

### Option A: Upload Directly in the Website (Instant Preview)
1. Click **Personalize** in the top navigation bar (or **Replace Photos** in the gallery).
2. Click **Swap** next to any gallery photo, timeline chapter, or the hero backdrop and pick your real photo from your phone or computer.
3. Your photos save in your browser immediately.

### Option B: Replace Files Permanently in the Project
1. Copy your real photos into:
   - `public/assets/photos/` (for timeline & Polaroid gallery photos)
   - `public/assets/backgrounds/` (for hero or finale backdrop photos)
2. Open `src/config/anniversaryConfig.ts`.
3. Update any `image` path to point to your file, for example:
   ```ts
   image: '/assets/photos/our-first-date.jpg'
   ```

---

## 3. How to Add Your Favorite Song

### Option A: Permanent MP3 in Project
1. Place your song inside `public/assets/music/our-song.mp3`.
2. Open `src/config/anniversaryConfig.ts` and update:
   ```ts
   music: {
     trackTitle: 'Your Song Name',
     artistName: 'Artist Name',
     audioSrc: '/assets/music/our-song.mp3',
     coverImage: '/assets/photos/album-cover.jpg',
   }
   ```

### Option B: Instant Upload in Browser
Click **Upload Song (.mp3)** directly inside the Vinyl Music Player section.

---

## 4. How to Edit Messages & Love Letter

- **Live in the Website**: Scroll to the Love Letter section and click **Edit Letter** to customize the title, greeting, paragraphs, and signature.
- **In Code**: Edit `src/config/anniversaryConfig.ts` to permanently update couple names, timeline quotes, gallery captions, or finale messages.
