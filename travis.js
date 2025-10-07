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
    
    // 25 HIGH QUALITY modern synthwave images from Static Retronix folder for Travis
    const retroImages = [
        'Static Retronix/fantasy-virtual-world-cyber-space-metaverse-city-r-2025-03-12-22-25-40-utc.jpg',
        'Static Retronix/retro-wave-cinematic-background-3d-render-endless-2024-06-23-22-32-53-utc copy.jpg',
        'Static Retronix/retro-wave-cinematic-background-3d-render-endless-2024-06-27-18-08-26-utc copy.jpg',
        'Static Retronix/retro-wave-colorful-background-endless-futuristic-2024-11-11-01-19-00-utc copy.jpg',
        'Static Retronix/synthwave-car-sunset-loop-2024-09-24-18-18-45-utc copy.jpg',
        'Static Retronix/synthwave-crossing-an-ocean-of-retro-vibes-holog-2024-07-01-20-23-38-utc copy.jpg',
        'Static Retronix/synthwave-landscape-with-glitch-and-digital-noise-2024-04-09-19-12-39-utc copy.jpg',
        'Static Retronix/synthwave-palms-road-2024-04-12-12-22-05-utc_1 copy.jpg',
        'Static Retronix/synthwave-road-2024-09-10-18-03-30-utc copy.jpg',
        'Static Retronix/retrowave-and-synthwave-style-background-2025-02-14-05-07-46-utc copy.jpg',
        'Static Retronix/sunset-ocean-glow-sun-animation-2025-02-24-02-52-00-utc copy.jpg',
        'Static Retronix/sunset-with-palm-trees-moving-and-mountain-beautif-2024-05-03-18-16-24-utc copy.jpg',
        'Static Retronix/seamless-loop-background-with-retro-futuristic-lan-2024-10-01-10-19-26-utc copy.jpg',
        'Static Retronix/this-is-a-retro-futuristic-television-that-is-feat-2025-02-11-00-06-55-utc copy.jpg',
        'Static Retronix/trendy-retro-futuristic-pink-neon-lights-retro-su-2024-02-28-05-37-08-utc copy.jpg',
        'Static Retronix/trendy-retro-futuristic-pink-neon-lights-retro-su-2024-02-28-05-37-20-utc copy.jpg',
        'Static Retronix/digital-video-game-retro-style-80s-90s-2024-07-30-02-16-17-utc copy.jpg',
        'Static Retronix/roller-coaster-in-neon-light-2024-07-24-00-32-14-utc copy.jpg',
        'Static Retronix/80s-sci-fi-moonlight-car-ride-2024-03-21-17-02-11-utc copy.jpg',
        'Static Retronix/sci-fi-moonlight-car-ride-2024-03-21-16-43-51-utc copy.jpg',
        'Static Retronix/Synthwave Neon Laser Grid Tunnel and Retro 80s Wireframe Octahedron copy.jpg',
        'Static Retronix/Synthwave Retro Grid Tunnel and Futuristic Diamond Neon Lights Glow copy.jpg',
        'Static Retronix/Synthwave Retro Wireframe Net Grid Ocean Tidal Waves and 80s Sun copy.jpg',
        'Static Retronix/Synthwave Landscape of Glowing River Mountains and Retro 80s Sun copy.jpg',
        'Static Retronix/Fly in Neon Glow 80s Synthwave Wireframe Net Grid Geometric Spheres copy.jpg'
    ];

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
            }
            else {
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
    async function loadSong(i) {
        if (!songsData.length) {
            console.log("❌ No songs available");
            TitleElement.textContent = "No songs available";
            return;
        }
        const song = songsData[i];
        if (!song || !song.previewUrl) {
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
        
        // Cycle to next image and draw on canvas
        nextRetroImage();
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
        }
        catch (err) {
            console.log("⚠️ Autoplay blocked, user needs to click play");
            TitleElement.textContent = "Tap play to start";
        }
    }
    async function initPlayer() {
        try {
            console.log("🎵 Loading Travis Scott songs...");
            const response = await fetch('Travis_Scott.json');
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            const data = await response.json();
            console.log("📁 Raw data loaded:", data.length, "total tracks");
            const rawSongs = Array.isArray(data) ? data : data.results || [];
            console.log("🎼 Processing", rawSongs.length, "songs...");
            const bannedWords = ["remix", "rework", "edit", "bootleg", "cover", "version", "mixed", "instrumental", "acapella", "demo", "live", "radio", "single", "skit", "intro", "outro", "interlude", "bonus", "explicit", "clean", "radio edit", "club mix", "extended", "short", "long", "performs", "renditions", "tribute", "vsq", "lullaby", "piano", "orchestra", "strings", "quartet", "choir", "acoustic", "unplugged", "karaoke"];
            const TravisAlbums = ["rodeo", "birds in the trap sing mcknight", "astroworld", "utopia", "jackboys", "antares"];
            songsData = rawSongs.filter((song) => {
                var _a, _b;
                const track = ((_a = song.trackName) === null || _a === void 0 ? void 0 : _a.toLowerCase()) || "";
                const album = ((_b = song.collectionName) === null || _b === void 0 ? void 0 : _b.toLowerCase()) || "";
                const hasPreview = !!song.previewUrl;
                // Must be from one of Travis's official albums
                const isTravisAlbum = TravisAlbums.some((albumName) => album.includes(albumName));
                // Must not contain any banned words (covers, renditions, etc.)
                const isNotBanned = !bannedWords.some((word) => track.includes(word) || album.includes(word));
                // For solo songs, don't require Travis in track name. For features, require Travis's name.
                const isTravisMain = !track.includes("(feat. travis scott)") && !track.includes("(feat. travis)") && !track.includes("(featuring travis scott)");
                // Must have a reasonable track length (not skits which are usually short)
                const hasValidLength = track.length > 3;
                const isValidTravisTrack = isTravisAlbum && isNotBanned && isTravisMain && hasValidLength;
                // Log filtering for debugging
                if (!hasPreview)
                    console.log("❌ No preview:", song.trackName);
                if (!isTravisAlbum)
                    console.log("❌ Not from official album:", song.trackName, "- Album:", song.collectionName);
                if (!isNotBanned)
                    console.log("❌ Contains banned word (cover/rendition):", song.trackName, "- Album:", song.collectionName);
                if (!isTravisMain)
                    console.log("❌ Travis is just a feature:", song.trackName);
                if (!hasValidLength)
                    console.log("❌ Too short (likely skit):", song.trackName);
                return hasPreview && isValidTravisTrack;
            });
            console.log("✅ Filtered to", songsData.length, "valid Travis Scott songs");
            if (songsData.length > 0) {
                console.log("🎯 First 5 songs found:");
                songsData.slice(0, 5).forEach((song, index) => {
                    console.log(`${index + 1}. ${song.trackName} - ${song.collectionName}`);
                });
                // Find Skeletons to start with
                const skeletonsIndex = songsData.findIndex((song) => { var _a; return (_a = song.trackName) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes('skeletons'); });
                let startIndex = 0;
                if (skeletonsIndex !== -1) {
                    startIndex = skeletonsIndex;
                    console.log("🎯 Starting with Skeletons:", songsData[startIndex].trackName);
                }
                else {
                    console.log("🎯 Starting with first song:", songsData[startIndex].trackName);
                }
                loadSong(startIndex);
                bgVideo.muted = true;
                bgVideo.play().catch(() => {
                    bgVideo.style.display = 'none';
                });
            }
            else {
                console.log("❌ No valid songs found after filtering");
                console.log("🔍 Sample of rejected songs:");
                rawSongs.slice(0, 10).forEach((song, index) => {
                    console.log(`${index + 1}. ${song.trackName} - ${song.collectionName}`);
                });
                TitleElement.textContent = "No valid Travis Scott songs found";
            }
        }
        catch (err) {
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
        if (songsData.length) {
            let nextIndex;
            if (isShuffle) {
                // In shuffle mode, get a random song (but not the same one)
                do {
                    nextIndex = Math.floor(Math.random() * songsData.length);
                } while (nextIndex === currentIndex && songsData.length > 1);
                console.log("⏭️ Forward (shuffle) to random index:", nextIndex);
            }
            else {
                nextIndex = (currentIndex + 1) % songsData.length;
                console.log("⏭️ Forward (normal) to index:", nextIndex);
            }
            loadSong(nextIndex);
        }
    });
    // Backward button
    BackwardButton.addEventListener('click', () => {
        if (songsData.length) {
            let prevIndex;
            if (isShuffle) {
                // In shuffle mode, get a random song (but not the same one)
                do {
                    prevIndex = Math.floor(Math.random() * songsData.length);
                } while (prevIndex === currentIndex && songsData.length > 1);
                console.log("⏮️ Backward (shuffle) to random index:", prevIndex);
            }
            else {
                prevIndex = (currentIndex - 1 + songsData.length) % songsData.length;
                console.log("⏮️ Backward (normal) to index:", prevIndex);
            }
            loadSong(prevIndex);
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
