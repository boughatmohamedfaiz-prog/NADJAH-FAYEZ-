export interface TimelineMilestone {
  id: string;
  year: string;
  title: string;
  quote: string;
  location: string;
  image: string;
  imageAlt: string;
}

export interface GalleryPhoto {
  id: string;
  year: string;
  era: '2022-2023' | '2024-2026';
  title: string;
  caption: string;
  location: string;
  image: string;
  rotation: number;
  aspect?: 'portrait' | 'landscape';
  objectPosition?: 'top' | 'center';
}

export interface AnniversaryConfig {
  couple: {
    partnerOne: string;
    partnerTwo: string;
    startYear: number;
    anniversaryNumber: number;
    currentYear: number;
    mainTitle: string;
    mainMessage: string;
  };
  opening: {
    prologueLineOne: string;
    prologueLineTwo: string;
    ctaLabel: string;
    envelopePreviewNote: string;
  };
  hero: {
    image: string;
    imageAlt: string;
    dedicationText: string;
  };
  timeline: TimelineMilestone[];
  gallery: GalleryPhoto[];
  letter: {
    title: string;
    salutation: string;
    paragraphs: string[];
    closing: string;
    signature: string;
  };
  music: {
    trackTitle: string;
    artistName: string;
    subtitle: string;
    /**
     * To use your real MP3 song, place it inside /public/assets/music/our-song.mp3
     * and change audioSrc below to 'assets/music/our-song.mp3'.
     * Leave as '' to use the built-in romantic piano nocturne.
     */
    audioSrc: string;
    coverImage: string;
  };
  roseSection: {
    heading: string;
    quote: string;
    buttonLabel: string;
  };
  finale: {
    headline: string;
    subheadline: string;
    tagline: string;
    dedication: string;
    kissButtonLabel: string;
    finalRevealMessage: string;
    backgroundImages: string[];
  };
}

/**
 * CENTRAL CONFIGURATION FILE
 * ---------------------------------------------------------------------------
 * Replace any photo URLs, letter paragraphs, dates, or song paths here.
 * For permanent local photos: put your photos in /public/assets/photos/
 * and set image paths to 'assets/photos/your-photo.jpg'.
 */
