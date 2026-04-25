import type { Song } from "@/contexts/SongsContext";

export const SEED_SONGS: Omit<Song, "createdAt" | "updatedAt">[] = [
  {
    id: "seed-house-of-the-rising-sun",
    title: "House of the Rising Sun",
    artist: "Traditional",
    key: "Am",
    content: `# Verse 1
There [Am]is a [C]house in [D]New Or[F]leans
They [Am]call the [C]Rising [E]Sun
And it's [Am]been the [C]ruin of [D]many a poor [F]boy
And [Am]God, I [E]know I'm [Am]one

# Verse 2
My [Am]mother [C]was a [D]tailor[F]
She [Am]sewed my [C]new blue [E]jeans
My [Am]father [C]was a [D]gambling [F]man
Down in [Am]New Or[E]leans[Am]`,
  },
  {
    id: "seed-knockin-on-heavens-door",
    title: "Knockin' on Heaven's Door",
    artist: "Bob Dylan",
    key: "G",
    content: `# Verse 1
[G]Mama, take this [D]badge off of [Am7]me
[G]I can't use it [D]any[C]more
[G]It's gettin' dark, too [D]dark for me to [Am7]see
[G]I feel I'm knockin' [D]on heaven's [C]door

# Chorus
[G]Knock, knock, knockin' on [D]heaven's [Am7]door
[G]Knock, knock, knockin' on [D]heaven's [C]door
[G]Knock, knock, knockin' on [D]heaven's [Am7]door
[G]Knock, knock, knockin' on [D]heaven's [C]door

# Verse 2
[G]Mama, put my [D]guns in the [Am7]ground
[G]I can't shoot them [D]any[C]more
[G]That long black cloud is [D]comin' [Am7]down
[G]I feel I'm knockin' [D]on heaven's [C]door`,
  },
  {
    id: "seed-stand-by-me",
    title: "Stand By Me",
    artist: "Ben E. King",
    key: "A",
    content: `# Verse 1
When the [A]night has come
And the land is [F#m]dark
And the moon is the [D]only [E]light we'll [A]see
No I [A]won't be afraid
Oh, I won't be a[F#m]fraid
Just as [D]long as you [E]stand, stand by [A]me

# Chorus
So darling, darling, [A]stand by me
Oh, [F#m]stand by me
Oh, [D]stand, [E]stand by me, [A]stand by me

# Verse 2
If the [A]sky that we look upon
Should tumble and [F#m]fall
Or the mountain should [D]crumble [E]to the [A]sea
I won't [A]cry, I won't cry
No I won't shed a [F#m]tear
Just as [D]long as you [E]stand, stand by [A]me`,
  },
];
