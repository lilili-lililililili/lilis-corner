/*
  ADD YOUR JOURNAL ENTRIES HERE.
  Copy one entry object, paste it at the top of the list, and change its details.
  Put photos/videos in the "images" folder and use paths like "images/my-photo.jpg".

  For an image: media: { type: "image", src: "images/my-photo.jpg", caption: "optional caption" }
  For a video file: media: { type: "video", src: "images/my-film.mp4" }
  For a YouTube/Vimeo embed: media: { type: "embed", src: "https://www.youtube.com/embed/VIDEO_ID" }
  You can omit the media line if the entry is text-only.
*/

const posts = [
  {
    id: "the-ritual",
    date: "DECEMBER 11, 2026",
    title: "The Ritual",

media: {
  type: "embed",
  src: "https://www.youtube.com/embed/D3oXil5uXFI"
},

intro: "These critters are up to no good!! 👁️⃤𖤐.ᐟ.ᐟ",

details: [
  "animated stills: 35mm film soaked in laundry detergent, soap, soda, salt",
  "feat. my voice singing/chanting, giggling, coughing, whispering",
  "SFX recorded by me",
  "one layer of whispering soundtrack from Soundly"
      ]
 
  },
  {
    id: "symmetry-tool",
    date: "DECEMBER 18, 2026",
    title: "Contemplating how to make an image ꔛꔛꔛ‬ then I discovered the symmetry tool", 
    song: "Out Getting Ribs – Feeling Blew", 

    mediaItems: [
      {
        type: "image",
        src: "images/fuzzy-Star-copy.jpg",
        aspectRatio: "1 / 1",
        caption: "I wanted to doodle, but when I was confronted with a blank page I had no idea what to do. So this is what I produced. Also the reason why I compare it to video is bc I'm a video editor so that's like my main thing."
      },
      {
        type: "embed",
        src: "https://www.youtube.com/embed/4NhmqfofFP4",
        aspectRatio: "1 / 1",
        caption: "I scrolled through my saved IG reels and saw someone using the symmetry tool in Photoshop, so I gave it a try and it was so fun! Made this guy, and when I was playing with the hue slider I loved how it shifted colors, so I decided to bring it into After Effects and animate it exactly how I was playing with the sliders."
      },
      {
        type: "embed",
        src: "https://www.youtube.com/embed/Hn6Izd8eszA",
        aspectRatio: "1 / 1",
        caption: "Another animated symmetry drawing"
      },
      {
        type: "image",
        src: "images/purple-grief.jpg",
        aspectRatio: "1 / 1",
        caption: "I played around with different symmetry tools. There was a cool spiral one that I used to produce the greyish scribbles in the background. You can see the video of my process in the next slide"
      },
      {
        type: "embed",
        src: "https://www.youtube.com/embed/J-_C1i9nfOA",
        aspectRatio: "16 / 9"
      },
      {
        type: "image",
        src: "images/blue-radial.jpg",
        aspectRatio: "1 / 1",
        caption: "Playing with the circle and triangle(?) symmetry tool. I really like how this drawing came out. I like adding the little airbrush dots in the background, kinda looks like anime eyes."
      },
      {
        type: "embed",
        src: "https://www.youtube.com/embed/yklypExkn_I",
        aspectRatio: "16 / 9",
        caption: "Screenrecording of me making previous image"
      }
    ],

    text: "So, while at first I struggled to bring forth an image on a blank canvas, once I discovered a fun tool that almost has a mind of its own, I found it much easier to create. For me personally I think I do my best when I'm working relationally with something, responding to, reacting to, or enhancing something that already exists. With a blank page there's so much pressure to produce A Thing and the question becomes what is worth producing? What should I make exist? But when you are playing with something just to see where it goes, then Something Emerges. I wish I had screen recordings of the first 2 drawings (the green wizard tree man and the blue face) bc that's when I was first discovering the symmetry tool and you could see the process of me following the emerging lines. But yeah, fun stuff.",
    intro: ""
  },
    {
    id: "bryce-dec-24-26",
    date: "DECEMBER 24, 2026",
    title: "Things I Made With Bryce", 
    song: "aquatic chrome dreams – Aero Audio", 

    mediaItems: [
      {
        type: "image",
        src: "images/bryce-entry-12.24.26/Bryce 01_11.25.26.jpeg",
        aspectRatio: "320 / 221",
      },
      {
        type: "image",
        src: "images/bryce-entry-12.24.26/Bryce 03_11.25.26.jpeg",
        aspectRatio: "320 / 221",
      },
      {
        type: "image",
        src: "images/bryce-entry-12.24.26/Bryce 02_11.25.26.jpeg",
        aspectRatio: "320 / 221",
      },
      {
        type: "image",
        src: "images/bryce-entry-12.24.26/bryce 01.jpeg",
        aspectRatio: "320 / 221",
      },
      {
        type: "image",
        src: "images/bryce-entry-12.24.26/bryce 02.jpeg",
        aspectRatio: "320 / 221",
      },
      {
        type: "image",
        src: "images/bryce-entry-12.24.26/bryce 03.jpeg",
        aspectRatio: "320 / 221",
      },
      {
        type: "image",
        src: "images/bryce-entry-12.24.26/bryce04.jpeg",
        aspectRatio: "320 / 221",
      },
    ],

    intro: "The first 3 images I made on my own at home on 11/25/26, the following 4 images I made at the Bryce 3D Workshop at Tiat Place (the intersection of art and technology) in San Francisco on 11/22/26.",
    text: "Bryce is a 30 year old 3D modeling software released in 1994. I brought my laptop to the workshop and learned how to use the Bryce simulator. One thing me and everyone else loved was how user friendly it is. Like nowadays if you want to learn 3D you gotta watch a bunch of After Effects turotials (which is soemthing I def want to do, but yeah has a learning curve for sure). I was locked in at the workshop sitting on the ground with my back hunched like a shrimp at my laptop. It was super fun, and now I get to play with it at home too. Here's the link to the simulator if anyone is interested: https://bryce.britt.sh/ ",
  },
  {
    id: "loki-inabox",
    date: "DECEMBER 27, 2026",
    title: "Loki inabox PNG", 
    song: "VOL 8 ITEM 126 – Homeshake", 

    mediaItems: [
      {
        type: "image",
        src: "images/loki-thumbnail/loki box.png",
        aspectRatio: "1796 / 1713",
      },
      {
        type: "image",
        src: "images/loki-thumbnail/loki-screenshot.png",
        aspectRatio: "1572 / 971",
      },
    ],

    text: "I made this lil PNG of my cat Loki in a box to use as a thumbnail for one of my computer folders hehe (pixelated effect is intentional)",
    intro: ""
  },
  {
    id: "christmas-cyanotypes",
    date: "DECEMBER 28, 2026",
    title: "Christmas Cyanotypes – autumn leaves", 
    song: "Behind Glass – A.G. Cook", 

    mediaItems: [
  {
        type: "image",
        src: "images/christmas cyanotype 12.24.26/EPSON002.JPG",
        aspectRatio: "1642 / 1151",
      },
      {
        type: "image",
        src: "images/christmas cyanotype 12.24.26/EPSON001.JPG",
        aspectRatio: "1642 / 1151",
      },
      {
        type: "image",
        src: "images/christmas cyanotype 12.24.26/EPSON003.jpg",
        aspectRatio: "1151 / 1642",
      },
      {
        type: "embed",
        src: "https://www.youtube.com/embed/zUIJte9lhwY",
        aspectRatio: "16 / 9",
      },
      {
        type: "image",
        src: "images/christmas cyanotype 12.24.26/IMG_6004.jpeg",
        aspectRatio: "4 / 3",
      },
      {
        type: "image",
        src: "images/christmas cyanotype 12.24.26/IMG_6011.jpeg",
        aspectRatio: "4 / 3",
      },
       {
        type: "image",
        src: "images/christmas cyanotype 12.24.26/IMG_6012.jpeg",
        aspectRatio: "4 / 3",
      },
       {
        type: "image",
        src: "images/christmas cyanotype 12.24.26/IMG_6019.jpeg",
        aspectRatio: "4 / 3",
      },
    ],

    text: "Scans of my cyanotypes, a vid of kitties watching over me making them, and bts of me packaging them as Christmas gifts (along with my b&w 35mm darkroom prints).",
    intro: ""
  },
  {
    id: "function-of-my-energy",
    date: "December 31, 2026",
    title: "A visual representation of a function of my energy",
    song: "Home at Last – Homeshake",

    mediaItems: [
  {
    type: "image",
    src: "images/brighter-function-image.jpg",
    aspectRatio: "1 / 1",
  },
   {
    type: "embed",
    src: "https://www.youtube.com/embed/MppItgMjN0g",
    aspectRatio: "16 / 9",
   },
  ],

  intro: "It was so satisfying making these shapes, I had never done it before but I was able to create exactly the image I had in my mind. The text on the image says as follows:",  
  text: "I was spending time with people and this is how I saw my energy in relation to them. it felt like my energy pulled at theirs from top to bottom offering expansion but to them it felt like tension because they weren’t expecting to be pulled. so I think i made them uncomfortable, but only very slightly, and definitely subconsciously. when I left the gathering, i reflected on the minute tensions that appeared during our internactions and when I pondered on it, I saw my energy in this form."  
 },
 {
    id: "todays-walk-jan-01-27",
    date: "Janurary 1st, 2027",
    title: "Today's Walk, and some more",
    song: "Gulp – Otto Benson",

    mediaItems: [
  {
    type: "image",
    src: "images/todays-walk-01.01.27/IMG_6131.jpeg",
    aspectRatio: "4 / 3",
  },
  {
    type: "image",
    src: "images/todays-walk-01.01.27/IMG_6114.jpeg",
    aspectRatio: "3 / 4",
  },
  {
    type: "image",
    src: "images/todays-walk-01.01.27/IMG_6120.jpeg",
    aspectRatio: "4 / 3",
  },
  {
    type: "image",
    src: "images/todays-walk-01.01.27/IMG_6123.jpeg",
    aspectRatio: "3 / 4",
  },
  {
    type: "image",
    src: "images/todays-walk-01.01.27/IMG_6127.jpeg",
    aspectRatio: "4 / 3",
  },
  {
    type: "image",
    src: "images/todays-walk-01.01.27/IMG_6130.jpeg",
    aspectRatio: "3 / 4",
  },
  {
    type: "image",
    src: "images/todays-walk-01.01.27/IMG_6132.jpeg",
    aspectRatio: "4 / 3",
  },
  {
    type: "image",
    src: "images/todays-walk-01.01.27/IMG_6136.jpeg",
    aspectRatio: "3 / 4",
  },
  {
    type: "image",
    src: "images/todays-walk-01.01.27/IMG_6139.jpeg",
    aspectRatio: "4 / 3",
  },
 ],

 text: "sleeping serum; the perfect purple. a beautiful day. hibernation season. new calender year but I'm on my own timeline., and right now I want to be more compassionate towards myself. I don't want to guilt myself into needing to optimize my mindset and my time and my life direction when I'm actually tired and cranky and moody and depleted and whatever else. Everything must come to an end. Nothing lasts forever. I want to stay in the good moments forever. I want ecstasy, I want bliss, and I want it constantly. But my body, and my emotional body, has its own agenda and I need to be kind to that. I want to speak to the part of me that always wants things to be better. What is your motivation? Where did you come from? And can we learn to live in harmony with the constraints of physical reality?",  
 intro: "" 
 }, 
];