export const DEFAULT_ANNIVERSARY_CONFIG: AnniversaryConfig = {
  couple: {
    partnerOne: 'FAYEZ',
    partnerTwo: 'NADJAH',
    startYear: 2022,
    anniversaryNumber: 4,
    currentYear: 2026,
    mainTitle: 'FAYEZ & NADJAH — FOUR YEARS OF LOVE',
    mainMessage: 'Four Years Together, A Lifetime To Go.',
  },
  opening: {
    prologueLineOne: 'Some stories are written in books...',
    prologueLineTwo: 'Ours is written in my heart.',
    ctaLabel: 'Open Your Surprise ❤️',
    envelopePreviewNote:
      'Four years ago, you walked into my life and quietly changed everything. This little world is for you, Nadjah.',
  },
  hero: {
    image: 'assets/aistudio/24dcf99c-ca2f-40c1-8eb7-c11a211eccc1_e5356c8e.jpeg',
    imageAlt: 'Fayez and Nadjah smiling together',
    dedicationText: 'A personal love gift crafted exclusively for Nadjah',
  },
  timeline: [
    {
      id: 'y2022',
      year: '2022',
      title: 'The Beginning',
      quote: 'The year our beautiful story began.',
      location: 'Chapter I · Where It Started',
      image: 'assets/aistudio/IMG_8824_2f66621f.jpeg',
      imageAlt: 'Throwback memory from 2022 when our story began',
    },
    {
      id: 'y2023',
      year: '2023',
      title: 'Growing Together',
      quote: 'Another year of memories, smiles, and love.',
      location: 'Chapter II · Quiet Evenings',
      image: 'assets/aistudio/IMG_8820_2104b1b8.jpeg',
      imageAlt: 'Fayez and Nadjah smiling together in matching black winter jackets in 2023',
    },
    {
      id: 'y2024',
      year: '2024',
      title: 'Beautiful Memories',
      quote: 'Every moment became another reason to love you.',
      location: 'Chapter III · Golden Reflections',
      image: 'assets/aistudio/IMG_8819_38df2260.jpeg',
      imageAlt: 'Playful car selfie of Fayez and Nadjah in 2024',
    },
    {
      id: 'y2025',
      year: '2025',
      title: 'Still Choosing You',
      quote: 'Through everything, you remained my favorite person.',
      location: 'Chapter IV · Side By Side',
      image: 'assets/aistudio/IMG_8816_7119d21d.jpeg',
      imageAlt: 'Nadjah resting her head on Fayez shoulder in 2025',
    },
    {
      id: 'y2026',
      year: '2026',
      title: 'FOUR YEARS OF US',
      quote: 'Four years together, and I still want every tomorrow with you.',
      location: 'Chapter V · Our 4th Anniversary',
      image: 'assets/aistudio/24dcf99c-ca2f-40c1-8eb7-c11a211eccc1_e5356c8e.jpeg',
      imageAlt: 'Fayez and Nadjah celebrating four years together',
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      year: '2024',
      era: '2024-2026',
      title: 'Through Every Step',
      caption:
        'Even on crutches with a cast on my foot, you stood right beside me in the sun and made every hard day feel lighter.',
      location: 'Always By My Side',
      image: 'assets/aistudio/IMG_8827_fead88e4.jpeg',
      rotation: -2.1,
      aspect: 'portrait',
      objectPosition: 'top',
    },
    {
      id: 'gal-2',
      year: '2024',
      era: '2024-2026',
      title: 'Our Silliest Car Rides',
      caption:
        'No filters needed for our happiest moments — just your arm around my shoulder, funny faces, and endless laughter.',
      location: 'Car Selfies',
      image: 'assets/aistudio/IMG_8819_38df2260.jpeg',
      rotation: 2.0,
      aspect: 'portrait',
      objectPosition: 'top',
    },
    {
      id: 'gal-3',
      year: '2025',
      era: '2024-2026',
      title: 'My Favorite Place to Rest',
      caption:
        'The moment you lean your head softly against my shoulder, the whole world slows down and feels completely at peace.',
      location: 'Just Us Two',
      image: 'assets/aistudio/IMG_8816_7119d21d.jpeg',
      rotation: -1.5,
      aspect: 'portrait',
      objectPosition: 'center',
    },
    {
      id: 'gal-4',
      year: '2023',
      era: '2022-2023',
      title: 'Café Smiles',
      caption:
        'Sitting across from you at the café, laughing together — you always bring out my biggest, most honest smile.',
      location: 'Afternoon Coffee',
      image: 'assets/aistudio/IMG_8814_9414d502.jpeg',
      rotation: 2.3,
      aspect: 'landscape',
      objectPosition: 'center',
    },
    {
      id: 'gal-5',
      year: '2023',
      era: '2022-2023',
      title: 'Two Matching Moods',
      caption:
        'Playful poses, warm evenings, and never taking life too seriously as long as we are standing next to each other.',
      location: 'Candid Memories',
      image: 'assets/aistudio/IMG_8817_0a885550.jpeg',
      rotation: -1.8,
      aspect: 'landscape',
      objectPosition: 'top',
    },
    {
      id: 'gal-6',
      year: '2025',
      era: '2024-2026',
      title: 'Red Roses & Sweet Moments',
      caption:
        'Red roses wrapped on the table, golden kunafa, and the prettiest smile looking back at me under the leaves.',
      location: 'Roses For Nadjah',
      image: 'assets/aistudio/IMG_8818_1df77d8d.jpeg',
      rotation: 1.7,
      aspect: 'portrait',
      objectPosition: 'center',
    },
    {
      id: 'gal-7',
      year: '2022',
      era: '2022-2023',
      title: 'Walking Side by Side',
      caption:
        'Even an ordinary sunny walk down the street becomes a memory I want to freeze in time forever.',
      location: 'Sunny Stroll',
      image: 'assets/aistudio/IMG_8821_fe4c67b0.jpeg',
      rotation: -2.2,
      aspect: 'portrait',
      objectPosition: 'top',
    },
    {
      id: 'gal-8',
      year: '2026',
      era: '2024-2026',
      title: 'Your Hand in Mine',
      caption:
        'Holding your hand with that ring shining on your finger — four years together, and every tomorrow still belongs to us.',
      location: 'A Promise Forever',
      image: 'assets/aistudio/IMG_8826_714913de.jpeg',
      rotation: 1.9,
      aspect: 'portrait',
      objectPosition: 'center',
    },
  ],
  letter: {
    title: 'To My Beautiful NADJAH ❤️',
    salutation: 'To my princess, my love, my Nadjah ❤️',
    paragraphs: [
      'Four years… Four beautiful years filled with love, tenderness, unforgettable memories, endless laughter, and even tears. Four years in which we shared the happiest moments and the hardest days, stood beside each other through every situation, and created a story that will always have a special place in my heart.',
      "Our journey hasn't always been perfect. We've had problems, disagreements, misunderstandings, and moments when things weren't easy between us. But despite everything, we never gave up on each other. We held on, we chose to stay, we chose to understand, and most importantly, we chose to keep moving forward together. And that's what makes our love so special to me.",
      'Nadjah, you are not just the girl I love. You are my princess, my precious one, my happiness, and a beautiful part of my soul. You have become part of my everyday life, my dreams, and my future. Every little moment with you means more to me than words could ever explain.',
      "I know I'm not perfect. Sometimes I make mistakes, sometimes I don't find the right words, and sometimes we may not understand each other. But please never doubt how much you mean to me. My love for you is real, and my heart has never stopped choosing you.",
      'I want more years with you, more memories, more adventures, more laughter, more kisses, and even more challenges that we can overcome hand in hand. I want to be there for your successes, support you through your difficult days, celebrate your dreams, and remind you every single day how special you are to me.',
      "You are my princess, my greatest treasure, and the girl I want beside me for the rest of my life. I don't promise you a life without problems, but I promise you a heart that will keep fighting for us, a hand that will never willingly let go of yours, and a love that will always find a reason to stay.",
      'Thank you for these four unforgettable years, my love. Thank you for every smile, every hug, every beautiful memory, and even every difficult moment that made us stronger.',
      'I love you, NADJAH. I chose you four years ago, I choose you today, and I will keep choosing you until my very last breath. You are my forever, my princess, and my one and only. ❤️',
    ],
    closing: 'Happy 4th anniversary, my love. ♾️❤️',
    signature: 'Forever yours, FAYEZ',
  },
  music: {
    trackTitle: 'BLUE LOVE',
    artistName: 'EL GRAND TOTO',
    subtitle: 'Our Favorite Song · Fayez & Nadjah',
    audioSrc: 'assets/music/blue-love.mp3',
    coverImage: 'src/assets/images/vinyl_album_roses_1796757975512.jpg',
  },
  roseSection: {
    heading: 'Roses For You, Nadjah',
    quote:
      'If I could give you one thing in life, I would give you the ability to see yourself through my eyes. Only then would you realize how special you are to me.',
    buttonLabel: 'Bloom More Roses',
  },
  finale: {
    headline: 'FAYEZ ❤️ NADJAH',
    subheadline: 'HAPPY 4TH ANNIVERSARY',
    tagline: 'Four years down, forever to go.',
    dedication:
      'Since 2022, you have been my favorite part of life. And if I had to start our story all over again, I would still choose you, NADJAH.',
    kissButtonLabel: 'One More Kiss? 💋',
    finalRevealMessage: 'I LOVE YOU, NADJAH ❤️ — FOREVER YOURS, FAYEZ.',
    backgroundImages: [
      'assets/aistudio/IMG_8818_1df77d8d.jpeg',
      'assets/aistudio/IMG_8816_7119d21d.jpeg',
      'assets/aistudio/IMG_8814_9414d502.jpeg',
      'assets/aistudio/IMG_8826_714913de.jpeg',
    ],
  },
};
