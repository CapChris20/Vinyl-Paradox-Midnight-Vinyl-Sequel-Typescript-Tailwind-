import fetch from 'node-fetch';
import fs from 'fs';

const artists = ['Kanye West', 'Travis Scott', 'Tyler The Creator'];

async function fetchAllSongs(artist) {  // removed ": string"
  let allTracks = [];
  let offset = 0;
  const limit = 200;

  while (true) {
    const res = await fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(artist)}&entity=song&limit=${limit}&offset=${offset}`
    );
    const data = await res.json();

    if (!data.results || data.results.length === 0) break;

    allTracks = allTracks.concat(data.results);
    offset += limit;
  }

  return allTracks.map(track => ({
    trackName: track.trackName,
    previewUrl: track.previewUrl,
    collectionName: track.collectionName,
    artworkUrl100: track.artworkUrl100
  }));
}

async function saveArtistJSON(artist) {
  const tracks = await fetchAllSongs(artist);
  const fileName = `${artist.replace(/\s+/g, '_')}.json`;
  fs.writeFileSync(fileName, JSON.stringify(tracks, null, 2), 'utf8');
  console.log(`Saved ${tracks.length} tracks to ${fileName}`);
}

async function main() {
  for (const artist of artists) {
    await saveArtistJSON(artist);
  }
  console.log('All JSON files generated!');
}

main();