// ============================================
// INTERFACES - Define the "shape" of objects
// ============================================

// Interface: A contract that defines what properties an object must have and their types
// This describes a song object from the iTunes API
interface Song {
    trackName: string;           // Required: Song title (string type)
    previewUrl: string;          // Required: URL to 30-second preview
    collectionName?: string;     // Optional: Album name (? means optional)
    artworkUrl100?: string;      // Optional: Album artwork URL
}

// Interface for our custom audio player object
interface AudioPlayer {
    audio: HTMLAudioElement;                      // The HTML5 Audio element
    context: AudioContext;                        // Web Audio API context
    getAudioData: () => Uint8Array;              // Function that returns array of audio data
    formatTime: (seconds: number) => string;     // Function that takes number, returns formatted string
}

// ============================================
// DOM LOADED EVENT - TypeScript in action
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    
    // TYPE ASSERTIONS: Tell TypeScript what type an element is
    // "as HTMLParagraphElement" is a type assertion - we're telling TS this IS a paragraph element
    const TitleElement = document.getElementById('song-title') as HTMLParagraphElement;
    
    // Without "as", getElementById returns "HTMLElement | null" (could be any element or nothing)
    // With "as", we're saying "trust me, this is specifically a canvas element"
    const CanvasElement = document.getElementById('song-canvas') as HTMLCanvasElement;
    const ProgressBarElement = document.getElementById('progress-bar') as HTMLInputElement;
    const CurrentTimeElement = document.getElementById('current-time') as HTMLSpanElement;
    const DurationElement = document.getElementById('duration') as HTMLSpanElement;
    const bgVideo = document.getElementById('bg-video') as HTMLVideoElement;
    
    // ARRAY TYPE: HTMLButtonElement[] means "array of button elements"
    // Array.from() converts NodeList to Array, then we assert the type
    const allButtons = Array.from(document.querySelectorAll('.synth-control-btn')) as HTMLButtonElement[];
    
    // Destructuring array by index - these are typed as HTMLButtonElement
    const BackwardButton = allButtons[0];
    const PlayButton = allButtons[1];
    const PauseButton = allButtons[2];
    const ForwardButton = allButtons[3];
    const RepeatButton = allButtons[4];
    const VolumeUpButton = allButtons[5];
    const VolumeDownButton = allButtons[6];
    const ShuffleButton = allButtons[7];
    
    // getContext returns "CanvasRenderingContext2D | null", we assert it's definitely the 2D context
    const ctx = CanvasElement.getContext('2d') as CanvasRenderingContext2D;

    // ============================================
    // TYPED VARIABLES - Explicit type annotations
    // ============================================
    
    // : number explicitly says this variable can only hold numbers
    let currentIndex: number = 0;
    
    // : Song[] means "array of Song objects" (using our interface from above)
    let songsData: Song[] = [];
    
    // : boolean means only true or false
    let isShuffle: boolean = false;
    let currentImageIndex: number = 0;
    
    // : string[] means "array of strings"
    const retroImages: string[] = [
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

    // ============================================
    // OBJECT WITH INTERFACE - Implementing AudioPlayer
    // ============================================
    
    // audioPlayer must match the AudioPlayer interface structure
    const audioPlayer: AudioPlayer = {
        audio: new Audio(),  // Creates HTMLAudioElement
        
        // (window as any) is a type assertion to access webkitAudioContext
        // Some browsers use webkitAudioContext, TS doesn't know about it by default
        context: new (window.AudioContext || (window as any).webkitAudioContext)(),
        
        // Arrow function with explicit return type (): Uint8Array
        // This function returns a typed array of 64 zeros
        getAudioData: (): Uint8Array => new Uint8Array(64).fill(0),
        
        // Function with parameter type (seconds: number) and return type : string
        formatTime: (seconds: number): string => {
            const mins = Math.floor(seconds / 60);
            // toString() converts number to string, padStart adds leading zeros
            const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
            return `${mins}:${secs}`;  // Template literal returns string
        }
    };

    // Create shorthand reference (still typed as HTMLAudioElement)
    const audio = audioPlayer.audio;

    // ============================================
    // TYPED FUNCTIONS - Function signatures
    // ============================================
    
    // (): void means "returns nothing" (no return value)
    function drawRetroImage(): void {
        const img = new Image();  // TS knows this is HTMLImageElement
        
        // onload callback - TypeScript infers the types inside
        img.onload = () => {
            // () = empty parentheses (no parameters)
            // => = fat arrow, separates parameters from function body
            
            ctx.clearRect(0, 0, CanvasElement.width, CanvasElement.height);
            // ctx = canvas context object
            // .clearRect = method that clears a rectangle
            // (0, 0, width, height) = four arguments (x, y, width, height)
            // 0 = number literal
            // , = comma separates arguments
            
            ctx.save();
            
            // These are all properties of CanvasRenderingContext2D
            // TS will error if you use wrong property names or types
            ctx.shadowColor = '#2DE2E6';
            ctx.shadowBlur = 20;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
            ctx.globalAlpha = 0.8;
            
            // Type annotations for calculated values
            const canvasAspect = CanvasElement.width / CanvasElement.height;
            const imageAspect = img.width / img.height;
            
            // EXPLICIT TYPING: declaring multiple variables with types
            let scale: number, x: number, y: number;
            
            if (imageAspect > canvasAspect) {
                // if = conditional keyword
                // (condition) = parentheses wrap the condition to check
                // > = greater than operator
                // { = opening brace for if block
                
                scale = CanvasElement.width / img.width;
                // / = division operator
                x = 0;
                y = (CanvasElement.height - img.height * scale) / 2;
                // * = multiplication operator
                // - = subtraction operator
                
            } else {
                // else = keyword for alternative condition
                scale = CanvasElement.height / img.height;
                x = (CanvasElement.width - img.width * scale) / 2;
                y = 0;
            }
            
            // drawImage expects specific parameter types - TS checks this
            ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
            
            ctx.globalAlpha = 0.1;
            ctx.fillStyle = '#000';
            
            // Loop with typed iterator
            for (let i = 0; i < CanvasElement.height; i += 4) {
                // for = loop keyword
                // let i = 0 = initialize counter variable at 0
                // ; = semicolon separates loop parts
                // i < CanvasElement.height = condition (keep looping while this is true)
                // < = less than operator
                // i += 4 = increment i by 4 each loop (shorthand for i = i + 4)
                
                ctx.fillRect(0, i, CanvasElement.width, 1);
            }
            
            ctx.restore();
            console.log("Drew retro image:", retroImages[currentImageIndex]);
            // console.log() = function that prints to browser console
            // [currentImageIndex] = square brackets access array element at index
        };
        
        img.onerror = () => {
            console.log("Failed to load image:", retroImages[currentImageIndex]);
            currentImageIndex = (currentImageIndex + 1) % retroImages.length;
            // % = modulo operator (remainder after division)
            // Wraps back to 0 when reaching end
            drawRetroImage();
        };
        
        img.src = retroImages[currentImageIndex];
    }

    function nextRetroImage(): void {
        currentImageIndex = (currentImageIndex + 1) % retroImages.length;
        drawRetroImage();
    }

    // ============================================
    // ASYNC FUNCTION - Promise<void> return type
    // ============================================
    
    // async functions always return a Promise
    // Promise<void> means "a promise that resolves to nothing"
    async function loadSong(i: number): Promise<void> {
        // Guard clause - early return if no songs
        if(!songsData.length){
            // ! = exclamation mark, NOT operator (reverses true/false)
            // .length = property that gives array length
            // !songsData.length means "if length is 0" (0 is falsy, ! makes it true)
            
            console.log("No songs available");
            TitleElement.textContent = "No songs available";
            return;  // void function can return nothing
        }

        // Indexing into typed array - TS knows this is a Song object
        const song = songsData[i];
        
        // Type guard - check if song exists and has required property
        if(!song || !song.previewUrl){
            // || = double pipe, OR operator
            // !song = if song doesn't exist
            // || !song.previewUrl = OR if previewUrl doesn't exist
            
            console.log("Invalid song data at index", i);
            TitleElement.textContent = "Invalid song data";
            return;
        }

        console.log("Loading song:", song.trackName);
        currentIndex = i;
        audio.pause();  // HTMLAudioElement method
        audio.src = song.previewUrl;  // TS ensures previewUrl is a string
        audio.crossOrigin = "anonymous";
        audio.volume = 0.7;
        // 0.7 = decimal number (70% volume)
        
        // NESTED FUNCTION with explicit parameter and return types
        const capitalizeWords = (str: string): string => {
            // = (str: string): string => { } = arrow function with parameter and return type
            // str = parameter name
            // : string = parameter type
            // : string (after parentheses) = return type
            
            // .toLowerCase() and replace() are string methods - TS knows this
            return str.toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
            // /\b\w/g = regular expression (pattern matching)
            // / / = slashes wrap the regex pattern
            // \b = word boundary
            // \w = word character
            // g = flag meaning "global" (replace all matches)
            // l => l.toUpperCase() = arrow function taking parameter l
        };
        
        // TERNARY OPERATOR with type-safe string concatenation
        // song.collectionName is string | undefined, so we check it first
        const songDisplay = song.collectionName 
            ? `${capitalizeWords(song.trackName)} (${capitalizeWords(song.collectionName)})`
            : capitalizeWords(song.trackName);
        // ? : = ternary operator (conditional expression)
        // condition ? valueIfTrue : valueIfFalse
        // ` ` = backticks create template literals (strings with embedded expressions)
        // ${ } = dollar sign + curly braces embed expressions in template literals
            
        TitleElement.textContent = songDisplay;
        ProgressBarElement.value = '0';  // Input value is string
        CurrentTimeElement.textContent = '0:00';

        // Event handler - no explicit types needed, TS infers them
        audio.onloadedmetadata = () => {
            console.log("Audio metadata loaded, duration:", audio.duration);
            DurationElement.textContent = audioPlayer.formatTime(audio.duration);
            // Math.floor returns number, .toString() converts to string for input.max
            ProgressBarElement.max = Math.floor(audio.duration).toString();
            // .toString() = converts number to string
        };

        // Error handler - parameter 'e' is inferred as Event
        audio.onerror = (e) => {
            console.error("Audio error:", e);
            // console.error() = logs error to console (shows in red)
            TitleElement.textContent = "Error loading audio";
        };

        // TRY-CATCH with async/await
        try {
            // try = keyword starts block that might throw errors
            
            // await pauses execution until promise resolves
            await audio.play();  // Returns Promise<void>
            // await = keyword pauses execution until Promise resolves
            
            PlayButton.style.display = 'none';
            PauseButton.style.display = 'inline-block';
            console.log("Song started playing");
            drawRetroImage();
            
        } catch (err) {
            // catch = keyword handles errors from try block
            // (err) = parameter that receives the error
            // err is type 'unknown' by default in TS
            
            console.log("Autoplay blocked, user needs to click play");
            TitleElement.textContent = "Tap play to start";
        }
    }

    // ============================================
    // FETCH API with TYPE SAFETY
    // ============================================
    
    async function initPlayer(): Promise<void> {
        try {
            console.log("Loading Kanye West songs...");
            
            // fetch returns Promise<Response>
            const response = await fetch('Kanye_West.json');
            
            // response.ok is boolean property
            if (!response.ok) {
                // Template literal with type-safe string interpolation
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
                // throw = keyword that creates an error
                // new Error() = creates new error object
            }
            
            // .json() returns Promise<any> - we'll type it next
            const data = await response.json();
            console.log("Raw data loaded:", data.length, "total tracks");
            
            // TYPE GUARD: Check if data is array, otherwise try to get results property
            // If both fail, default to empty array
            const rawSongs: Song[] = Array.isArray(data) ? data : data.results || [];
            // Array.isArray() = function that checks if something is an array
            console.log("Processing", rawSongs.length, "songs...");

            // Array of strings - explicitly typed
            const bannedWords: string[] = [
                "remix", "rework", "edit", "bootleg", "cover", "version", 
                "feat", "featuring", "ft.", "mixed", "instrumental", "acapella", 
                "demo", "live", "radio", "single", "skit", "intro", "outro", 
                "interlude", "bonus", "explicit", "clean", "radio edit", 
                "club mix", "extended", "short", "long", "performs", "renditions", 
                "tribute", "vsq", "lullaby", "piano", "orchestra", "strings", 
                "quartet", "choir", "acoustic", "unplugged", "karaoke", 
                "cruel summer", "truth", "exposed", "david bowie", "chandler moore", 
                "firmament", "drone", "sightings", "predicts", "time", 
                "beat bangers", "boogaloo", "shit talkin"
            ];
            
            const kanyeAlbums: string[] = [
                "the college dropout", "late registration", "graduation", 
                "808s & heartbreak", "my beautiful dark twisted fantasy", 
                "yeezus", "the life of pablo", "ye", "jesus is king", 
                "donda", "donda 2"
            ];

            // ARRAY FILTER with EXPLICIT TYPE ANNOTATION
            // We tell TS that each item in the filter is a Song
            songsData = rawSongs.filter((song: Song) => {
                // .filter() = array method that creates new array with items that pass test
                // (song: Song) => { } = callback function with typed parameter
                
                // OPTIONAL CHAINING (?.) - if trackName is undefined, track becomes ""
                // || "" provides a fallback if the result is null/undefined
                const track = song.trackName?.toLowerCase() || "";
                // ?. = optional chaining, stops if trackName is null/undefined
                // || = OR operator, provides fallback value
                // "" = empty string literal
                
                const album = song.collectionName?.toLowerCase() || "";
                
                // !! converts to boolean (truthy/falsy)
                const hasPreview = !!song.previewUrl;
                // !! = double NOT operator, converts to boolean (true/false)
                // !true = false
                // !!true = true (converts truthy values to actual true)
                
                // ARRAY METHOD with TYPE-SAFE CALLBACK
                // .some() returns boolean, takes a predicate function
                const isKanyeAlbum = kanyeAlbums.some((albumName: string) => 
                    album.includes(albumName)
                );
                // .some() = array method, returns true if ANY item passes test
                // .includes() = string method, checks if string contains substring
                
                const isNotBanned = !bannedWords.some((word: string) => 
                    track.includes(word) || album.includes(word)
                );
                
                // String methods are type-safe
                const isKanyeSolo = !track.includes("feat") && 
                                   !track.includes("featuring") && 
                                   !track.includes("ft.");
                // && = AND operator, all must be true
                
                const hasValidLength = track.length > 3;
                const isValidKanyeTrack = isKanyeAlbum && isNotBanned && 
                                         isKanyeSolo && hasValidLength;
                
                // Debugging logs
                if (!hasPreview) console.log("No preview:", song.trackName);
                if (!isKanyeAlbum) console.log("Not from official album:", song.trackName, "- Album:", song.collectionName);
                if (!isNotBanned) console.log("Contains banned word (cover/rendition):", song.trackName, "- Album:", song.collectionName);
                if (!isKanyeSolo) console.log("Has features:", song.trackName);
                if (!hasValidLength) console.log("Too short (likely skit):", song.trackName);
                
                // Filter returns boolean - only items that return true are kept
                return hasPreview && isValidKanyeTrack;
            });

            console.log("Filtered to", songsData.length, "valid Kanye West songs");
            
            if (songsData.length > 0) {
                console.log("First 5 songs found:");
                
                // ARRAY METHOD - .slice() returns new array
                // .forEach() iterates with typed callback parameters
                songsData.slice(0, 5).forEach((song, index) => {
                    // .slice(0, 5) = array method that copies first 5 items
                    // 0 = start index
                    // 5 = end index (exclusive)
                    // .forEach() = array method that runs function for each item
                    // (song, index) = two parameters: the item and its position
                    
                    console.log(`${index + 1}. ${song.trackName} - ${song.collectionName}`);
                    // index + 1 = adds 1 to index (starts counting from 1 instead of 0)
                    // . = period (punctuation in the string)
                    // - = dash (punctuation in the string)
                });
                
                // ARRAY FIND METHOD - returns Song | undefined
                // We use .findIndex() which returns number (or -1 if not found)
                const mbdtfIndex = songsData.findIndex((song: Song) => 
                    song.collectionName?.toLowerCase().includes('my beautiful dark twisted fantasy')
                );
                // .findIndex() = array method that returns index of first matching item
                // Returns number (index) or -1 if not found
                
                const tlopIndex = songsData.findIndex((song: Song) => 
                    song.collectionName?.toLowerCase().includes('the life of pablo')
                );
                
                let startIndex = 0;
                // let = can be reassigned later
                // = 0 = default starting value
                
                if (mbdtfIndex !== -1) {
                    // !== = not strictly equal operator
                    // -1 = negative one (findIndex returns -1 when nothing found)
                    
                    startIndex = mbdtfIndex;
                    console.log("Starting with MBDTF song:", songsData[startIndex].trackName);
                    
                } else if (tlopIndex !== -1) {
                    // else if = another condition to check if first fails
                    
                    startIndex = tlopIndex;
                    console.log("Starting with TLOP song:", songsData[startIndex].trackName);
                    
                } else {
                    console.log("Starting with first song:", songsData[startIndex].trackName);
                }
                
                loadSong(startIndex);
                // Function call with one argument
                
                bgVideo.muted = true;
                // .muted = boolean property (true/false)
                // true = boolean literal meaning yes/on
                
                bgVideo.play().catch(() => {
                    // .catch() = handles Promise rejection (errors)
                    // () => { } = arrow function callback
                    
                    bgVideo.style.display = 'none';
                });
                
            } else {
                console.log("No valid songs found after filtering");
                console.log("Sample of rejected songs:");
                
                rawSongs.slice(0, 10).forEach((song, index) => {
                    console.log(`${index + 1}. ${song.trackName} - ${song.collectionName}`);
                });
                
                TitleElement.textContent = "No valid Kanye West songs found";
            }
            
        } catch (err) {
            console.error("Failed to load:", err);
            TitleElement.textContent = "Error loading songs";
        }
    }

    // ============================================
    // FUNCTION CALLS
    // ============================================

    initPlayer();
    // Function call with no arguments
    // () = empty parentheses call the function

    // ============================================
    // EVENT LISTENERS - Button clicks
    // ============================================

    PlayButton.addEventListener('click', () => {
        // .addEventListener() = method to listen for events
        // 'click' = string naming the event type
        // () => { } = arrow function callback
        
        console.log("Play button clicked");
        
        audio.play().then(() => {
            // .then() = Promise method, runs when play() succeeds
            
            PlayButton.style.display = 'none';
            // 'none' = CSS value hiding the element
            
            PauseButton.style.display = 'inline-block';
            // 'inline-block' = CSS value showing the element
            
        }).catch(err => {
            // .catch() = Promise method, runs if play() fails
            // err => = arrow function with single parameter (parentheses optional)
            
            console.error("Play error:", err);
        });
    });

    PauseButton.addEventListener('click', () => {
        console.log("Pause button clicked");
        audio.pause();
        // .pause() = method call with no arguments
        
        PlayButton.style.display = 'inline-block';
        PauseButton.style.display = 'none';
    });

    ForwardButton.addEventListener('click', () => {
        if(songsData.length){
            // if = conditional check
            // songsData.length = truthy if > 0, falsy if 0
            
            let nextIndex: number;
            // Declare variable without assigning value yet
            
            if (isShuffle) {
                // Check if shuffle mode is on
                
                do {
                    // do...while = loop that runs at least once
                    
                    nextIndex = Math.floor(Math.random() * songsData.length);
                    // Math.floor() = rounds down to whole number
                    // Math.random() = generates random number between 0 and 1
                    // * = multiplication operator
                    // Math.random() * length gives random number from 0 to length
                    
                } while (nextIndex === currentIndex && songsData.length > 1);
                // while = loop continues while condition is true
                // === = strict equality check
                // && = AND operator (both conditions must be true)
                // > 1 = greater than 1
                
                console.log("Forward (shuffle) to random index:", nextIndex);
                
            } else {
                nextIndex = (currentIndex + 1) % songsData.length;
                // () = parentheses group operations
                // + 1 = adds one to current index
                // % = modulo (remainder after division)
                // Wraps back to 0 when reaching end
                
                console.log("Forward (normal) to index:", nextIndex);
            }
            
            loadSong(nextIndex);
            nextRetroImage();
        }
    });

    BackwardButton.addEventListener('click', () => {
        if(songsData.length){
            let prevIndex: number;
            
            if (isShuffle) {
                do {
                    prevIndex = Math.floor(Math.random() * songsData.length);
                } while (prevIndex === currentIndex && songsData.length > 1);
                
                console.log("Backward (shuffle) to random index:", prevIndex);
                
            } else {
                prevIndex = (currentIndex - 1 + songsData.length) % songsData.length;
                // - 1 = subtracts one
                // + songsData.length = adds length to handle negative numbers
                // % length = wraps around to end when at beginning
                
                console.log("Backward (normal) to index:", prevIndex);
            }
            
            loadSong(prevIndex);
            nextRetroImage();
        }
    });

    RepeatButton.addEventListener('click', () => {
        audio.loop = !audio.loop;
        // ! = NOT operator, flips true to false or false to true
        // audio.loop = !audio.loop toggles the value
        
        RepeatButton.classList.toggle('active', audio.loop);
        // .classList = DOM property for CSS classes
        // .toggle() = adds class if missing, removes if present
        // 'active' = class name to toggle
        // audio.loop = second parameter forces state (adds if true, removes if false)
        
        console.log("Repeat", audio.loop ? "ON" : "OFF");
        // ? : = ternary operator (shorthand if/else)
        // condition ? ifTrue : ifFalse
    });

    VolumeUpButton.addEventListener('click', () => {
        audio.volume = Math.min(audio.volume + 0.1, 1);
        // Math.min() = returns smallest of two numbers
        // audio.volume + 0.1 = increases volume by 10%
        // 1 = maximum volume (prevents going above 100%)
        
        console.log("Volume:", Math.round(audio.volume * 100) + "%");
        // Math.round() = rounds to nearest whole number
        // * 100 = converts 0.7 to 70
        // + "%" = string concatenation, adds percent sign
    });

    VolumeDownButton.addEventListener('click', () => {
        audio.volume = Math.max(audio.volume - 0.1, 0);
        // Math.max() = returns largest of two numbers
        // audio.volume - 0.1 = decreases volume by 10%
        // 0 = minimum volume (prevents going below 0%)
        
        console.log("Volume:", Math.round(audio.volume * 100) + "%");
    });

        ShuffleButton.addEventListener('click', () => {
            isShuffle = !isShuffle;
            // Toggle shuffle on/off
            
            ShuffleButton.classList.toggle('active', isShuffle);
            console.log("Shuffle", isShuffle ? "ON" : "OFF");
            
            if (isShuffle && songsData.length > 0) {
                // && = AND operator, both must be true
                // > 0 = greater than zero
                
                const randomIndex = Math.floor(Math.random() * songsData.length);
                console.log("Playing random song at index:", randomIndex);
                loadSong(randomIndex);
            }
        });
    
        // ============================================
        // PROGRESS BAR - Seeking through song
        // ============================================
    
        ProgressBarElement.addEventListener('input', (e: Event) => {
            // 'input' = event type that fires when range slider moves
            // (e: Event) = parameter e, typed as Event
            
            const target = e.target as HTMLInputElement;
            // e.target = the element that triggered the event
            // as HTMLInputElement = type assertion
            
            const time = Number(target.value);
            // Number() = converts string to number
            // target.value = string from input element
            
            if (!isNaN(time)) {
                // isNaN() = "is Not a Number" function
                // ! = NOT operator
                // !isNaN(time) = "if time IS a number"
                
                audio.currentTime = time;
                // .currentTime = property that sets playback position in seconds
                
                CurrentTimeElement.textContent = audioPlayer.formatTime(time);
            }
        });
    
        // ============================================
        // TIME UPDATE - Updates as song plays
        // ============================================
    
        audio.addEventListener('timeupdate', () => {
            // 'timeupdate' = event that fires repeatedly as audio plays
            
            const time = Math.floor(audio.currentTime);
            // Math.floor() = rounds down to whole number (removes decimals)
            // audio.currentTime = current playback position in seconds
            
            ProgressBarElement.value = time.toString();
            // .toString() = converts number to string
            // .value = sets the range slider position
            
            CurrentTimeElement.textContent = audioPlayer.formatTime(time);
        });
    
        // ============================================
        // SONG ENDED - Auto-advance
        // ============================================
    
        audio.addEventListener('ended', () => {
            // 'ended' = event when audio finishes playing
            
            if (!audio.loop) {
                // if NOT looping
                
                ForwardButton.click();
                // .click() = programmatically clicks the button
                // Triggers the forward button's click event
            }
        });
    
        // ============================================
        // AUDIO CONTEXT - Browser requirement
        // ============================================
    
        document.addEventListener('click', () => {
            if (audioPlayer.context.state === 'suspended') {
                // .state = property of AudioContext
                // === 'suspended' = checks if audio is paused by browser
                
                audioPlayer.context.resume();
                // .resume() = un-suspends audio context
            }
        }, { once: true });
        // { once: true } = options object
        // { } = curly braces create an object
        // once: true = property that makes listener remove itself after running once
        // once = property name
        // : = separates property name from value
        // true = boolean value
    
    }); // Closing brace for DOMContentLoaded
    // } = closing curly brace ends the DOMContentLoaded callback function
    // ) = closing parenthesis ends addEventListener parameters
    // ; = semicolon ends the statement