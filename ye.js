document.addEventListener('DOMContentLoaded', () => {
    const TitleElement = document.getElementById('song-title');
    const CanvasElement = document.getElementById('song-canvas');
    const ProgressBarElement = document.getElementById('progress-bar');
    const CurrentTimeElement = document.getElementById('current-time');
    const DurationElement = document.getElementById('duration');
    const bgVideo = document.getElementById('bg-video');
    const SearchInput = document.getElementById('search-input');
    const SearchResults = document.getElementById('search-results');
    
    const allButtons = Array.from(document.querySelectorAll('.synth-control-btn'));
    
    const BackwardButton = allButtons[0];
    const PlayButton = allButtons[1];
    const PauseButton = allButtons[2];
    const ForwardButton = allButtons[3];
    
    const RepeatButton = allButtons[4];
    const VolumeUpButton = allButtons[5];
    const VolumeDownButton = allButtons[6];
    const ShuffleButton = allButtons[7];
    
    const ctx = CanvasElement.getContext('2d');

    let currentIndex = 0;
    let songsData = [];
    let isShuffle = false;
    let currentImageIndex = 0;
    
    // 25 NEW coolest retro/synthwave images from Static Retronix folder for Tyler
    const retroImages = [
        'Static Retronix/80s-sci-fi-moonlight-car-ride-2024-03-21-17-02-11-utc copy.jpg',
        'Static Retronix/glowing-sphere-2023-11-27-05-21-16-utc copy.jpg',
        'Static Retronix/Neon City 3 copy.jpg',
        'Static Retronix/Neon City 5 copy.jpg',
        'Static Retronix/neon-city-2023-11-27-05-01-08-utc copy.jpg',
        'Static Retronix/NeonCube_04 copy.jpg',
        'Static Retronix/motorcycle-palm-tree-road-2024-09-23-22-15-17-utc copy.jpg',
        'Static Retronix/Retro 80s Futuristic Synthwave Neon Laser Glow Grid Plane Rotates copy.jpg',
        'Static Retronix/Retro_Loop03_4K copy 2.jpg',
        'Static Retronix/Retro_Loop03_4K copy.jpg',
        'Static Retronix/retro-neon-spaceship-flying-through-the-mountains-2023-11-27-05-19-01-utc copy.jpg',
        'Static Retronix/retro-style-1980s-2023-11-27-05-00-57-utc copy.jpg',
        'Static Retronix/retro-wave-cinematic-background-3d-render-endless-2024-06-23-22-32-53-utc copy.jpg',
        'Static Retronix/retro-wave-cinematic-background-3d-render-endless-2024-06-27-18-08-26-utc copy.jpg',
        'Static Retronix/retro-wave-colorful-background-endless-futuristic-2024-11-11-01-19-00-utc copy.jpg',
        'Static Retronix/retro-wave-tunnel-2023-11-27-05-09-04-utc copy.jpg',
        'Static Retronix/retrofuturistic-80s-style-scifi-car-background-2023-11-27-05-02-41-utc copy.jpg',
        'Static Retronix/Retrowave Grids Loop copy.jpg',
        'Static Retronix/Retrowave Palms 4K 2 copy.jpg',
        'Static Retronix/Retrowave Sun 4K copy.jpg',
        'Static Retronix/Retrowave VJ Loop 001 copy.jpg',
        'Static Retronix/Retrowave VJ Loop 002 copy.jpg',
        'Static Retronix/Retrowave VJ Loop 003 copy.jpg',
        'Static Retronix/Retrowave VJ Loop 004 copy.jpg',
        'Static Retronix/retrowave-and-synthwave-style-background-2025-02-14-05-07-46-utc copy.jpg'
    ];

    const audioPlayer = {
        audio: new Audio(),
        context: new (window.AudioContext || window.webkitAudioContext)(),
        getAudioData: () => new Uint8Array(64).fill(0),
        formatTime: (seconds) => {
            const mins = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
            return `${mins}:${secs}`;
        }
    };

    const audio = audioPlayer.audio;

    // Function to draw random retro image on canvas
    function drawRetroImage() {
        const img = new Image();
        img.onload = () => {
            // Clear canvas
            ctx.clearRect(0, 0, CanvasElement.width, CanvasElement.height);
            
            // Draw image with cool effects
            ctx.save();
            
            // Add neon glow effect
            ctx.shadowColor = '#FF6BCF';
            ctx.shadowBlur = 20;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
            
            // Draw image with proper scaling to fit canvas
            ctx.globalAlpha = 0.8;
            
            // Calculate scale to fit image in canvas while maintaining aspect ratio
            const canvasAspect = CanvasElement.width / CanvasElement.height;
            const imageAspect = img.width / img.height;
            
            let scale, x, y;
            if (imageAspect > canvasAspect) {
                // Image is wider than canvas
                scale = CanvasElement.width / img.width;
                x = 0;
                y = (CanvasElement.height - img.height * scale) / 2;
            } else {
                // Image is taller than canvas
                scale = CanvasElement.height / img.height;
                x = (CanvasElement.width - img.width * scale) / 2;
                y = 0;
            }
            
            ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
            
            // Add some retro scan lines effect
            ctx.globalAlpha = 0.1;
            ctx.fillStyle = '#000';
            for (let i = 0; i < CanvasElement.height; i += 4) {
                ctx.fillRect(0, i, CanvasElement.width, 1);
            }
            
            ctx.restore();
            console.log("🎨 Drew retro image:", retroImages[currentImageIndex]);
        };
        
        img.onerror = () => {
            console.log("❌ Failed to load image:", retroImages[currentImageIndex]);
            // Try next image
            currentImageIndex = (currentImageIndex + 1) % retroImages.length;
            drawRetroImage();
        };
        
        img.src = retroImages[currentImageIndex];
    }

    // Function to cycle to next image
    function nextRetroImage() {
        currentImageIndex = (currentImageIndex + 1) % retroImages.length;
        drawRetroImage();
    }

    // Search functionality
    function searchSongs(query) {
        if (!query || query.length < 2) {
            SearchResults.classList.add('hidden');
            return;
        }

        const filteredSongs = songsData.filter(song => {
            const trackName = song.trackName?.toLowerCase() || '';
            const albumName = song.collectionName?.toLowerCase() || '';
            const searchQuery = query.toLowerCase();
            
            return trackName.includes(searchQuery) || albumName.includes(searchQuery);
        });

        displaySearchResults(filteredSongs);
    }

    function displaySearchResults(songs) {
        SearchResults.innerHTML = '';
        
        if (songs.length === 0) {
            SearchResults.innerHTML = '<div class="p-3 text-gray-400 text-center">No songs found</div>';
        } else {
            songs.slice(0, 10).forEach((song, index) => {
                const resultItem = document.createElement('div');
                resultItem.className = 'p-3 border-b border-synth-cyan/30 cursor-pointer hover:bg-synth-cyan/10 transition-colors';
                resultItem.innerHTML = `
                    <div class="text-white font-medium">${song.trackName}</div>
                    <div class="text-gray-400 text-sm">${song.collectionName || 'Unknown Album'}</div>
                `;
                
                resultItem.addEventListener('click', () => {
                    const songIndex = songsData.findIndex(s => s.trackName === song.trackName);
                    if (songIndex !== -1) {
                        loadSong(songIndex);
                        SearchResults.classList.add('hidden');
                        SearchInput.value = '';
                    }
                });
                
                SearchResults.appendChild(resultItem);
            });
        }
        
        SearchResults.classList.remove('hidden');
    }

    // Search input event listeners
    SearchInput.addEventListener('input', (e) => {
        searchSongs(e.target.value);
    });

    SearchInput.addEventListener('focus', () => {
        if (SearchResults.children.length > 0) {
            SearchResults.classList.remove('hidden');
        }
    });

    // Hide search results when clicking outside
    document.addEventListener('click', (e) => {
        if (!SearchInput.contains(e.target) && !SearchResults.contains(e.target)) {
            SearchResults.classList.add('hidden');
        }
    });

    async function loadSong(i) {
        if(!songsData.length){
            console.log("❌ No songs available");
                            TitleElement.textContent = "No songs available";
            return;
        }

        const song = songsData[i];
        if(!song || !song.previewUrl){
            console.log("❌ Invalid song data at index", i);
                            TitleElement.textContent = "Invalid song data";
            return;
                        }

        console.log("🎵 Loading song:", song.trackName);
                        currentIndex = i;
                        audio.pause();
                        audio.src = song.previewUrl;
                        audio.crossOrigin = "anonymous";
        audio.volume = 0.7; // Set initial volume
        // Display song name with album info and proper capitalization
        const capitalizeWords = (str) => {
            return str.toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
        };
        
        const songDisplay = song.collectionName 
            ? `${capitalizeWords(song.trackName)} (${capitalizeWords(song.collectionName)})`
            : capitalizeWords(song.trackName);
        TitleElement.textContent = songDisplay;
                        ProgressBarElement.value = '0';
                        CurrentTimeElement.textContent = '0:00';

        audio.onloadedmetadata = () => {
            console.log("✅ Audio metadata loaded, duration:", audio.duration);
                            DurationElement.textContent = audioPlayer.formatTime(audio.duration);
                            ProgressBarElement.max = Math.floor(audio.duration).toString();
                        };

        audio.onerror = (e) => {
            console.error("❌ Audio error:", e);
            TitleElement.textContent = "Error loading audio";
        };

        try {
            await audio.play();
                        PlayButton.style.display = 'none';
                        PauseButton.style.display = 'inline-block';
            console.log("▶️ Song started playing");
            
            // Draw a new retro image for this song
            drawRetroImage();
        } catch (err) {
            console.log("⚠️ Autoplay blocked, user needs to click play");
                        TitleElement.textContent = "Tap play to start";
        }
    }

    async function initPlayer() {
        try {
            console.log("🎵 Loading Kanye West songs...");
            const response = await fetch('Kanye_West.json');
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            
            const data = await response.json();
            console.log("📁 Raw data loaded:", data.length, "total tracks");
            
            const rawSongs = Array.isArray(data) ? data : data.results || [];
            console.log("🎼 Processing", rawSongs.length, "songs...");

            const bannedWords = ["remix", "rework", "edit", "bootleg", "cover", "version", "mixed", "instrumental", "acapella", "demo", "live", "radio", "single", "skit", "intro", "outro", "interlude", "bonus", "explicit", "clean", "radio edit", "club mix", "extended", "short", "long", "performs", "renditions", "tribute", "vsq", "lullaby", "piano", "orchestra", "strings", "quartet", "choir", "acoustic", "unplugged", "karaoke", "cruel summer"];
           const kanyeAlbums = ["the college dropout", "late registration", "graduation", "808s & heartbreak", "my beautiful dark twisted fantasy", "yeezus", "the life of pablo", "ye", "jesus is king", "donda", "donda 2"];

            songsData = rawSongs.filter((song) => {
                const track = song.trackName?.toLowerCase() || "";
                const album = song.collectionName?.toLowerCase() || "";
                const hasPreview = !!song.previewUrl;
                
                // Must be from one of Tyler's official albums
                const isKanyeAlbum = kanyeAlbums.some((albumName) => album.includes(albumName));
                
                // Must not contain any banned words (covers, renditions, etc.)
                const isNotBanned = !bannedWords.some((word) => track.includes(word) || album.includes(word));
                
                // For solo songs, don't require Tyler in track name. For features, require Tyler's name.
                const isKanyeMain = !track.includes("(feat. kanye west)") && !track.includes("(feat. kanye)") && !track.includes("(featuring kanye west)");
                
                // Must have a reasonable track length (not skits which are usually short)
                const hasValidLength = track.length > 3;
                
                const isValidKanyeTrack = isKanyeAlbum && isNotBanned && isKanyeMain && hasValidLength;
                
                // Log filtering for debugging
                if (!hasPreview) console.log("❌ No preview:", song.trackName);
                if (!isKanyeAlbum) console.log("❌ Not from official album:", song.trackName, "- Album:", song.collectionName);
                if (!isNotBanned) console.log("❌ Contains banned word (cover/rendition):", song.trackName, "- Album:", song.collectionName);
                if (!isKanyeMain) console.log("❌ Tyler is just a feature:", song.trackName);
                if (!hasValidLength) console.log("❌ Too short (likely skit):", song.trackName);
                
                return hasPreview && isValidKanyeTrack;
            });

            console.log("✅ Filtered to", songsData.length, "valid Kanye West songs");
            
            if (songsData.length > 0) {
                console.log("🎯 First 5 songs found:");
                songsData.slice(0, 5).forEach((song, index) => {
                    console.log(`${index + 1}. ${song.trackName} - ${song.collectionName}`);
                });
                
                // Find Monster or Ghost Town to start with
                const monsterIndex = songsData.findIndex(song => 
                    song.trackName?.toLowerCase().includes('monster')
                );
                const ghostTownIndex = songsData.findIndex(song => 
                    song.trackName?.toLowerCase().includes('ghost town')
                );
                
                let startIndex = 0;
                if (monsterIndex !== -1) {
                    startIndex = monsterIndex;
                    console.log("🎯 Starting with Monster:", songsData[startIndex].trackName);
                } else if (ghostTownIndex !== -1) {
                    startIndex = ghostTownIndex;
                    console.log("🎯 Starting with Ghost Town:", songsData[startIndex].trackName);
                } else {
                    console.log("🎯 Starting with first song:", songsData[startIndex].trackName);
                }
                
                loadSong(startIndex);
                            bgVideo.muted = true;
                bgVideo.play().catch(() => {
                                bgVideo.style.display = 'none';
                            });
            } else {
                console.log("❌ No valid songs found after filtering");
                console.log("🔍 Sample of rejected songs:");
                rawSongs.slice(0, 10).forEach((song, index) => {
                    console.log(`${index + 1}. ${song.trackName} - ${song.collectionName}`);
                });
                TitleElement.textContent = "No valid Tyler the Creator songs found";
            }
        } catch (err) {
            console.error("❌ Failed to load:", err);
                        TitleElement.textContent = "Error loading songs";
                }
    }

    initPlayer();

    // Play button
    PlayButton.addEventListener('click', () => {
        console.log("▶️ Play button clicked");
        audio.play().then(() => {
            PlayButton.style.display = 'none';
            PauseButton.style.display = 'inline-block';
        }).catch(err => {
            console.error("❌ Play error:", err);
        });
    });

    // Pause button
    PauseButton.addEventListener('click', () => {
        console.log("⏸️ Pause button clicked");
        audio.pause();
        PlayButton.style.display = 'inline-block';
        PauseButton.style.display = 'none';
    });

    // Forward button
    ForwardButton.addEventListener('click', () => {
        if(songsData.length){
            let nextIndex;
            if (isShuffle) {
                // In shuffle mode, get a random song (but not the same one)
                do {
                    nextIndex = Math.floor(Math.random() * songsData.length);
                } while (nextIndex === currentIndex && songsData.length > 1);
                console.log("⏭️ Forward (shuffle) to random index:", nextIndex);
            } else {
                nextIndex = (currentIndex + 1) % songsData.length;
                console.log("⏭️ Forward (normal) to index:", nextIndex);
            }
            loadSong(nextIndex);
            // Cycle to next retro image
            nextRetroImage();
        }
    });

    // Backward button
    BackwardButton.addEventListener('click', () => {
        if(songsData.length){
            let prevIndex;
            if (isShuffle) {
                // In shuffle mode, get a random song (but not the same one)
                do {
                    prevIndex = Math.floor(Math.random() * songsData.length);
                } while (prevIndex === currentIndex && songsData.length > 1);
                console.log("⏮️ Backward (shuffle) to random index:", prevIndex);
            } else {
                prevIndex = (currentIndex - 1 + songsData.length) % songsData.length;
                console.log("⏮️ Backward (normal) to index:", prevIndex);
            }
            loadSong(prevIndex);
            // Cycle to next retro image
            nextRetroImage();
        }
    });

    // Repeat button
    RepeatButton.addEventListener('click', () => {
        audio.loop = !audio.loop;
        RepeatButton.classList.toggle('active', audio.loop);
        console.log("🔁 Repeat", audio.loop ? "ON" : "OFF");
    });

    // Volume Up button
    VolumeUpButton.addEventListener('click', () => {
        audio.volume = Math.min(audio.volume + 0.1, 1);
        console.log("🔊 Volume:", Math.round(audio.volume * 100) + "%");
    });

    // Volume Down button
    VolumeDownButton.addEventListener('click', () => {
        audio.volume = Math.max(audio.volume - 0.1, 0);
        console.log("🔉 Volume:", Math.round(audio.volume * 100) + "%");
    });
    ShuffleButton.addEventListener('click', () => {
        isShuffle = !isShuffle;
        ShuffleButton.classList.toggle('active', isShuffle);
        console.log("🔀 Shuffle", isShuffle ? "ON" : "OFF");
        
        // If shuffle is turned on and we have songs, play a random song
        if (isShuffle && songsData.length > 0) {
            const randomIndex = Math.floor(Math.random() * songsData.length);
            console.log("🎲 Playing random song at index:", randomIndex);
            loadSong(randomIndex);
        }
    });

    // Progress bar scrubbing
    ProgressBarElement.addEventListener('input', (e) => {
        const target = e.target;
        const time = Number(target.value);
            if (!isNaN(time)) {
                audio.currentTime = time;
                CurrentTimeElement.textContent = audioPlayer.formatTime(time);
            }
        });

        // Update progress bar as song plays
    audio.addEventListener('timeupdate', () => {
        const time = Math.floor(audio.currentTime);
            ProgressBarElement.value = time.toString();
            CurrentTimeElement.textContent = audioPlayer.formatTime(time);
        });

        // Auto-play next song when current ends
    audio.addEventListener('ended', () => {
            if (!audio.loop) {
                ForwardButton.click();
            }
        });

        // Resume audio context on user interaction
    document.addEventListener('click', () => {
            if (audioPlayer.context.state === 'suspended') {
                audioPlayer.context.resume();
            }
        }, { once: true });
    });
