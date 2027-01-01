// Put one song (.mp3, .m4a or .wav) in the assets folder and it becomes the music.
export const songFile = Object.values(
  import.meta.glob('../assets/*.{mp3,MP3,m4a,wav}', { eager: true, query: '?url', import: 'default' }),
)[0]
