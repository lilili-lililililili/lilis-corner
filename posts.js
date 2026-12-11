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
    date: "A LITTLE WHILE AGO",
    category: "video / experiment",
    title: "A feeling I couldn't quite explain",
    text: "A place to put a film, a few stills, and a note about the feeling or song that led me there. Replace this sample entry with something you've made.",
    media: { type: "image", src: "images/your-image-goes-here.jpg", caption: "Replace this with one of your own images." },
    footer: "something in progress ✿"
  },
  {
    date: "RECENTLY",
    category: "notes / fragments",
    title: "Things I'm collecting",
    text: "Little observations, visual references, stray thoughts, and things I want to remember. Your journal doesn't have to be finished or make perfect sense.",
    footer: "a small collection ♡"
  },
  {
    date: "A STARTING POINT",
    category: "hello",
    title: "The beginning of a little archive",
    text: "This is your first page. Add your own entries, change the colors, rearrange things, and let the website grow with you.",
    footer: "welcome to my little internet"
  }
];
