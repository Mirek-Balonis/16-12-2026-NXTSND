// NXTSND Website · LERN – die alten Lerneinheiten aus der alten Seite (für lern.html)
// Übernommen aus dem Original (archiv/src.zip → src/components/GenLessons.tsx: UNITS, UNIT_STORY; Kurznamen aus LearnHome.tsx), Stand 19.12.2026.
// Alle Texte unverändert (Englisch). Nicht übernommen: die Prüf-Funktionen (done, arrow, setup), weil sie das alte React-Studio steuern.
// Aufbau: Einheit → Lektionen → Schritte. "ear" = Hör-Übung, "quiz" = Hör-Frage mit Antworten.
window.NXT_LERN = [
  {
    "id": "basics",
    "short": "Studio basics",
    "label": "Studio basics",
    "story": null,
    "lessons": [
      {
        "id": "b-play",
        "title": "Play & Style",
        "goal": "Start the music. Stop it. Try another style.",
        "hint": "The big square button on the left is Play / Stop. The style names are next to it.",
        "steps": [
          {
            "text": "Pick a style. Press play.",
            "more": "Click a style. Then press ▶ Play."
          },
          {
            "text": "Press stop.",
            "more": "Press ■ Stop. The music stops."
          },
          {
            "text": "Pick another style.",
            "more": "Click another style."
          },
          {
            "text": "Press play. New music!",
            "more": "Press ▶ Play again. New style, new music!"
          }
        ]
      },
      {
        "id": "b-tracks",
        "title": "Tracks on & off",
        "goal": "Turn a track on. Play one track alone (Solo).",
        "hint": "4 tracks: Drums · Synth (bass and melody) · Sampler (your samples: chops or pads) · Plugin (real synths). Each track has 3 buttons: 🔊/🔇 = on/off · name = show it in the grid · S = Solo (only this track plays).",
        "steps": [
          {
            "text": "Turn on the Sampler.",
            "more": "Turn on the Sampler: click the red 🔇 at Sampler."
          },
          {
            "text": "Tap S at Drums.",
            "more": "Click S at Drums. Now you hear only the Drums."
          },
          {
            "text": "Tap S again.",
            "more": "Click S at Drums again. Now everything plays again."
          },
          {
            "text": "Turn off the Synth.",
            "more": "Turn off the Synth: click the green 🔊 at Synth."
          }
        ]
      },
      {
        "id": "b-grid",
        "title": "The grid",
        "goal": "Add a note. Delete a note. Lock a note.",
        "hint": "Click an empty cell = new note. Click a note = delete. Double-click a note = lock (GEN does not change it).",
        "steps": [
          {
            "text": "Tap an empty square.",
            "more": "Click an empty cell in the Snare row (second row). A new note!"
          },
          {
            "text": "Tap a note. Gone!",
            "more": "Click a note once. It is gone."
          },
          {
            "text": "Double-tap a note.",
            "more": "Double-click a note. A lock 🔒 appears."
          }
        ]
      },
      {
        "id": "b-gen",
        "title": "GEN: let it change",
        "goal": "GEN changes the music by itself. Make it faster. Pause it. Go back.",
        "hint": "Evolve = how often GEN changes something. ❄ = pause GEN. ↺ Original = back to the start pattern.",
        "steps": [
          {
            "text": "Tap Fast.",
            "more": "Click Fast (at Evolve). Now GEN changes every bar."
          },
          {
            "text": "Listen. Then tap pause.",
            "more": "Listen a little. Then click ❄. GEN stops changing."
          },
          {
            "text": "Tap Original.",
            "more": "Click ↺ Original. You hear the start pattern again."
          },
          {
            "text": "Tap play next to Keep.",
            "more": "Click ▶ (next to Keep). GEN starts changing again."
          }
        ]
      },
      {
        "id": "b-macros",
        "title": "Density & Weirdness",
        "goal": "Two sliders change what GEN plays.",
        "hint": "Density: few notes ↔ many notes. Weirdness: calm ↔ wild. GEN uses them at the next change.",
        "steps": [
          {
            "text": "Slide Density right.",
            "more": "Move Density to the right (busy): more notes."
          },
          {
            "text": "Slide Density left.",
            "more": "Move Density to the left (sparse): fewer notes."
          },
          {
            "text": "Slide Weirdness right.",
            "more": "Move Weirdness to the right (wild)."
          },
          {
            "text": "Both sliders to the middle.",
            "more": "Put both sliders back to the middle."
          }
        ]
      },
      {
        "id": "b-sounds",
        "title": "Sounds",
        "goal": "Give the Synth a new sound. Give the Sampler a new sample.",
        "hint": "Open \"Sounds\" under the grid. It shows the sound of the track you clicked (the orange name). The Sampler plays what the NXT-8 sampler shows.",
        "steps": [
          {
            "text": "Tap Sounds.",
            "more": "Click \"Sounds\" (under the grid)."
          },
          {
            "text": "Tap Synth.",
            "more": "Click the name \"Synth\" in the track line."
          },
          {
            "text": "Pick a new sound.",
            "more": "Pick a new Synth sound in the list."
          },
          {
            "text": "Tap Sampler.",
            "more": "Click the name \"Sampler\" in the track line."
          },
          {
            "text": "Pick another sound.",
            "more": "Click \"Sampler\" (under the grid). Pick another sample in the list. The Sampler track plays it at once."
          }
        ]
      },
      {
        "id": "b-mixer",
        "title": "Mixer & FX",
        "goal": "Make the Drums quieter. Give the Sampler more echo/space (FX).",
        "hint": "Volume = how loud. FX send = how much of the track goes into the effects (echo, space).",
        "steps": [
          {
            "text": "Tap FX & Master.",
            "more": "Click \"FX & Master\" (under the grid)."
          },
          {
            "text": "Make the Drums quieter.",
            "more": "Drums: move Volume to the left. The Drums get quieter."
          },
          {
            "text": "Give the Sampler more echo.",
            "more": "Sampler: move FX send to the right. More space!"
          },
          {
            "text": "Tap Turn FX on.",
            "more": "Is FX off? Then click \"Turn FX on\". (Already on? Then all is done.)"
          }
        ]
      },
      {
        "id": "first-song",
        "title": "Build your first song",
        "goal": "Save 3 moments with ● Keep. Make a small song from them.",
        "hint": "Keep saves what you hear now as a part (P1, P2 …). Change something before each Keep. Then every part sounds different.",
        "steps": [
          {
            "text": "Pick a style. Press play.",
            "more": "Pick a style. Press ▶ Play. Drums and Synth start."
          },
          {
            "text": "Tap Keep.",
            "more": "Press ● Keep. Now you have P1."
          },
          {
            "text": "Sampler on. Tap Keep.",
            "more": "Turn on the Sampler: click the red 🔇 at Sampler (it blinks green). Then press ● Keep. Now you have P2."
          },
          {
            "text": "Synth off. Tap Keep.",
            "more": "Turn off the Synth (green 🔊) or turn on the Plugin (red 🔇). Then press ● Keep. Now you have P3."
          },
          {
            "text": "Make two parts longer.",
            "more": "Make some parts longer: click ×1 on a part (or drag its right edge). Make one ×2 and one ×4."
          },
          {
            "text": "Tap Loop song.",
            "more": "Press ⟳ Loop song. Listen to the whole song once."
          }
        ]
      }
    ]
  },
  {
    "id": "drums",
    "short": "Drums",
    "label": "Drums",
    "story": "808",
    "lessons": [
      {
        "id": "four",
        "title": "Four on the floor",
        "goal": "Put the Kick on 1, 5, 9 and 13. This is the heartbeat of dance music.",
        "hint": "Kick is the top row. Click on 1, 5, 9 and 13. Wrong note? Click it again. Then it is gone.",
        "steps": [
          {
            "text": "Tap the first square.",
            "more": "The top row is the kick drum: the deep \"boom\". Tap a square again to take it away."
          },
          {
            "text": "Now tap square 5.",
            "more": "Count the squares from the left: 1, 2, 3, 4, 5."
          },
          {
            "text": "Now square 9."
          },
          {
            "text": "And square 13."
          },
          {
            "text": "Press play.",
            "more": "Four kicks in a row: \"four on the floor\". It is the heartbeat of dance music."
          }
        ]
      },
      {
        "id": "backbeat",
        "title": "Backbeat",
        "goal": "Snare on squares 5 and 13.",
        "hint": "Snare is the second row. Click on 5 and 13."
      },
      {
        "id": "hats",
        "title": "Hi-hats in between",
        "goal": "Hi-hat on 3, 7, 11, 15.",
        "hint": "Hi-Hat is the third row. It plays between two kicks: boom - tss - boom - tss."
      },
      {
        "id": "lock",
        "title": "Lock & let it grow",
        "goal": "Lock 3 notes. Then let it grow.",
        "hint": "Double-click a note = lock. GEN does not change locked notes. One click = delete. Then press \"Let GEN evolve\"."
      },
      {
        "id": "swing-ear",
        "title": "Ear game: swing",
        "goal": "Which one bounces more?",
        "hint": "Swing = every second hi-hat comes a little late. It bounces.",
        "ear": true
      },
      {
        "id": "song",
        "title": "Your first song",
        "goal": "Tap Keep twice. Then Loop song.",
        "hint": "Keep saves what you hear now: P1, P2 … You find them under the grid."
      }
    ]
  },
  {
    "id": "house",
    "short": "First house track",
    "label": "Your first House track",
    "story": "808",
    "lessons": [
      {
        "id": "h-drums",
        "title": "House drums",
        "goal": "Build a house beat: Kick, Clap and Hi-Hat at 124 BPM.",
        "hint": "House = a kick on every beat. The clap comes on beat 2 and 4. The hi-hat sits between the kicks.",
        "steps": [
          {
            "text": "Set the speed to 124.",
            "more": "Click ⋯ and set the tempo to 124 BPM. (House is about 120–128 BPM: good for dancing.)"
          },
          {
            "text": "Kick on squares 1, 5, 9, 13.",
            "more": "Kick on 1, 5, 9, 13 (top row). Every beat a kick: your feet move."
          },
          {
            "text": "Clap on squares 5 and 13.",
            "more": "Clap on 5 and 13 (bottom row). Beat 2 and 4: people clap here."
          },
          {
            "text": "Hi-hat on 3, 7, 11, 15.",
            "more": "Hi-Hat on 3, 7, 11, 15. Between the kicks: \"boom – tss – boom – tss\"."
          }
        ]
      },
      {
        "id": "h-bass",
        "title": "House bass",
        "goal": "The bass jumps between the kicks.",
        "hint": "The bass plays where the kick does NOT play: on 3, 7, 11 and 15. So kick and bass never fight. The grid shows only notes of the key (minor), so every note fits.",
        "steps": [
          {
            "text": "Synth note on square 3.",
            "more": "Now the Synth (your bass) is in the grid. Click a note on step 3. Any row is OK."
          },
          {
            "text": "Now squares 7, 11, 15.",
            "more": "Now on 7, 11 and 15 too. Try different rows: a little melody!"
          },
          {
            "text": "Turn on the Drums.",
            "more": "Drums off? Turn them on (red 🔇 at Drums). Hear kick and bass take turns."
          }
        ]
      },
      {
        "id": "h-space",
        "title": "Pad, swing & space",
        "goal": "Add a soft pad with the Sampler, a little swing and some echo.",
        "hint": "A pad = a long soft sound: it fills the room. The Sampler plays pads too: pick a Pads sample, LOOP on, CHOP off. Swing = the hi-hat comes a bit late: it feels human. FX send = how much echo and space a track gets.",
        "steps": [
          {
            "text": "Pick the sound Warm pad.",
            "more": "Click \"Sampler\" (under the grid). Pick \"Warm pad\" (group Pads). LOOP is on: the Sampler holds each note long, like a pad."
          },
          {
            "text": "Turn on the Sampler.",
            "more": "Turn on the Sampler (red 🔇 at Sampler). The long pad makes it warm."
          },
          {
            "text": "Tap Edit.",
            "more": "Click \"Edit\" (under the grid)."
          },
          {
            "text": "Swing a little to the right.",
            "more": "Drums selected? Set Swing to 10% or 20%. The groove gets a little bounce."
          },
          {
            "text": "Give the Sampler more echo.",
            "more": "Click \"FX & Master\". Move the FX send of the Sampler to the right: more space."
          }
        ]
      },
      {
        "id": "h-song",
        "title": "Your house song",
        "goal": "Intro → Main → Break. Then loop your song! 🎉",
        "hint": "Songs need change. Intro = only drums. Main = everything. Break = no kick: the room breathes. Then the kick comes back and everybody dances.",
        "steps": [
          {
            "text": "Only Drums on. Tap Keep.",
            "more": "INTRO: only Drums. Turn off Synth and Sampler (green 🔊). Then ● Keep → P1."
          },
          {
            "text": "All on. Tap Keep.",
            "more": "MAIN: everything on. Turn on Synth and Sampler. Then ● Keep → P2."
          },
          {
            "text": "Drums off. Tap Keep.",
            "more": "BREAK: turn off the Drums. Only Sampler and Synth play. Then ● Keep → P3."
          },
          {
            "text": "Make two parts longer.",
            "more": "Give the parts lengths: one ×2 and one ×4 (click ×1 or drag the right edge). Or press ✨ Make it classic."
          },
          {
            "text": "Tap Loop song.",
            "more": "Press ⟳ Loop song. Listen to your house track from start to end. 🎉"
          }
        ]
      }
    ]
  },
  {
    "id": "plugins",
    "short": "Plugins",
    "label": "Real plugins (open source)",
    "story": "moog",
    "lessons": [
      {
        "id": "pl-meet",
        "title": "Meet the synth plugin",
        "goal": "A synth makes sound in 3 parts: OSCILLATOR (the raw tone) → FILTER (dark or bright) → ENVELOPE (how a note starts and ends). Try them on TAL-NoiseMaker, a real open-source synth.",
        "hint": "CUTOFF is in the FILTER part. A (Attack) is in the AMP part: the last A. Drag a knob up or down, or use the mouse wheel. Double-click = back to the start value.",
        "steps": [
          {
            "text": "Turn on the Plugin.",
            "more": "Turn on the Plugin track: click the red 🔇 at Plugin."
          },
          {
            "text": "Tap Plugin, then Instrument.",
            "more": "Click the name \"Plugin\" in the track line. Then open \"Instrument\" (under the grid)."
          },
          {
            "text": "Turn CUTOFF down. Dark!",
            "more": "FILTER: drag CUTOFF down to 20% or less. The sound gets dark and soft: the filter is closed."
          },
          {
            "text": "Turn CUTOFF up. Bright!",
            "more": "Now drag CUTOFF up to 80% or more. Bright! The filter is open."
          },
          {
            "text": "Dark or bright?",
            "more": "Ear test 👂 I changed the filter. Listen. Is it open or closed?",
            "quiz": {
              "choices": [
                "🌑 Closed (dark)",
                "☀️ Open (bright)"
              ],
              "wrong": "Listen again. Dark and soft = closed. Bright and sharp = open."
            }
          },
          {
            "text": "Slide A up.",
            "more": "ENVELOPE: drag A (Attack, in the AMP part) up to 50% or more. Now every note fades in slowly."
          },
          {
            "text": "Slide A down.",
            "more": "Drag A down again (10% or less). The notes start hard again. You know filter and envelope now! 🎉"
          }
        ]
      },
      {
        "id": "pl-bass",
        "title": "Fat bass with OB-Xd",
        "goal": "OB-Xd is a free synth like the old Oberheim OB-X. Make it your bass.",
        "hint": "OB-Xd has no knobs here: you pick a sound (a \"patch\"). ◀ ▶ = next sound. The bank list = sound packs. Low notes + a full sound = a fat bass.",
        "steps": [
          {
            "text": "Tap Plugin, then Instrument.",
            "more": "Click the name \"Plugin\" in the track line. Then open \"Instrument\" (under the grid)."
          },
          {
            "text": "Tap OB-Xd.",
            "more": "At \"Synth\", click \"OB-Xd\". Now the real OB-Xd plays the Plugin track."
          },
          {
            "text": "Plugin on. Synth off.",
            "more": "Turn on the Plugin (red 🔇). Turn off the Synth (green 🔊). Now OB-Xd is your bass."
          },
          {
            "text": "Try sounds. Pick a fat one.",
            "more": "Pick another sound in the patch list. Try a few. Keep one that sounds fat and deep."
          },
          {
            "text": "Short or long?",
            "more": "Ear test 👂 I changed the bass line. Listen to the Plugin. Are the notes short or long?",
            "quiz": {
              "choices": [
                "Short notes",
                "Long notes"
              ],
              "wrong": "Listen to the Plugin again. Does the note stop fast, or does it ring long?"
            }
          }
        ]
      },
      {
        "id": "pl-pad",
        "title": "Soft pad with TAL-NoiseMaker",
        "goal": "TAL-NoiseMaker is a classic free synth. Make a soft, slow pad.",
        "hint": "A pad = long, soft chords. A (Attack) up = slow start. R (Release) up = slow end. Both are in the AMP part (the last A and R).",
        "steps": [
          {
            "text": "Tap Plugin, then Instrument.",
            "more": "Click the name \"Plugin\" in the track line. Then open \"Instrument\" (under the grid)."
          },
          {
            "text": "Tap TAL-NoiseMaker.",
            "more": "At \"Synth\", click \"TAL-NoiseMaker\"."
          },
          {
            "text": "Turn on the Plugin.",
            "more": "Turn on the Plugin track: click the red 🔇 at Plugin."
          },
          {
            "text": "Pick a Pad sound.",
            "more": "Pick a sound in the preset list. Tip: names with \"Pad\" are soft."
          },
          {
            "text": "Slide A up.",
            "more": "AMP: drag A (Attack) up to 60% or more. A slow, soft start."
          },
          {
            "text": "Slide R up.",
            "more": "AMP: drag R (Release) up to 60% or more. The sound fades out slowly."
          },
          {
            "text": "Soft start or hard?",
            "more": "Ear test 👂 I changed the Attack. Does the pad start soft or hard?",
            "quiz": {
              "choices": [
                "🌊 Soft (slow)",
                "⚡ Hard (fast)"
              ],
              "wrong": "Listen to the start of each chord. Does it fade in, or does it start at once?"
            }
          }
        ]
      },
      {
        "id": "pl-save",
        "title": "Save your sound, use it in your song",
        "goal": "Keep your new sound. Put the Plugin in your song.",
        "hint": "★ = favorite: you find it again in the TAL library (Favorites). ● Keep saves what plays now, also the Plugin, as a song part.",
        "steps": [
          {
            "text": "Tap the star.",
            "more": "TAL-NoiseMaker open? Click ★ next to the preset name. Your sound is now a favorite."
          },
          {
            "text": "Plugin on. Tap Keep.",
            "more": "Plugin on? Then press ● Keep. P1 has your plugin sound."
          },
          {
            "text": "Plugin off. Tap Keep.",
            "more": "Turn the Plugin off. Press ● Keep again. P2 is without it."
          },
          {
            "text": "Tap Loop song.",
            "more": "Press ⟳ Loop song. Hear your sound come and go. 🎉"
          }
        ]
      }
    ]
  },
  {
    "id": "workflow",
    "short": "Workflow",
    "label": "nxtsnd studio workflow (all stages)",
    "story": null,
    "lessons": [
      {
        "id": "b-play",
        "title": "Play & Style",
        "goal": "Start the music. Stop it. Try another style.",
        "hint": "The big square button on the left is Play / Stop. The style names are next to it.",
        "steps": [
          {
            "text": "Pick a style. Press play.",
            "more": "Click a style. Then press ▶ Play."
          },
          {
            "text": "Press stop.",
            "more": "Press ■ Stop. The music stops."
          },
          {
            "text": "Pick another style.",
            "more": "Click another style."
          },
          {
            "text": "Press play. New music!",
            "more": "Press ▶ Play again. New style, new music!"
          }
        ]
      },
      {
        "id": "b-grid",
        "title": "The grid",
        "goal": "Add a note. Delete a note. Lock a note.",
        "hint": "Click an empty cell = new note. Click a note = delete. Double-click a note = lock (GEN does not change it).",
        "steps": [
          {
            "text": "Tap an empty square.",
            "more": "Click an empty cell in the Snare row (second row). A new note!"
          },
          {
            "text": "Tap a note. Gone!",
            "more": "Click a note once. It is gone."
          },
          {
            "text": "Double-tap a note.",
            "more": "Double-click a note. A lock 🔒 appears."
          }
        ]
      },
      {
        "id": "w-select",
        "title": "Select many notes & length",
        "goal": "Select many notes at once with a box (lasso). Make the pattern shorter or longer.",
        "hint": "Edit → Select: drag on an empty place = a box. All notes in the box get selected. Delete key = delete them. Ctrl+Z = undo. \"Key & Steps\" → Steps = how long the pattern is.",
        "steps": [
          {
            "text": "Tap Edit.",
            "more": "Click \"Edit\" (under the grid)."
          },
          {
            "text": "Tap the arrow.",
            "more": "Click \"Select\" (the arrow tool)."
          },
          {
            "text": "Drag a box over notes.",
            "more": "Drag a box over some notes. Start on an empty cell. The notes light up: they are selected."
          },
          {
            "text": "Press Delete.",
            "more": "Press the Delete key. The selected notes are gone. (Ctrl+Z brings them back.)"
          },
          {
            "text": "Set Steps to 8.",
            "more": "Click \"Key & Steps\". Set Steps to 8. The pattern is now half as long."
          },
          {
            "text": "Set Steps back to 16.",
            "more": "Set Steps back to 16."
          }
        ]
      },
      {
        "id": "b-gen",
        "title": "GEN: let it change",
        "goal": "GEN changes the music by itself. Make it faster. Pause it. Go back.",
        "hint": "Evolve = how often GEN changes something. ❄ = pause GEN. ↺ Original = back to the start pattern.",
        "steps": [
          {
            "text": "Tap Fast.",
            "more": "Click Fast (at Evolve). Now GEN changes every bar."
          },
          {
            "text": "Listen. Then tap pause.",
            "more": "Listen a little. Then click ❄. GEN stops changing."
          },
          {
            "text": "Tap Original.",
            "more": "Click ↺ Original. You hear the start pattern again."
          },
          {
            "text": "Tap play next to Keep.",
            "more": "Click ▶ (next to Keep). GEN starts changing again."
          }
        ]
      },
      {
        "id": "b-sounds",
        "title": "Sounds",
        "goal": "Give the Synth a new sound. Give the Sampler a new sample.",
        "hint": "Open \"Sounds\" under the grid. It shows the sound of the track you clicked (the orange name). The Sampler plays what the NXT-8 sampler shows.",
        "steps": [
          {
            "text": "Tap Sounds.",
            "more": "Click \"Sounds\" (under the grid)."
          },
          {
            "text": "Tap Synth.",
            "more": "Click the name \"Synth\" in the track line."
          },
          {
            "text": "Pick a new sound.",
            "more": "Pick a new Synth sound in the list."
          },
          {
            "text": "Tap Sampler.",
            "more": "Click the name \"Sampler\" in the track line."
          },
          {
            "text": "Pick another sound.",
            "more": "Click \"Sampler\" (under the grid). Pick another sample in the list. The Sampler track plays it at once."
          }
        ]
      },
      {
        "id": "b-mixer",
        "title": "Mixer & FX",
        "goal": "Make the Drums quieter. Give the Sampler more echo/space (FX).",
        "hint": "Volume = how loud. FX send = how much of the track goes into the effects (echo, space).",
        "steps": [
          {
            "text": "Tap FX & Master.",
            "more": "Click \"FX & Master\" (under the grid)."
          },
          {
            "text": "Make the Drums quieter.",
            "more": "Drums: move Volume to the left. The Drums get quieter."
          },
          {
            "text": "Give the Sampler more echo.",
            "more": "Sampler: move FX send to the right. More space!"
          },
          {
            "text": "Tap Turn FX on.",
            "more": "Is FX off? Then click \"Turn FX on\". (Already on? Then all is done.)"
          }
        ]
      },
      {
        "id": "w-keys",
        "title": "Play & record with keys",
        "goal": "Play notes with your PC keyboard. Record them into the grid.",
        "hint": "PC keys: A S D F G H J = white keys, W E T Y U = black keys, like a piano. A MIDI keyboard works too: ⋯ → MIDI In → On. Rec writes what you play into the grid while the music runs.",
        "steps": [
          {
            "text": "Press A, S, D, F.",
            "more": "The Synth is selected. Press A, S, D and F on your PC keyboard. You play the Synth!"
          },
          {
            "text": "Tap Edit, then Rec.",
            "more": "Click \"Edit\". Then click ● Rec. It turns red."
          },
          {
            "text": "Play A, S, D, F.",
            "more": "The music runs? Play some notes (A S D F …). They go into the grid!"
          },
          {
            "text": "Tap Rec again.",
            "more": "Click Rec again. Recording stops."
          }
        ]
      },
      {
        "id": "first-song",
        "title": "Build your first song",
        "goal": "Save 3 moments with ● Keep. Make a small song from them.",
        "hint": "Keep saves what you hear now as a part (P1, P2 …). Change something before each Keep. Then every part sounds different.",
        "steps": [
          {
            "text": "Pick a style. Press play.",
            "more": "Pick a style. Press ▶ Play. Drums and Synth start."
          },
          {
            "text": "Tap Keep.",
            "more": "Press ● Keep. Now you have P1."
          },
          {
            "text": "Sampler on. Tap Keep.",
            "more": "Turn on the Sampler: click the red 🔇 at Sampler (it blinks green). Then press ● Keep. Now you have P2."
          },
          {
            "text": "Synth off. Tap Keep.",
            "more": "Turn off the Synth (green 🔊) or turn on the Plugin (red 🔇). Then press ● Keep. Now you have P3."
          },
          {
            "text": "Make two parts longer.",
            "more": "Make some parts longer: click ×1 on a part (or drag its right edge). Make one ×2 and one ×4."
          },
          {
            "text": "Tap Loop song.",
            "more": "Press ⟳ Loop song. Listen to the whole song once."
          }
        ]
      },
      {
        "id": "w-parts",
        "title": "Song parts: move, copy, length",
        "goal": "Edit song parts like notes in the grid: move, copy, make longer, delete — like clips in a DAW.",
        "hint": "Click = select (Shift = more) · drag = move · Alt or Ctrl + drag = copy · drag the right edge = length (×1 = 4 bars) · double-click = on/off · Delete = remove · Ctrl+Z = undo. 🔊 = on/off, S = solo.",
        "steps": [
          {
            "text": "Tap Keep 3 times.",
            "more": "Press ● Keep 3 times. Wait a little between them. Now you have P1, P2, P3."
          },
          {
            "text": "Turn off P2.",
            "more": "Click 🔊 at P2. P2 is off: Loop song skips it."
          },
          {
            "text": "Tap S at P3.",
            "more": "Click S at P3. Now only P3 plays in the loop."
          },
          {
            "text": "S off. P2 on.",
            "more": "Click S at P3 again. Turn P2 on again (🔇 at P2)."
          },
          {
            "text": "Drag P1 behind P2.",
            "more": "Drag P1 to the right, behind P2. The others move over."
          },
          {
            "text": "Hold Alt and drag a part.",
            "more": "Copy a part: hold Alt (or Ctrl) and drag a part to a new place."
          },
          {
            "text": "Drag a part's right edge.",
            "more": "Make a part longer: drag its right edge to the right (×2 = 8 bars)."
          },
          {
            "text": "Delete a part. Then Ctrl+Z.",
            "more": "Click a part. Press Delete: it is gone. Press Ctrl+Z: it is back!"
          },
          {
            "text": "Tap Loop song.",
            "more": "Press ⟳ Loop song. Hear your new order."
          }
        ]
      },
      {
        "id": "w-save",
        "title": "Save & share your song",
        "goal": "Save your song in the browser. Download it as a file to share it.",
        "hint": "Click ⋯ (next to Learn). 💾 Save = it stays in this browser. ⬇ Share as file = a file you can send to a friend.",
        "steps": [
          {
            "text": "Tap the dots, then Save.",
            "more": "Click the dots. Then click Save. Your song is saved in this browser."
          },
          {
            "text": "Tap Share as file.",
            "more": "Click ⬇ Share as file. You get a file. Send it to a friend! 🎉"
          }
        ]
      },
      {
        "id": "w-export",
        "title": "Take your song to Ableton / Maschine",
        "goal": "Export your song as MIDI (notes) and as WAV (sound). Then go on in a big DAW.",
        "hint": "MIDI = the notes, not the sound: in Ableton drag the .mid into the Arrangement, in Maschine onto a Group. Every instrument is one track. Drums use the normal drum notes (C1 kick, D1 snare, F#1 hi-hat). WAV = the real sound, for sharing or for a sampler.",
        "steps": [
          {
            "text": "Tap the dots, then Export MIDI.",
            "more": "Click the dots. Click Export MIDI. You get a .mid file: one track per instrument, with tempo and your song order."
          },
          {
            "text": "Tap Record WAV.",
            "more": "Now the sound: click Record WAV. The music plays and records."
          },
          {
            "text": "Wait. Tap Stop & save.",
            "more": "Wait a few seconds. Click ⏹ Stop & save WAV. You get a .wav file. Open both in Ableton, Maschine or LMMS! 🎉"
          }
        ]
      }
    ]
  },
  {
    "id": "sampler",
    "short": "Sampling",
    "label": "Sampling (NXT-8 retro sampler)",
    "story": "mpc",
    "lessons": [
      {
        "id": "s-what",
        "title": "What is sampling?",
        "goal": "A sampler plays recorded sounds (\"samples\"). Meet the NXT-8 sampling computer.",
        "hint": "In the 1980s, sampling computers were big and expensive: a green screen, a disk, a few seconds of sound. Today every DAW has one. The NXT-8 has 44 sounds, all made by nxtsnd — and you can load your own.",
        "steps": [
          {
            "text": "Tap Sampler.",
            "more": "Click \"Sampler\" (under the grid). The NXT-8 opens: a green screen, like an old sampling computer."
          },
          {
            "text": "Press PLAY.",
            "more": "Press ▶ PLAY. You hear the sample. The green line is the sound wave."
          },
          {
            "text": "Pick another sound. Press PLAY.",
            "more": "Pick another sample in the list (or ◀ ▶). Press ▶ PLAY again."
          },
          {
            "text": "Find the voice \"ah\".",
            "more": "Find Voice \"ah\" (group Voices). Play it. A voice from a computer!"
          },
          {
            "text": "Drum or voice?",
            "more": "Ear test 👂 I play a mystery sample. Is it a drum or a voice?",
            "quiz": {
              "choices": [
                "🥁 Drum",
                "🗣️ Voice"
              ],
              "wrong": "Listen again. A drum is short, a hit. A voice sings a tone."
            }
          }
        ]
      },
      {
        "id": "s-keys",
        "title": "Play a sample on the keys",
        "goal": "One sample, many notes: the keys change the pitch.",
        "hint": "A sampler plays the sample faster for high notes and slower for low notes. So high = shorter, low = longer. This is the classic sampler sound.",
        "steps": [
          {
            "text": "Pick the voice \"ah\".",
            "more": "Open \"Sampler\". Pick Voice \"ah\"."
          },
          {
            "text": "Tap the middle key.",
            "more": "Click the light key C in the middle. This is the sample as it was recorded."
          },
          {
            "text": "Tap a key on the right.",
            "more": "Click a key on the right. Higher! And shorter: the sample plays faster."
          },
          {
            "text": "Tap a key on the left.",
            "more": "Click a key on the left. Lower and slower — like a giant."
          },
          {
            "text": "Play 6 keys.",
            "more": "Play 6 keys: a little melody with your voice."
          },
          {
            "text": "Higher or lower?",
            "more": "Ear test 👂 I play two notes. Is the second note higher or lower?",
            "quiz": {
              "choices": [
                "⬆ Higher",
                "⬇ Lower"
              ],
              "wrong": "Listen again. Higher = thinner and faster. Lower = deeper and slower."
            }
          }
        ]
      },
      {
        "id": "s-chop",
        "title": "Chop a loop",
        "goal": "Cut a drum loop into 8 pieces. Trim it, flip it, loop it.",
        "hint": "CHOP ×8 cuts the part between START and END into 8 equal pieces, one per pad. Producers in hip hop and jungle chopped drum loops like this. REVERSE plays the sound backwards.",
        "steps": [
          {
            "text": "Pick Beat loop. Press PLAY.",
            "more": "Open \"Sampler\". Pick \"Beat loop\" (group Loops). Press ▶ PLAY."
          },
          {
            "text": "Tap CHOP.",
            "more": "Click CHOP ×8. The loop is cut into 8 pieces: one per pad."
          },
          {
            "text": "Tap 4 pads.",
            "more": "Hit 4 different pads. Each pad plays one piece of the beat."
          },
          {
            "text": "Drag START a bit right.",
            "more": "Drag START to the right (25% or more). You cut away the beginning. The pieces get shorter."
          },
          {
            "text": "Tap REVERSE.",
            "more": "Click REVERSE. Hit some pads: the sound plays backwards!"
          },
          {
            "text": "Tap LOOP, then PLAY.",
            "more": "Click LOOP. Press ▶ PLAY: your cut repeats. Press ■ STOP when you like."
          },
          {
            "text": "Forward or backwards?",
            "more": "Ear test 👂 I play a bell. Forward or backwards?",
            "quiz": {
              "choices": [
                "▶ Forward",
                "◀ Backwards"
              ],
              "wrong": "Listen again. Forward: a hit, then it fades. Backwards: it grows, then stops hard."
            }
          }
        ]
      },
      {
        "id": "s-beat",
        "title": "Make a beat from your samples",
        "goal": "The Sampler track plays your sample. Play its 8 chops in the grid.",
        "hint": "The Sampler track always plays what the NXT-8 shows (START to END). CHOP ×8 on = every grid row is one chop: the bottom row = pad 1. Put notes in different rows = a new beat from your loop.",
        "steps": [
          {
            "text": "Keep Beat loop and CHOP.",
            "more": "Open \"Sampler\". Keep \"Beat loop\" (or pick your loop). CHOP ×8 is on: \"GRID: ✂ 8 CHOPS\"."
          },
          {
            "text": "Notes on 1, 5, 9, 13.",
            "more": "Click \"Sampler\" in the track line. Put notes on 1, 5, 9 and 13. Each row = one chop of your sample."
          },
          {
            "text": "Now 3, 7, 11, 15.",
            "more": "Add notes on 3, 7, 11 and 15. Use other rows: other chops!"
          },
          {
            "text": "Turn on the Drums.",
            "more": "Turn on the Drums (red 🔇). Your sample + drums = a beat!"
          },
          {
            "text": "Tap Keep.",
            "more": "Press ● Keep. Your sample beat is now a song part. 🎉"
          }
        ]
      },
      {
        "id": "s-own",
        "title": "Bring your own sounds",
        "goal": "Load samples from your computer into the NXT-8. Chop them and play them in your beat.",
        "hint": "Free sample packs (for example MusicRadar SampleRadar) are royalty-free: you may use them in YOUR music. But do not share the sample files themselves. That is why nxtsnd keeps your samples only in your browser: nothing is uploaded.",
        "steps": [
          {
            "text": "Get a free sample pack.",
            "more": "Get free samples: open a pack page (links below), download a pack, unzip it on your PC. Rule: use them in your music, but do not share the files.",
            "quiz": {
              "choices": [
                "✅ I have samples on my PC"
              ],
              "wrong": ""
            },
            "links": [
              {
                "label": "SampleRadar: Time Machine (synths)",
                "url": "https://www.musicradar.com/news/sampleradar-time-machine"
              },
              {
                "label": "SampleRadar: breakbeats",
                "url": "https://www.musicradar.com/news/sampleradar-free-breakbeat-samples-1"
              },
              {
                "label": "SampleRadar: old-school house & techno",
                "url": "https://www.musicradar.com/music-tech/samples/revisit-dance-musics-golden-era-with-this-free-pack-of-371-old-school-house-and-techno-samples"
              }
            ]
          },
          {
            "text": "Tap LOAD YOUR SAMPLE.",
            "more": "Open \"Sampler\". Click 📂 LOAD YOUR SAMPLE (or drop files or a whole folder on it). Take a loop or a drum sound."
          },
          {
            "text": "Press PLAY.",
            "more": "Press ▶ PLAY. This is YOUR sound in the NXT-8. (It stays in this browser, also after reload.)"
          },
          {
            "text": "Tap CHOP. Tap 3 pads.",
            "more": "Click CHOP ×8. Hit 3 different pads."
          },
          {
            "text": "Tap Sampler.",
            "more": "Click \"Sampler\" in the track line (top). Its 8 rows are now your 8 chops."
          },
          {
            "text": "Put 4 Sampler notes.",
            "more": "Put 4 notes in the Sampler grid (any rows). Your own sound in your beat! 🎉"
          }
        ]
      }
    ]
  },
  {
    "id": "genres",
    "short": "Four genres",
    "label": "Make a song: House, Techno, Breakbeat, DnB",
    "story": "808",
    "lessons": [
      {
        "id": "g-house",
        "title": "Make House",
        "goal": "Make a House track: tempo, drums, a bass line on the Synth, two parts.",
        "hint": "House started in Chicago in the 1980s: a kick on every beat, so everybody can dance. Tempo: about 124 BPM.",
        "steps": [
          {
            "text": "Straight or broken?",
            "more": "Ear test 👂 Listen to the drums. Is the kick straight (on every beat) or broken (it jumps)?",
            "quiz": {
              "choices": [
                "🟩 Straight",
                "🔀 Broken"
              ],
              "wrong": "Listen to the kick (the deep \"boom\"). Every beat the same = straight. Some beats missing or late = broken."
            }
          },
          {
            "text": "Set tempo to 124 BPM (⋯).",
            "more": "Click ⋯ and set the tempo to 124 BPM. House started in Chicago in the 1980s: a kick on every beat, so everybody can dance."
          },
          {
            "text": "Kick on 1, 5, 9, 13.",
            "more": "Kick on 1, 5, 9, 13: every beat. \"Four on the floor\"."
          },
          {
            "text": "Clap on 5 and 13.",
            "more": "Clap on 5 and 13 (bottom row): beat 2 and 4."
          },
          {
            "text": "Hi-hat on 3, 7, 11, 15.",
            "more": "Hi-Hat on 3, 7, 11, 15: between the kicks. \"boom – tss\"."
          },
          {
            "text": "Synth on 3, 7, 11, 15.",
            "more": "Now the bass on the Synth: notes on 3, 7, 11, 15 — where the kick does not play."
          },
          {
            "text": "Synth off. Tap Keep.",
            "more": "INTRO: turn off the Synth (green 🔊). Press ● Keep → P1."
          },
          {
            "text": "Synth on. Tap Keep.",
            "more": "MAIN: turn the Synth on again (red 🔇). Press ● Keep → P2."
          },
          {
            "text": "Tap ⟳ Loop song. 🎉",
            "more": "Press ⟳ Loop song. Your House track! 🎉"
          }
        ]
      },
      {
        "id": "g-techno",
        "title": "Make Techno",
        "goal": "Make a Techno track: tempo, drums, a bass line on the Synth, two parts.",
        "hint": "Techno started in Detroit: faster and darker than house, like a machine. Tempo: about 130 BPM.",
        "steps": [
          {
            "text": "Straight or broken?",
            "more": "Ear test 👂 Listen to the drums. Is the kick straight (on every beat) or broken (it jumps)?",
            "quiz": {
              "choices": [
                "🟩 Straight",
                "🔀 Broken"
              ],
              "wrong": "Listen to the kick (the deep \"boom\"). Every beat the same = straight. Some beats missing or late = broken."
            }
          },
          {
            "text": "Set tempo to 130 BPM (⋯).",
            "more": "Click ⋯ and set the tempo to 130 BPM. Techno started in Detroit: faster and darker than house, like a machine."
          },
          {
            "text": "Kick on 1, 5, 9, 13.",
            "more": "Kick on 1, 5, 9, 13. Techno keeps the kick straight and strong."
          },
          {
            "text": "Clap on 5 and 13.",
            "more": "Clap on 5 and 13 (bottom row)."
          },
          {
            "text": "Hi-hat on every odd step.",
            "more": "Hi-Hat on every odd step: 1, 3, 5 … 15. Eight hats drive it forward."
          },
          {
            "text": "Synth on 4, 8, 12, 16.",
            "more": "Synth bass on 4, 8, 12, 16: just before each kick. It pulls you into the next beat."
          },
          {
            "text": "Synth off. Tap Keep.",
            "more": "INTRO: turn off the Synth (green 🔊). Press ● Keep → P1."
          },
          {
            "text": "Synth on. Tap Keep.",
            "more": "MAIN: turn the Synth on again (red 🔇). Press ● Keep → P2."
          },
          {
            "text": "Tap ⟳ Loop song. 🎉",
            "more": "Press ⟳ Loop song. Your Techno track! 🎉"
          }
        ]
      },
      {
        "id": "g-break",
        "title": "Make Breakbeat",
        "goal": "Make a Breakbeat track: tempo, drums, a bass line on the Synth, two parts.",
        "hint": "Breakbeat uses the \"break\" of funk records: the drums jump around. Tempo: about 130 BPM.",
        "steps": [
          {
            "text": "Straight or broken?",
            "more": "Ear test 👂 Listen to the drums. Is the kick straight (on every beat) or broken (it jumps)?",
            "quiz": {
              "choices": [
                "🟩 Straight",
                "🔀 Broken"
              ],
              "wrong": "Listen to the kick (the deep \"boom\"). Every beat the same = straight. Some beats missing or late = broken."
            }
          },
          {
            "text": "Set tempo to 130 BPM (⋯).",
            "more": "Click ⋯ and set the tempo to 130 BPM. Breakbeat uses the \"break\" of funk records: the drums jump around."
          },
          {
            "text": "Kick on 1, 7, 11.",
            "more": "Kick on 1, 7 and 11. Not every beat: it is broken!"
          },
          {
            "text": "Snare on 5 and 13.",
            "more": "Snare on 5 and 13 (second row). The snare stays on beat 2 and 4."
          },
          {
            "text": "Hi-hat on every odd step.",
            "more": "Hi-Hat on 1, 3, 5 … 15 (every odd step). It holds the beat together."
          },
          {
            "text": "Synth on 1, 7, 11.",
            "more": "Synth bass on 1, 7 and 11: together with the kick. Kick + bass = one big punch."
          },
          {
            "text": "Synth off. Tap Keep.",
            "more": "INTRO: turn off the Synth (green 🔊). Press ● Keep → P1."
          },
          {
            "text": "Synth on. Tap Keep.",
            "more": "MAIN: turn the Synth on again (red 🔇). Press ● Keep → P2."
          },
          {
            "text": "Tap ⟳ Loop song. 🎉",
            "more": "Press ⟳ Loop song. Your Breakbeat track! 🎉"
          }
        ]
      },
      {
        "id": "g-dnb",
        "title": "Make Drum & Bass",
        "goal": "Make a Drum & Bass track: tempo, drums, a bass line on the Synth, two parts.",
        "hint": "Drum & Bass (jungle) came from London in the 1990s: very fast drums, a slow deep bass. Tempo: about 172 BPM.",
        "steps": [
          {
            "text": "Straight or broken?",
            "more": "Ear test 👂 Listen to the drums. Is the kick straight (on every beat) or broken (it jumps)?",
            "quiz": {
              "choices": [
                "🟩 Straight",
                "🔀 Broken"
              ],
              "wrong": "Listen to the kick (the deep \"boom\"). Every beat the same = straight. Some beats missing or late = broken."
            }
          },
          {
            "text": "Set tempo to 172 BPM (⋯).",
            "more": "Click ⋯ and set the tempo to 172 BPM. Drum & Bass (jungle) came from London in the 1990s: very fast drums, a slow deep bass."
          },
          {
            "text": "Kick on 1 and 11.",
            "more": "Kick on 1 and 11 only. Two kicks: the famous \"two-step\"."
          },
          {
            "text": "Snare on 5 and 13.",
            "more": "Snare on 5 and 13 (second row). Fast tempo, but it feels half as fast."
          },
          {
            "text": "Hi-hat on every odd step.",
            "more": "Hi-Hat on 1, 3, 5 … 15. They make it rush."
          },
          {
            "text": "Long Synth notes on 1, 11.",
            "more": "Synth bass on 1 and 11, with the kick. Make the notes long (drag the note end to the right) — deep, rolling bass."
          },
          {
            "text": "Synth off. Tap Keep.",
            "more": "INTRO: turn off the Synth (green 🔊). Press ● Keep → P1."
          },
          {
            "text": "Synth on. Tap Keep.",
            "more": "MAIN: turn the Synth on again (red 🔇). Press ● Keep → P2."
          },
          {
            "text": "Tap ⟳ Loop song. 🎉",
            "more": "Press ⟳ Loop song. Your Drum & Bass track! 🎉"
          }
        ]
      }
    ]
  },
  {
    "id": "disco",
    "short": "Disco voices",
    "label": "Disco & club voices (level 6)",
    "story": "inside-i-feel-love",
    "lessons": [
      {
        "id": "d-bass",
        "title": "Disco bass (octave)",
        "goal": "The famous disco bass: one note low, the same note high, on every 8th note. Riff GEN writes it for you.",
        "hint": "Octave bass = low – high – low – high. It came from 1970s disco and is still in house and nu-disco today. Riff GEN writes it in the key of your song.",
        "steps": [
          {
            "text": "Tap Synth.",
            "more": "Click \"Synth\" in the track line. Riff GEN appears above the grid."
          },
          {
            "text": "Tap OCTAVE BASS.",
            "more": "Click OCTAVE BASS in Riff GEN. Look at the grid: low, high, low, high!"
          },
          {
            "text": "Press play.",
            "more": "Press ▶ Play. Hear the disco bounce."
          },
          {
            "text": "Tap New riff twice.",
            "more": "Press 🎲 New riff 2 times. Every riff stays in your key. Stop when you like one."
          },
          {
            "text": "On the beat or between?",
            "more": "Ear test 👂 Where is the high note: on the beat or between the beats?",
            "quiz": {
              "choices": [
                "On the beat",
                "Between the beats"
              ],
              "wrong": "Listen to the kick: the low note plays with it. The high note jumps in between: \"boom-DA, boom-DA\"."
            }
          }
        ]
      },
      {
        "id": "d-stabs",
        "title": "Offbeat stabs & chords",
        "goal": "Short chords between the kicks: the \"stab\". It makes people move.",
        "hint": "A stab is a short chord (3 notes at once). On the offbeat (between the kicks) it answers the kick: kick – stab – kick – stab.",
        "steps": [
          {
            "text": "Tap OFFBEAT STABS.",
            "more": "Click OFFBEAT STABS in Riff GEN. Each column has 3 notes: a chord."
          },
          {
            "text": "Press play.",
            "more": "Press ▶ Play. Kick – stab – kick – stab."
          },
          {
            "text": "How many notes?",
            "more": "Ear test 👂 How many notes play in one stab?",
            "quiz": {
              "choices": [
                "1 note",
                "3 notes"
              ],
              "wrong": "Look at the grid: 3 cells on top of each other = a chord of 3 notes."
            }
          },
          {
            "text": "Now tap ARPEGGIO.",
            "more": "Now try ARPEGGIO: the same chord notes, but one after the other."
          },
          {
            "text": "Tap New riff until you love it.",
            "more": "Pick the riff you like most (Octave, Stabs or Arpeggio). 🎲 New riff until it sounds good."
          }
        ]
      },
      {
        "id": "d-robot",
        "title": "Talk with the robot (vocoder)",
        "goal": "A vocoder lets a voice talk through your synth: the robot voice of disco and electro.",
        "hint": "The vocoder splits the voice into 14 bands (low to high). Each band opens the same band of the synth. So the synth \"speaks\" with the shape of the voice. Use headphones with the mic, or you get feedback.",
        "steps": [
          {
            "text": "Tap ARPEGGIO.",
            "more": "Give the Synth something to sing: click ARPEGGIO or OFFBEAT STABS in Riff GEN."
          },
          {
            "text": "Tap Sounds.",
            "more": "Click \"Sounds\" (under the grid)."
          },
          {
            "text": "Turn the VOCODER on.",
            "more": "Click 🤖 VOCODER: ON."
          },
          {
            "text": "Tap ROBOT TALK. Press play.",
            "more": "Pick 🤖 ROBOT TALK and press ▶ Play. Your synth talks! 🤖"
          },
          {
            "text": "Try MIC or SAMPLER VOICE.",
            "more": "Now try 🎤 MIC (talk or sing, with headphones) or 💾 SAMPLER VOICE (the sample of your Sampler)."
          },
          {
            "text": "Turn the VOCODER off.",
            "more": "Turn the vocoder OFF. Hear the plain synth."
          },
          {
            "text": "Turn it on again. It talks!",
            "more": "And ON again: the synth talks. That is the vocoder! 🤖"
          }
        ]
      },
      {
        "id": "d-chops",
        "title": "Vocal chops hook",
        "goal": "Short voice shouts (\"woo!\", \"yeah!\", \"hey!\") on the Sampler: the hook everybody remembers.",
        "hint": "A hook is the short part people sing along to. In club music it is often a tiny voice sample, played again and again. Free vocal loops: use them in your music, but do not share the files.",
        "steps": [
          {
            "text": "Pick \"woo!\" or \"yeah!\".",
            "more": "Open \"Sampler\". Pick a voice: Voice \"woo!\", \"yeah!\" or \"hey\" (group Voices). Press ▶ PLAY."
          },
          {
            "text": "Tap Sampler.",
            "more": "Click \"Sampler\" in the track line (top). The 8 rows now play your voice as notes."
          },
          {
            "text": "Notes on 3, 7, 11.",
            "more": "Put 3 notes in the Sampler grid, between the kicks (for example step 3, 7 and 11). That is your hook!"
          },
          {
            "text": "Press play.",
            "more": "Press ▶ Play. Drums, synth and your vocal hook. 🎤"
          },
          {
            "text": "Get a free voice loop.",
            "more": "Want real voices? Get free vocal loops (links below), then load one in the Sampler with 📂 LOAD YOUR SAMPLE. (No time? Play 3 more voice samples.)",
            "links": [
              {
                "label": "Freesound: vocal loops (CC0, free for all)",
                "url": "https://freesound.org/search/?q=vocal+loop&f=license%3A%22Creative+Commons+0%22"
              },
              {
                "label": "MusicRadar SampleRadar: free sample packs",
                "url": "https://www.musicradar.com/news/sampleradar-time-machine"
              }
            ]
          }
        ]
      },
      {
        "id": "d-riff",
        "title": "Riff GEN: let it evolve",
        "goal": "Riff GEN can change the riff by itself, every 2 bars. Keep the one you love.",
        "hint": "Evolve = a new riff every 2 bars, always in your key. When you hear a great one, turn Evolve off: the riff stays. Ctrl+Z brings back the riff before.",
        "steps": [
          {
            "text": "Pick a riff.",
            "more": "Pick a riff kind in Riff GEN (Octave, Stabs or Arpeggio)."
          },
          {
            "text": "Press play.",
            "more": "Press ▶ Play."
          },
          {
            "text": "Turn EVOLVE on.",
            "more": "Click ⟳ EVOLVE: ON."
          },
          {
            "text": "Listen for 2 changes.",
            "more": "Listen: every 2 bars a new riff. Wait for 2 changes."
          },
          {
            "text": "Love it? Turn EVOLVE off.",
            "more": "You like this one? Click ⟳ EVOLVE: OFF. The riff stays. 👍"
          }
        ]
      },
      {
        "id": "d-song",
        "title": "Build a club song",
        "goal": "Intro, build-up, drop, breakdown: the 4 parts of a club song. Keep each one, then loop the song.",
        "hint": "INTRO = few sounds. BUILD-UP = more and more. DROP = everything, the big moment. BREAKDOWN = the drums stop, a short rest. Then the drop comes back.",
        "steps": [
          {
            "text": "Press play.",
            "more": "Press ▶ Play."
          },
          {
            "text": "Only Drums on. Tap Keep.",
            "more": "INTRO: only the Drums. Turn off Synth and Sampler (green 🔊). Then ● Keep → P1."
          },
          {
            "text": "Synth on. Tap Keep.",
            "more": "BUILD-UP: turn the Synth on (red 🔇). ● Keep → P2."
          },
          {
            "text": "All on. Tap Keep.",
            "more": "DROP: everything on! Turn on the Sampler (your vocal hook) or the Plugin. ● Keep → P3."
          },
          {
            "text": "Drums off. Tap Keep.",
            "more": "BREAKDOWN: turn off the Drums. Only Synth and voices. ● Keep → P4."
          },
          {
            "text": "Make P3 longer. Tap Loop song.",
            "more": "Make the DROP longer: drag the right edge of P3 to ×2. Then press ⟳ Loop song. Your club song! 🪩"
          }
        ]
      }
    ]
  },
  {
    "id": "riffer",
    "short": "Riffer",
    "label": "Riffer",
    "story": "moog",
    "lessons": [
      {
        "id": "r-pitch",
        "title": "Riffer: notes",
        "goal": "The green lane is Pitch: which note plays on each step.",
        "hint": "Higher row = higher note. All notes are in the key, so it always fits.",
        "steps": [
          {
            "text": "Open the Riffer.",
            "more": "Tap \"Riffer\" under the grid."
          },
          {
            "text": "Press play in the Riffer.",
            "more": "Press the round ▶ of the Riffer."
          },
          {
            "text": "Tap 2 more green notes.",
            "more": "Tap empty dots in the green Pitch lane. Each one is a new note."
          }
        ]
      },
      {
        "id": "r-loud",
        "title": "Riffer: loud and soft",
        "goal": "The yellow lane is Loud. Loud notes push, soft notes groove.",
        "hint": "Make the first note of each beat loud and the others softer: the riff starts to swing.",
        "steps": [
          {
            "text": "Press play in the Riffer.",
            "more": "Open the Riffer and press its ▶."
          },
          {
            "text": "Drag 3 yellow bars.",
            "more": "Drag up or down in the yellow Loud lane. Up = loud, down = soft."
          }
        ]
      },
      {
        "id": "r-length",
        "title": "Riffer: short and long",
        "goal": "The blue lane is Length: short notes bounce, long notes sing.",
        "hint": "Short = staccato (funky). Long = legato (smooth). Mix both!",
        "steps": [
          {
            "text": "Press play in the Riffer.",
            "more": "Open the Riffer and press its ▶."
          },
          {
            "text": "Drag 3 blue bars.",
            "more": "Drag in the blue Length lane. Up = long, down = short."
          }
        ]
      },
      {
        "id": "r-repeat",
        "title": "Riffer: repeat and generate",
        "goal": "The pink lane is Repeat: one step plays 2, 3 or 4 fast notes.",
        "hint": "Repeats make rolls and trills. Then ⚄ Generate writes a new riff. Lock 🔒 a lane you love.",
        "steps": [
          {
            "text": "Press play in the Riffer.",
            "more": "Open the Riffer and press its ▶."
          },
          {
            "text": "Drag 2 pink bars up.",
            "more": "Drag up in the pink Repeat lane: 2, 3 or 4 notes on one step."
          },
          {
            "text": "Tap Generate.",
            "more": "Tap ⚄ Generate: a new riff in your key."
          }
        ]
      }
    ]
  },
  {
    "id": "bass",
    "short": "Bass",
    "label": "Bass",
    "story": null,
    "lessons": []
  },
  {
    "id": "pads",
    "short": "Pads",
    "label": "Pads & multisampling (Sampler)",
    "story": null,
    "lessons": []
  },
  {
    "id": "sounds",
    "short": "Sounds & FX",
    "label": "Sounds & FX",
    "story": null,
    "lessons": []
  }
];
