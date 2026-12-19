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
    date: "DECEMBER 18, 2026",
    title: "Contemplating how to make an image – then I discovered the symmetry tool", 
    song: "♫ Out Getting Ribs – Feeling Blew", 

    mediaItems: [
      {
        type: "image",
        src: "images/fuzzy-Star-copy.jpg",
        aspectRatio: "1 / 1"
      },
      {
        type: "embed",
        src: "https://www.youtube.com/embed/4NhmqfofFP4",
        aspectRatio: "1 / 1"
      },
      {
        type: "embed",
        src: "https://www.youtube.com/embed/Hn6Izd8eszA",
        aspectRatio: "1 / 1"
      },
      {
        type: "image",
        src: "images/purple-grief.jpg",
        aspectRatio: "1 / 1"
      },
      {
        type: "embed",
        src: "https://www.youtube.com/embed/J-_C1i9nfOA",
        aspectRatio: "16 / 9"
      },
      {
        type: "image",
        src: "images/blue-radial.jpg",
        aspectRatio: "1 / 1"
      },
      {
        type: "embed",
        src: "https://www.youtube.com/embed/yklypExkn_I",
        aspectRatio: "16 / 9"
      }
    ],

    intro: ""
  }
];


