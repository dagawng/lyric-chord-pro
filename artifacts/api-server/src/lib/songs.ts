export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export type SongRecord = {
  id: string;
  title: string;
  artist: string;
  key: string;
  genre: string;
  difficulty: Difficulty;
  capo: number;
  tuning: string;
  bpm?: number;
  year?: number;
  rating: number;
  plays: number;
  featured?: boolean;
  trending?: boolean;
  content: string;
};

export const SONGS: SongRecord[] = [
  {
    id: "wonderwall",
    title: "Wonderwall",
    artist: "Oasis",
    key: "Em",
    genre: "Rock",
    difficulty: "Beginner",
    capo: 2,
    tuning: "Standard",
    bpm: 87,
    year: 1995,
    rating: 4.9,
    plays: 1284203,
    featured: true,
    trending: true,
    content: `# Intro
[Em7]  [G]  [Dsus4]  [A7sus4]  [Cadd9]

# Verse 1
[Em7]Today is [G]gonna be the day that they're [Dsus4]gonna throw it back to [A7sus4]you
[Em7]By now you [G]should've somehow real[Dsus4]ised what you gotta [A7sus4]do
[Em7]I don't be[G]lieve that [Dsus4]anybody [A7sus4]feels the way I [Cadd9]do [Dsus4]about you [A7sus4]now

# Verse 2
[Em7]Backbeat the [G]word is on the street that the [Dsus4]fire in your heart is [A7sus4]out
[Em7]I'm sure you've [G]heard it all be[Dsus4]fore but you never really [A7sus4]had a doubt
[Em7]I don't be[G]lieve that [Dsus4]anybody [A7sus4]feels the way I [Cadd9]do [Dsus4]about you [A7sus4]now

# Pre-Chorus
And [C]all the roads we [D]have to walk are [Em7]winding
And [C]all the lights that [D]lead us there are [Em7]blinding
[C]There are many [D]things that I would [G]like to [Em7]say to [G]you but I [A7sus4]don't know how

# Chorus
Because [Cadd9]maybe [Em7]
You're [G]gonna be the one that [Em7]saves me
And [Cadd9]after [Em7]all
You're my [G]wonder[Em7]wall

# Verse 3
[Em7]Today was [G]gonna be the day but they'll [Dsus4]never throw it back to [A7sus4]you
[Em7]By now you [G]should've somehow real[Dsus4]ised what you're not to [A7sus4]do
[Em7]I don't be[G]lieve that [Dsus4]anybody [A7sus4]feels the way I [Cadd9]do [Dsus4]about you [A7sus4]now

# Outro
[Cadd9]  [Em7]  [G]  [Em7]
[Cadd9]  [Em7]  [G]  [Em7]
[Cadd9]  [Em7]  [G]  [A7sus4]  [Cadd9]`,
  },
  {
    id: "hotel-california",
    title: "Hotel California",
    artist: "Eagles",
    key: "Bm",
    genre: "Rock",
    difficulty: "Intermediate",
    capo: 0,
    tuning: "Standard",
    bpm: 75,
    year: 1976,
    rating: 4.95,
    plays: 982447,
    featured: true,
    trending: true,
    content: `# Intro
[Bm]  [F#]  [A]  [E]  [G]  [D]  [Em]  [F#]

# Verse 1
On a [Bm]dark desert highway, [F#]cool wind in my hair
[A]Warm smell of colitas, [E]rising up through the air
[G]Up ahead in the distance, [D]I saw a shimmering light
My [Em]head grew heavy and my sight grew dim
I [F#]had to stop for the night

# Verse 2
There she [Bm]stood in the doorway, [F#]I heard the mission bell
And I was [A]thinkin' to myself, this could be [E]heaven or this could be hell
Then she [G]lit up a candle, and she [D]showed me the way
There were [Em]voices down the corridor, I [F#]thought I heard them say

# Chorus
Welcome to the [G]Hotel Cali[D]fornia
Such a [F#m]lovely place (such a lovely place)
Such a [Bm]lovely face
Plenty of [G]room at the Hotel Cali[D]fornia
Any [Em]time of year (any time of year), you can [F#]find it here

# Verse 3
Her mind is [Bm]Tiffany twisted, she [F#]got the Mercedes Benz
She got a [A]lot of pretty pretty boys, that she [E]calls friends
How they [G]dance in the courtyard, [D]sweet summer sweat
Some dance to [Em]remember, some dance to [F#]forget`,
  },
  {
    id: "let-it-be",
    title: "Let It Be",
    artist: "The Beatles",
    key: "C",
    genre: "Rock",
    difficulty: "Beginner",
    capo: 0,
    tuning: "Standard",
    bpm: 72,
    year: 1970,
    rating: 4.85,
    plays: 875321,
    featured: true,
    content: `# Verse 1
When I [C]find myself in [G]times of trouble
[Am]Mother Mary [F]comes to me
[C]Speaking words of [G]wisdom
Let it [F]be [C/E] [Dm] [C]

[C]And in my [G]hour of darkness
She is [Am]standing right in [F]front of me
[C]Speaking words of [G]wisdom
Let it [F]be [C/E] [Dm] [C]

# Chorus
Let it [Am]be, let it [G]be
Let it [F]be, let it [C]be
[C]Whisper words of [G]wisdom
Let it [F]be [C/E] [Dm] [C]

# Verse 2
[C]And when the [G]broken-hearted people
[Am]Living in the [F]world agree
[C]There will be an [G]answer
Let it [F]be [C/E] [Dm] [C]

# Bridge
For [C]though they may be [G]parted
There is [Am]still a chance that [F]they will see
[C]There will be an [G]answer
Let it [F]be [C/E] [Dm] [C]`,
  },
  {
    id: "creep",
    title: "Creep",
    artist: "Radiohead",
    key: "G",
    genre: "Alternative",
    difficulty: "Beginner",
    capo: 0,
    tuning: "Standard",
    bpm: 92,
    year: 1992,
    rating: 4.8,
    plays: 712934,
    trending: true,
    content: `# Verse 1
When you were [G]here be[B]fore
Couldn't [C]look you in the [Cm]eye
You're just like an [G]angel
Your [B]skin makes me [C]cry [Cm]

You float like a [G]feather
In a [B]beautiful [C]world [Cm]
I wish I was [G]special
You're so fuckin' [B]spe[C]cial [Cm]

# Chorus
But I'm a [G]creep, I'm a [B]weirdo
What the [C]hell am I doing [Cm]here?
I don't be[G]long here [B] [C] [Cm]

# Verse 2
I [G]don't care if it [B]hurts
I want to [C]have control [Cm]
I want a [G]perfect body
I want a [B]perfect [C]soul [Cm]

I want you to [G]notice
When I'm [B]not a[C]round [Cm]
You're so fuckin' [G]special
I wish I was [B]spe[C]cial [Cm]`,
  },
  {
    id: "tears-in-heaven",
    title: "Tears in Heaven",
    artist: "Eric Clapton",
    key: "A",
    genre: "Rock",
    difficulty: "Intermediate",
    capo: 0,
    tuning: "Standard",
    bpm: 80,
    year: 1992,
    rating: 4.9,
    plays: 543210,
    content: `# Verse 1
Would you [A]know my [E/G#]name [F#m] [F#m/E]
If I [D]saw you in [A/C#]heaven [E]
Would it [A]be the [E/G#]same [F#m] [F#m/E]
If I [D]saw you in [A/C#]heaven [E]

# Chorus
I must be [E7]strong and carry [A]on [A/G#]
'Cause I know I [F#m]don't belong [D]
Here in [A]heaven [E] [A]

# Verse 2
Would you [A]hold my [E/G#]hand [F#m] [F#m/E]
If I [D]saw you in [A/C#]heaven [E]
Would you [A]help me [E/G#]stand [F#m] [F#m/E]
If I [D]saw you in [A/C#]heaven [E]`,
  },
  {
    id: "blackbird",
    title: "Blackbird",
    artist: "The Beatles",
    key: "G",
    genre: "Rock",
    difficulty: "Advanced",
    capo: 0,
    tuning: "Standard",
    bpm: 96,
    year: 1968,
    rating: 4.95,
    plays: 654812,
    featured: true,
    content: `# Verse 1
[G]Blackbird singing in the [Am7]dead of [G/B]night [G]
[C]Take these [C#dim]broken [D]wings and [D#dim]learn to [Em]fly [Eb] [D] [C#]
[C]All your [Cm]life [G/B] [Bb] [A7]
You were only [D7]waiting for this moment to a[G]rise

# Verse 2
[G]Blackbird singing in the [Am7]dead of [G/B]night [G]
[C]Take these [C#dim]sunken [D]eyes and [D#dim]learn to [Em]see [Eb] [D] [C#]
[C]All your [Cm]life [G/B] [Bb] [A7]
You were only [D7]waiting for this moment to be [G]free

# Bridge
[F]Blackbird [Em7]fly [A7]  [D7sus4]
[F]Blackbird [Em7]fly [A7]
Into the [D7]light of the dark black [G]night`,
  },
  {
    id: "perfect",
    title: "Perfect",
    artist: "Ed Sheeran",
    key: "G",
    genre: "Pop",
    difficulty: "Beginner",
    capo: 1,
    tuning: "Standard",
    bpm: 95,
    year: 2017,
    rating: 4.7,
    plays: 1102934,
    trending: true,
    content: `# Verse 1
I [G]found a love [Em]for me
[C]Darling just [D]dive right in, follow my [G]lead
Well [G]I found a girl, [Em]beautiful and sweet
Oh [C]I never knew you were the [D]someone waiting for [G]me

# Pre-Chorus
'Cause [Em]we were just kids when we [C]fell in love
Not [G]knowing what it [D]was
I will [Em]not give you [C]up this time
But [G]darling, just [D]kiss me slow
Your [Em]heart is all I [C]own
And in your [G]eyes you're holding [D]mine

# Chorus
Baby, I'm [Em7]dancing in the [C]dark, with you between my [G]arms
Barefoot on the [D]grass, listening to our [Em7]favourite song
When you [C]said you looked a mess, I [G]whispered underneath my [D]breath
But you heard it, [Em7]darling you look [C]perfect tonight`,
  },
  {
    id: "thinking-out-loud",
    title: "Thinking Out Loud",
    artist: "Ed Sheeran",
    key: "D",
    genre: "Pop",
    difficulty: "Beginner",
    capo: 0,
    tuning: "Standard",
    bpm: 79,
    year: 2014,
    rating: 4.65,
    plays: 854329,
    content: `# Verse 1
When your [D]legs don't work like they [D/F#]used to before
And [G]I can't sweep you off [A]of your feet
Will your [D]mouth still remember the [D/F#]taste of my love?
Will your [G]eyes still smile from your [A]cheeks?

# Pre-Chorus
And, [Bm]darling, [A]I will be [G]loving you 'til we're [D]70
And, [Bm]baby, my [A]heart could still [G]fall as hard at [A]23

# Chorus
So [G]honey now [A]
Take me into your [F#m]loving [Bm]arms
Kiss me under the [G]light of a thousand [D]stars
Place your [G]head on my beating [F#m]heart [Bm]
I'm thinking out [G]loud
Maybe we [A]found love right where we [D]are`,
  },
  {
    id: "shape-of-you",
    title: "Shape of You",
    artist: "Ed Sheeran",
    key: "C#m",
    genre: "Pop",
    difficulty: "Beginner",
    capo: 4,
    tuning: "Standard",
    bpm: 96,
    year: 2017,
    rating: 4.5,
    plays: 1432887,
    trending: true,
    content: `# Verse 1
The [Am]club isn't the best place to [Dm]find a lover
So the [F]bar is where I [E7]go
[Am]Me and my friends at the [Dm]table doing shots
[F]Drinking fast and then we [E7]talk slow

# Pre-Chorus
[Am]Come over and start up a [Dm]conversation with just me
And [F]trust me I'll give it a [E7]chance now
[Am]Take my hand, stop, put [Dm]Van the Man on the jukebox
And [F]then we start to [E7]dance, and now I'm singing like

# Chorus
Girl, you know I [Am]want your love
Your love was [Dm]handmade for somebody like me
Come on now, [F]follow my lead
I may be [E7]crazy, don't mind me
Say, boy, let's [Am]not talk too much
Grab on my [Dm]waist and put that body on me
Come on now, [F]follow my lead
Come, come on now, [E7]follow my lead`,
  },
  {
    id: "im-yours",
    title: "I'm Yours",
    artist: "Jason Mraz",
    key: "B",
    genre: "Pop",
    difficulty: "Beginner",
    capo: 4,
    tuning: "Standard",
    bpm: 76,
    year: 2008,
    rating: 4.6,
    plays: 743289,
    content: `# Verse 1
[G]Well you done done me and you bet I felt it
[D]I tried to be chill but you're so hot that I melted
[Em]I fell right through the cracks
And now I'm [C]trying to get back

# Verse 2
[G]Before the cool done run out, I'll be giving it my bestest
[D]And nothing's gonna stop me but divine intervention
[Em]I reckon it's again my turn
To [C]win some or learn some

# Chorus
But [G]I won't hesi[D]tate no [Em]more, no [C]more
It cannot [G]wait, I'm [D]yours [C]

# Verse 3
[G]Well open up your mind and see like me
[D]Open up your plans and damn you're free
[Em]Look into your heart and you'll find love love love love
[C]Listen to the music of the moment people, dance and sing
[G]We're just one big family
[D]And it's our God-forsaken right to be loved loved loved loved [C]loved`,
  },
  {
    id: "riptide",
    title: "Riptide",
    artist: "Vance Joy",
    key: "Am",
    genre: "Indie",
    difficulty: "Beginner",
    capo: 1,
    tuning: "Standard",
    bpm: 102,
    year: 2013,
    rating: 4.75,
    plays: 612845,
    trending: true,
    content: `# Intro
[Am]  [G]  [C]  [C]

# Verse 1
I was [Am]scared of dentists and the [G]dark
I was [C]scared of pretty girls and starting conver[C]sations
Oh, all my [Am]friends are turning [G]green
You're the [C]magicians assistant in their [C]dreams

# Pre-Chorus
[Am]Ah ooh [G]
[C]Ah ooh [C]
[Am]Ah and they come unstuck [G] [C] [C]

# Chorus
Lady [Am]running down to the [G]riptide
Taken [C]away to the dark side
I wanna [C]be your left hand man
I love you [Am]when you're singing that [G]song and
I got a [C]lump in my throat 'cause
You're gonna [C]sing the words wrong`,
  },
  {
    id: "ho-hey",
    title: "Ho Hey",
    artist: "The Lumineers",
    key: "C",
    genre: "Indie",
    difficulty: "Beginner",
    capo: 0,
    tuning: "Standard",
    bpm: 81,
    year: 2012,
    rating: 4.55,
    plays: 421567,
    content: `# Verse 1
([C]Ho!) I've been [F]trying to do it [C]right
([C]Hey!) I've been [F]living a lonely [C]life
([C]Ho!) I've been [F]sleeping here in[C]stead
([C]Hey!) I've been [F]sleeping in my [C]bed [Am] [G]
([C]Ho!) Sleeping in my [F]bed [C]

# Chorus
[F]So show me [C]family
[F]All the blood that I will [C]bleed
[F]I don't know where I be[C]long
[F]I don't know where I went [C]wrong
But I can [G]write a song

# Verse 2
([C]Ho!) I belong [F]with you, you belong with [C]me
You're my sweet[Am]heart [G]
([C]Ho!) I belong [F]with you, you belong with [C]me
You're my sweet [Am] [G]`,
  },
  {
    id: "hallelujah",
    title: "Hallelujah",
    artist: "Leonard Cohen",
    key: "C",
    genre: "Folk",
    difficulty: "Intermediate",
    capo: 0,
    tuning: "Standard",
    bpm: 60,
    year: 1984,
    rating: 4.95,
    plays: 1023456,
    featured: true,
    content: `# Verse 1
Now I've [C]heard there was a [Am]secret chord
That [C]David played and it [Am]pleased the Lord
But [F]you don't really [G]care for music, [C]do you? [G]
Well it [C]goes like this the [F]fourth, the [G]fifth
The [Am]minor fall and the [F]major lift
The [G]baffled king com[E7]posing Halle[Am]lujah

# Chorus
Halle[F]lujah, Halle[Am]lujah
Halle[F]lujah, Halle[C]lu[G]jah [C] [G]

# Verse 2
Your [C]faith was strong but you [Am]needed proof
You [C]saw her bathing on the [Am]roof
Her [F]beauty and the [G]moonlight over[C]threw you [G]
She [C]tied you to her [F]kitchen [G]chair
She [Am]broke your throne and she [F]cut your hair
And [G]from your lips she [E7]drew the Halle[Am]lujah

# Verse 3
Maybe [C]I have been here be[Am]fore
I [C]know this room, I've [Am]walked this floor
I [F]used to live a[G]lone before I [C]knew you [G]
I've [C]seen your flag on the [F]marble [G]arch
Love is [Am]not a victory [F]march
It's a [G]cold and it's a [E7]broken Halle[Am]lujah`,
  },
  {
    id: "ring-of-fire",
    title: "Ring of Fire",
    artist: "Johnny Cash",
    key: "G",
    genre: "Country",
    difficulty: "Beginner",
    capo: 0,
    tuning: "Standard",
    bpm: 109,
    year: 1963,
    rating: 4.8,
    plays: 392845,
    content: `# Verse 1
[G]Love is a [C]burning [G]thing
And it [C]makes a [D]fiery [G]ring
[G]Bound by [C]wild de[G]sire
I fell [D]into a ring of [G]fire

# Chorus
I fell [D]into a [C]burning ring of [G]fire
I went [D]down, down, [C]down and the flames went [G]higher
And it [C]burns, burns, [G]burns
The [D]ring of [G]fire
The [D]ring of [G]fire

# Verse 2
[G]The taste of [C]love is [G]sweet
When [C]hearts like [D]ours [G]meet
[G]I fell for [C]you like a [G]child
Oh, but the [D]fire went [G]wild`,
  },
  {
    id: "wagon-wheel",
    title: "Wagon Wheel",
    artist: "Old Crow Medicine Show",
    key: "G",
    genre: "Country",
    difficulty: "Beginner",
    capo: 0,
    tuning: "Standard",
    bpm: 150,
    year: 2004,
    rating: 4.75,
    plays: 488329,
    trending: true,
    content: `# Verse 1
[G]Headed down south to the [D]land of the pines
I'm [Em]thumbin' my way into [C]North Caroline
[G]Starin' up the road and [D]pray to God I see [C]headlights
I made it [G]down the coast in [D]seventeen hours
[Em]Pickin' me a bouquet of [C]dogwood flowers
And I'm a [G]hopin' for Raleigh
I can [D]see my baby to[C]night

# Chorus
So [G]rock me mama like a [D]wagon wheel
[Em]Rock me mama any[C]way you feel
[G]Hey mama [D]rock me [C]
[G]Rock me mama like the [D]wind and the rain
[Em]Rock me mama like a [C]south-bound train
[G]Hey mama [D]rock me [C]

# Verse 2
[G]Runnin' from the cold [D]up in New England
[Em]I was born to be a fiddler in an [C]old-time string band
My [G]baby plays the guitar
I [D]pick a banjo [C]now`,
  },
  {
    id: "smells-like-teen-spirit",
    title: "Smells Like Teen Spirit",
    artist: "Nirvana",
    key: "F",
    genre: "Rock",
    difficulty: "Intermediate",
    capo: 0,
    tuning: "Standard",
    bpm: 117,
    year: 1991,
    rating: 4.85,
    plays: 891234,
    content: `# Intro / Riff
[F5]  [Bb5]  [Ab5]  [Db5]   (x4)

# Verse 1
[F5]Load up on guns, [Bb5]bring your friends
[Ab5]It's fun to lose [Db5]and to pretend
[F5]She's overbored [Bb5]and self assured
[Ab5]Oh no, I know, [Db5]a dirty word

# Pre-Chorus
[F5]Hello, hello, hello, how [Bb5]low (x4)

# Chorus
With the [F5]lights out it's less [Bb5]dangerous
Here we [Ab5]are now, [Db5]entertain us
I feel [F5]stupid and con[Bb5]tagious
Here we [Ab5]are now, [Db5]entertain us
A mu[F5]latto, an al[Bb5]bino
A mos[Ab5]quito, my li[Db5]bido
Yeah, hey, [F5]yay`,
  },
  {
    id: "sweet-child-o-mine",
    title: "Sweet Child O' Mine",
    artist: "Guns N' Roses",
    key: "D",
    genre: "Rock",
    difficulty: "Advanced",
    capo: 0,
    tuning: "Eb Standard",
    bpm: 125,
    year: 1987,
    rating: 4.9,
    plays: 1029384,
    featured: true,
    trending: true,
    content: `# Verse 1
She's got a [D]smile that it seems to me
[C]Reminds me of childhood mem[G]ories
Where everything was as fresh as the bright blue [D]sky
Now and [D]then when I see her face
She [C]takes me away to that special [G]place
And if I stared too long, I'd probably break down and [D]cry

# Chorus
Sweet child o' [A]mine [C]
Sweet love of [G]mine [D]

# Verse 2
She's got [D]eyes of the bluest skies
As if [C]they thought of rain
I'd hate to [G]look into those eyes and see an ounce of [D]pain
Her [D]hair reminds me of a warm safe place
Where [C]as a child I'd hide
And [G]pray for the thunder and the rain to quietly pass me [D]by`,
  },
  {
    id: "no-woman-no-cry",
    title: "No Woman, No Cry",
    artist: "Bob Marley",
    key: "C",
    genre: "Reggae",
    difficulty: "Beginner",
    capo: 0,
    tuning: "Standard",
    bpm: 76,
    year: 1974,
    rating: 4.8,
    plays: 567892,
    content: `# Verse 1
[C]No woman, [G]no cry
[Am]No woman, no [F]cry
[C]No woman, [F]no cry
[C]No woman, [G]no cry

# Verse 2
'Cause [C]I remember [G]when we used to [Am]sit
In the government [F]yard in Trenchtown
[C]Oba-observing the [F]hypocrites
As they would [C]mingle with the [G]good people we meet
[C]Good friends we [G]have, oh good friends we've [Am]lost a[F]long the way
[C]In this great [F]future, you can't forget your past
So [C]dry your tears, I [G]say

# Chorus
No woman, [C]no cry
[G]No, no woman, [Am]no woman no [F]cry
Oh my [C]little sister
[F]Don't shed no tears
[C]No woman, [G]no cry`,
  },
  {
    id: "redemption-song",
    title: "Redemption Song",
    artist: "Bob Marley",
    key: "G",
    genre: "Reggae",
    difficulty: "Beginner",
    capo: 0,
    tuning: "Standard",
    bpm: 75,
    year: 1980,
    rating: 4.85,
    plays: 432189,
    content: `# Verse 1
[G]Old pirates [Em]yes they rob [C]I
Sold [G]I to the [Em]merchant [D]ships
[G]Minutes after they [Em]took I [C]
From the [G]bottomless [Em]pit [D]
But my [G]hand was made [Em]strong [C]
By the [G]hand of the [Em]almighty [D]
We forward in this generation [C]triumphantly
All I ever [G]had is [C]songs of [D]freedom

# Chorus
Won't you [G]help to [C]sing
These [Em]songs of [C]freedom
Cause all I [G]ever had
[Em]Redemption [C]songs [D]
[G]Redemption [C]songs [D]

# Verse 2
[G]Emancipate yourselves from [Em]mental [C]slavery
[G]None but our[Em]selves can free our [D]minds
[G]Have no fear for [Em]atomic [C]energy
'Cause [G]none of them can [Em]stop the [D]time
How long shall they [G]kill our [Em]prophets [C]
While we [G]stand aside and [Em]look [D]
Some say it's just a part of it
We've [C]got to fulfill the book`,
  },
  {
    id: "skinny-love",
    title: "Skinny Love",
    artist: "Bon Iver",
    key: "C",
    genre: "Indie",
    difficulty: "Intermediate",
    capo: 0,
    tuning: "Standard",
    bpm: 60,
    year: 2007,
    rating: 4.7,
    plays: 387219,
    content: `# Verse 1
[Am]Come on [C]skinny love just [F]last the year
[Am]Pour a little [C]salt we were [F]never here
[Am]My my [C]my, [Am]my my [C]my, [Am]my-my my-[C]my [F]

# Verse 2
[Am]Staring at the [C]sink of [F]blood and crushed veneer
[Am]Tell my love to [C]wreck it [F]all
[Am]Cut out [C]all the [Am]ropes and [C]let me [Am]fall [C] [F]

# Chorus
Right [Am]in this [C]moment this [F]order's tall
And [Am]I told you to be [C]patient
[Am]I told you to be [C]fine
[Am]I told you to be [C]balanced
[Am]I told you to be [F]kind`,
  },
  {
    id: "fast-car",
    title: "Fast Car",
    artist: "Tracy Chapman",
    key: "Cmaj7",
    genre: "Folk",
    difficulty: "Intermediate",
    capo: 2,
    tuning: "Standard",
    bpm: 96,
    year: 1988,
    rating: 4.9,
    plays: 612984,
    trending: true,
    content: `# Verse 1
You got a [Cmaj7]fast car
I want a [G]ticket to anywhere
Maybe we [Em]make a deal
Maybe to[D]gether we can get somewhere
Any [Cmaj7]place is better
Starting from [G]zero, got nothing to lose
Maybe we'll [Em]make something
Me, my[D]self, I got nothing to prove

# Chorus
And I [G]had a feeling that I belonged
[Em]I had a feeling I could [D]be someone
Be [Cmaj7]someone
Be [D]someone

# Verse 2
You got a [Cmaj7]fast car
I got a [G]plan to get us out of here
I been [Em]working at the convenience store
Man[D]aged to save just a little bit of money`,
  },
  {
    id: "ill-be",
    title: "I'll Be",
    artist: "Edwin McCain",
    key: "G",
    genre: "Pop",
    difficulty: "Intermediate",
    capo: 0,
    tuning: "Standard",
    bpm: 80,
    year: 1997,
    rating: 4.5,
    plays: 287321,
    content: `# Verse 1
The [G]strands in your eyes that color them [Em]wonderful
Stop [C]me and steal my breath
And em[Cm]eralds from mountains thrust toward [G]sky
Never [Em]revealing their depth
And [C]tell me that we belong to[Cm]gether

# Chorus
And [G]I'll [D/F#]be [Em]your crying [C]shoulder
[G]I'll [D/F#]be [Em]love su[C]icide
[G]I'll [D/F#]be [Em]better when I'm [C]older
[G]I'll [D/F#]be [Em]the greatest [C]fan of your [G]life [D] [Em] [C]`,
  },
  {
    id: "stairway-to-heaven",
    title: "Stairway to Heaven",
    artist: "Led Zeppelin",
    key: "Am",
    genre: "Rock",
    difficulty: "Advanced",
    capo: 0,
    tuning: "Standard",
    bpm: 82,
    year: 1971,
    rating: 4.95,
    plays: 1187423,
    featured: true,
    content: `# Intro
[Am]  [Am/G#]  [C/G]  [D/F#]  [Fmaj7]  [G]  [Am]

# Verse 1
There's a [Am]lady who's [E7+11/G#]sure
All that [C/G]glitters is [D9/F#]gold
And she's [F]buying a [G]stairway to [Am]heaven
When she [Am]gets there she [E7+11/G#]knows
If the [C/G]stores are all [D9/F#]closed
With a [F]word she can [G]get what she [Am]came for

# Verse 2
Ooh, [C]ooh, and she's [D]buying a [F]stairway to [Am]heaven
There's a [Am]sign on the [E7+11/G#]wall
But she [C/G]wants to be [D9/F#]sure
'Cause you [F]know sometimes [G]words have two [Am]meanings`,
  },
  {
    id: "boulevard-of-broken-dreams",
    title: "Boulevard of Broken Dreams",
    artist: "Green Day",
    key: "Em",
    genre: "Rock",
    difficulty: "Beginner",
    capo: 0,
    tuning: "Standard",
    bpm: 84,
    year: 2004,
    rating: 4.6,
    plays: 567432,
    content: `# Verse 1
I [Em]walk a [G]lonely [D]road [A]
The [Em]only [G]one that [D]I have ever [A]known
Don't [Em]know where [G]it goes [D] [A]
But it's [Em]home to [G]me and I [D]walk a[A]lone

# Pre-Chorus
I [C]walk this [G]empty [D]street [A]
On the [C]boulevard of [G]broken [D]dreams [A]
Where the [C]city [G]sleeps and [D]I'm the only one and I walk a[A]lone

# Chorus
[Em]I walk a[G]lone, I walk a[D]lone [A]
I walk a[Em]lone, I walk a [G] [D] [A]`,
  },
  {
    id: "sweet-home-alabama",
    title: "Sweet Home Alabama",
    artist: "Lynyrd Skynyrd",
    key: "D",
    genre: "Country",
    difficulty: "Beginner",
    capo: 0,
    tuning: "Standard",
    bpm: 99,
    year: 1974,
    rating: 4.85,
    plays: 743891,
    featured: true,
    content: `# Intro Riff
[D]  [Cadd9]  [G]   (repeat)

# Verse 1
[D]Big wheels keep on [Cadd9]turnin' [G]
[D]Carry me home to [Cadd9]see my [G]kin
[D]Singin' songs about the [Cadd9]Southland [G]
I miss [D]ol' 'Bama once [Cadd9]again, and I think it's a [G]sin

# Verse 2
Well, I [D]heard mister [Cadd9]Young sing about [G]her
Well, I [D]heard ole Neil [Cadd9]put her [G]down
Well, I [D]hope Neil [Cadd9]Young will re[G]member
A [D]Southern man don't [Cadd9]need him a[G]round, anyhow

# Chorus
Sweet [D]home [Cadd9]Ala[G]bama
Where the [D]skies are so [Cadd9]blue [G]
Sweet [D]home [Cadd9]Ala[G]bama
Lord, I'm [D]coming [Cadd9]home to [G]you`,
  },
  {
    id: "house-of-the-rising-sun",
    title: "House of the Rising Sun",
    artist: "Traditional",
    key: "Am",
    genre: "Folk",
    difficulty: "Beginner",
    capo: 0,
    tuning: "Standard",
    bpm: 75,
    year: 1964,
    rating: 4.7,
    plays: 489732,
    content: `# Verse 1
There [Am]is a [C]house in [D]New Or[F]leans
They [Am]call the [C]Rising [E]Sun
And it's [Am]been the [C]ruin of [D]many a poor [F]boy
And [Am]God, I [E]know I'm [Am]one

# Verse 2
My [Am]mother [C]was a [D]tailor [F]
She [Am]sewed my [C]new blue [E]jeans
My [Am]father [C]was a [D]gambling [F]man
Down in [Am]New Or[E]leans [Am]

# Verse 3
Now the [Am]only [C]thing a [D]gambler [F]needs
Is a [Am]suitcase [C]and a [E]trunk
And the [Am]only [C]time he's [D]satisfied [F]
Is when he's [Am]on a [E]drunk [Am]`,
  },
  {
    id: "knockin-on-heavens-door",
    title: "Knockin' on Heaven's Door",
    artist: "Bob Dylan",
    key: "G",
    genre: "Folk",
    difficulty: "Beginner",
    capo: 0,
    tuning: "Standard",
    bpm: 76,
    year: 1973,
    rating: 4.8,
    plays: 521789,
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
    id: "stand-by-me",
    title: "Stand By Me",
    artist: "Ben E. King",
    key: "A",
    genre: "Soul",
    difficulty: "Beginner",
    capo: 0,
    tuning: "Standard",
    bpm: 117,
    year: 1961,
    rating: 4.9,
    plays: 698432,
    featured: true,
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

const CHORD_TOKEN = /\[([^\]]+)\]/g;
function extractChords(content: string): string[] {
  const set = new Set<string>();
  let m: RegExpExecArray | null;
  CHORD_TOKEN.lastIndex = 0;
  while ((m = CHORD_TOKEN.exec(content)) !== null) {
    set.add(m[1]);
  }
  return Array.from(set);
}

export type SongSummary = Omit<SongRecord, "content"> & {
  content?: never;
};

export function toSummary(song: SongRecord): Omit<SongRecord, "content"> {
  const { content: _content, ...rest } = song;
  return rest;
}

export function toFullSong(song: SongRecord) {
  return { ...song, chords: extractChords(song.content) };
}

export function listGenres(): string[] {
  return Array.from(new Set(SONGS.map((s) => s.genre))).sort();
}

export function findSong(id: string): SongRecord | undefined {
  return SONGS.find((s) => s.id === id);
}
