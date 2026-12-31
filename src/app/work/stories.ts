/** Project copy and presentation colours. Captures, public links and archive status live in portal/work. */
export type Story = {
  intro: string;
  colour: string;
  sections: { h: string; ps: string[] }[];
};

export const STORIES: Record<string, Story> = {
  anfield: {
    intro:
      "How much of the game can you see from fifteen rows back on the Kop? We built a 3D model of Anfield so you can take a seat and look around.",
    colour: "#711c29",
    sections: [
      {
        h: "Finding a seat",
        ps: [
          "We started with a dot for every seat. It looked great until you tried to pick one from a few hundred feet above Anfield.",
          "Now a whole section lights up as you move across the ground. Click once and the camera comes down to the rows. Pick a seat and it turns towards the pitch.",
        ],
      },
      {
        h: "The view from the Kop",
        ps: [
          "Try row 15 behind the goal. You can see the net just in front of you. Save that view, then head up to the Main Stand near halfway.",
          "Both pictures use the same zoom. Put them side by side and you can see just how much of the pitch opens up as you climb the stand.",
        ],
      },
      {
        h: "A night game",
        ps: [
          "We used street maps and photographs to build the area around the ground. Switch to Exterior and you can follow the lights along the streets as the camera circles the stands.",
          "This is an independent studio concept. We’ve modelled the seats, numbers and sightlines for the demo. Check Liverpool FC’s seating plan before booking.",
        ],
      },
    ],
  },
  monfa: {
    intro:
      "A website concept for Monfa Developments in Liverpool. Scroll through a kitchen extension, then see what a walk-in shower changes in a small bathroom.",
    colour: "#971f24",
    sections: [
      {
        h: "Start in the garden",
        ps: [
          "The first thing you see is the back of a terrace. Keep an eye on the old kitchen door as the foundations go in. It gives you a feel for how far the new room reaches into the garden.",
          "You can let the film run or take it a stage at a time. Tap to speed through the brickwork, then scroll back to see how the roof lantern went in.",
        ],
      },
      {
        h: "Through the doors",
        ps: [
          "We tried putting the kitchen on the far wall. From the garden you could see every cupboard, but there was hardly any room left for an island.",
          "Moving the green units to the left gave us somewhere to take the camera. It turns as you come through the doors, then follows the units along the wall. The island goes in last.",
        ],
      },
      {
        h: "Room for a shower",
        ps: [
          "Downstairs, the question was how much space you could add. In the bathroom we kept the walls where they were. Take out the bath and there’s room for a walk-in shower and a wider vanity.",
          "Open Before & after and drag the line across the room to see where the extra storage fits. The films and comparison use AI to illustrate the designs. The project gallery shows photographs of the team’s work.",
        ],
      },
    ],
  },
  "pete-fowler": {
    intro:
      "You might have met one of Pete Fowler’s characters on a record sleeve, on a toy shelf or halfway up a water tower. We made an unofficial fan site that takes you from his first landscapes to the world of Monsterism.",
    colour: "#242049",
    sections: [
      {
        h: "Down to the beach",
        ps: [
          "Pete used to sit on the beach with a pasty and paint the view. He’d look at the finished landscape and think it could do with a UFO.",
          "Press Play and the fog lifts over the Isles of Scilly. Just as Pete gets to the bit about the UFO, a tiny saucer crosses the horizon. Scroll or tap at any point to take over.",
        ],
      },
      {
        h: "It’s Gruff",
        ps: [
          "Pete kept drawing people with mobile phones. Gruff Rhys noticed, and phones became a theme on the next Super Furry Animals album, Guerrilla. Pick up the little phone on the page to read Gruff’s account.",
          "We put 23 sleeves in a record crate. Flick through them, pull one out for a closer look, then meet a few of the people who took those pictures home. Craig McCracken knew the sleeves and had Pete’s posters up in his office while he worked on Foster’s Home for Imaginary Friends.",
        ],
      },
      {
        h: "Off the shelf",
        ps: [
          "The first Monsterism figures take us to a London shop where two students, Mike and Katie from TADO, saw designer toys for the first time. Their story sits alongside the line-up that caught their eye.",
          "Pete talks about sound affecting the colours he uses. We gave that part of the site a keyboard. Every key plays a note, changes the colour of the page and brings up a different line from Pete.",
        ],
      },
      {
        h: "Back in Cardiff",
        ps: [
          "A crow fills the screen. Scroll along the hills and the picture starts to bend. As the camera pulls back, the edges meet around the water tower at Cardiff Central.",
          "From the platform you can wander through 24 works, catch up with Pete’s hand-drawn comic and have a go at drawing a monster yourself. We left a blank page for you.",
        ],
      },
    ],
  },
  "villa-sera": {
    intro:
      "We made up a house on Lake Como. Then we spent an unreasonable amount of time getting the camera through the front door.",
    colour: "#8f4a38",
    sections: [
      {
        h: "The long way in",
        ps: [
          "The quickest way to show someone the living room is to put a photo of it on the page. We wanted you to see where the room sits in the house, and how far it is from the sofa to the lake.",
          "So we drew a floor plan and built Villa Sera in Three.js. We gave the camera a route over the pool, through the glass doors and past the red sofa. We could move a window, change the speed of a turn and try it again in the browser.",
        ],
      },
      {
        h: "The first film looked familiar",
        ps: [
          "We sent a recording of the flight to an AI video model. What came back looked almost exactly like our rough 3D model. Even the mountains still looked like folded paper.",
          "The useful bit of that recording was the camera move. We kept it and made a separate set of images for the light, the timber, the plaster and the view outside. We gave HappyWan both sets of references.",
          "We finished the flight through the front door first. Its opening frame gave us a target for the construction sequence. Its last frame gave us the starting point for the rest of the house.",
        ],
      },
      {
        h: "Stay for the view",
        ps: [
          "The film above takes 21 seconds. In the tour you can sit in the kitchen for as long as you like. Each click plays the next stretch of film, and you can click again halfway through a move or go back a room.",
          "Head out through the bedroom onto the terrace. By the time you get there, the lights are coming on across the lake.",
        ],
      },
    ],
  },
  portugieser: {
    intro:
      "What sits beneath the dial of a mechanical watch? In this independent study of the IWC Portugieser Chronograph, you can take it apart with a scroll.",
    colour: "#102843",
    sections: [
      {
        h: "The first turn",
        ps: [
          "Watch the crown as the Portugieser turns. It disappears behind the case, comes back on the other side and settles beside three o’clock.",
          "We used front and back photographs to guide an AI-generated turn. The tricky bit was the last fraction of a second. The hands had to line up with the photograph before the first scroll carried you into the 3D model.",
        ],
      },
      {
        h: "Setting a ruby",
        ps: [
          "Halfway through, the camera follows a pair of tweezers down to a single ruby. Its job is to give a tiny pivot a smooth surface to turn against.",
          "Scroll a little further and the tips open. Wind back slowly and you can see just how little room there is between the tool and the surrounding metal.",
        ],
      },
      {
        h: "Inside the case",
        ps: [
          "The component index lets you isolate a part and turn it over. Try the balance wheel, then return to the watch to see where it fits.",
          "IWC lists 205 components in calibre 69355. We modelled those and another 55 exterior parts for this illustration. The layout and assembly sequence are our interpretation. We made this as a studio project, independently of IWC.",
        ],
      },
    ],
  },
  astro: {
    intro:
      "Pick the minute you were born. Somewhere in the world, the Sun was coming up. Elsewhere it was setting. Astro Ascendant lets you follow both lines around the world.",
    colour: "#413462",
    sections: [
      {
        h: "A sky you can stop",
        ps: [
          "Saturn turns in front of you, its moons moving at different speeds. Leave the page alone and another planet comes into view. Hit pause and you can take your time over the rings.",
          "Below the planets, a clock shows the sky today. Each symbol sits beside a name so you can learn to recognise Mars without having to look it up.",
        ],
      },
      {
        h: "One moment, two cities",
        ps: [
          "Open the travel map with the sample chart and search for Lisbon. At the instant Amelia was born in London, Cancer was rising there. In Lisbon it was Gemini.",
          "The planets haven’t moved. What’s changed is the horizon you’re looking across. We put the two charts side by side in words, so you can see what that difference means in astrology.",
        ],
      },
      {
        h: "Reading a line",
        ps: [
          "Choose Venus and look for DC, the line where Venus was setting. The reading explores what draws two people together. Switch to IC and the same planet prompts a question about the kind of home you’d enjoy sharing.",
          "Each of the 44 lines has a reading for a short visit and another for a longer stay. At a crossing you can read the two lines together.",
        ],
      },
    ],
  },
  momos: {
    intro:
      "A website concept for a family-run Nepalese kitchen above Lime Street. It starts with a single dumpling.",
    colour: "#a62b19",
    sections: [
      {
        h: "The way upstairs",
        ps: [
          "Stand outside 72 Lime Street and the first thing you see is a brewery. Look up one floor and you’ll spot Momo’s in red across the windows.",
          "That little detail shaped the page. The address sits right under the dumpling. Tap it and you’ll see the doorway, the room upstairs and a map. Walk through the bar to find the stairs.",
        ],
      },
      {
        h: "Folding a momo",
        ps: [
          "We built the wrapper in 3D, giving each fold a slightly different depth. Drag a finger across it and you can follow a pleat all the way up to the pinch at the top.",
          "Scroll and the pinch comes undone. Chilli, garlic and coriander tumble into the centre before the dough closes again. The bowl of jhol rises to meet it.",
        ],
      },
      {
        h: "What arrives at the table",
        ps: [
          "The opening dishes are illustrations. For the menu we wanted people to see what the kitchen actually serves. The restaurant’s own photographs show the shape of the plates, the dipping sauces and the glass of chiya.",
          "Tap the camera beside a dish to see a larger photo with the price. Open the ordering panel and the pictures change to takeaway bowls.",
        ],
      },
      {
        h: "Straight to lunch",
        ps: [
          "Someone on their way to the station may already know exactly what they want. The menu and ordering links stay within reach from the first screen.",
          "With reduced motion turned on, the page skips the folding sequence. On a phone without 3D support, a plate of momos takes its place.",
        ],
      },
    ],
  },
  offbeat: {
    intro:
      "A drum machine built for the browser. Take it apart with a scroll, put it back together and play it.",
    colour: "#923a1e",
    sections: [
      {
        h: "A sold-out drum machine",
        ps: [
          "Every shop we tried had sold out of the pocket drum machine we wanted.",
          "That gave us an idea for a studio project. How much of the fun of a little box with knobs and buttons could we get into a web page?",
        ],
      },
      {
        h: "From the case to the circuit board",
        ps: [
          "Scroll down and the pads lift clear of the case. Underneath, you can see the contacts on the circuit board. Keep going and the parts settle back into place, facing you.",
          "Those eight pads are ready to play. Tap one and it moves under your finger. On a laptop, two rows of keys let you play with both hands.",
        ],
      },
      {
        h: "Four ways to play one bass line",
        ps: [
          "The clip below plays the same bar four times. Listen to the bass. First it squelches, then it drops in pitch, bubbles back up and finally melts away.",
          "Offbeat makes those sounds in the browser. Open Studio, choose Acid test and try the Bass controls. You can change the sound of the whole line or give a single note a different voice.",
        ],
      },
      {
        h: "Take the beat with you",
        ps: [
          "On a phone, eight steps fit under your thumbs at a time. On a bigger screen you can see sixteen. Both give you the same 32 steps to work with.",
          "The browser remembers your patterns. When you’ve got something worth keeping, save a stereo WAV and drop it into a recording session.",
        ],
      },
    ],
  },
  ucl: {
    intro:
      "When a crew member clocks out on site, the office has the hours it needs for payroll. Both teams work from the same shift record.",
    colour: "#37596a",
    sections: [
      {
        h: "The Friday timesheets",
        ps: [
          "On Friday afternoons, someone at UCL had to piece the week back together. Hours were in spreadsheets, changes were in group chats and the photos from a vehicle check might still be on a driver’s phone.",
          "Even a simple question could mean another call to a busy crew. Where’s the van?",
        ],
      },
      {
        h: "One shift, two views",
        ps: [
          "The office still plans the week in its usual spreadsheet. Once the rota goes up, each crew member can see where they’re due on Monday. A driver can photograph a fault from the cab and attach it to the vehicle check there and then.",
          "Back at the office, the same shift appears alongside the rest of the fleet. Managers can see which vans are moving, which are parked and when each one last reported in. They can also look back over a journey.",
          "Hours and earnings build up as the day goes on. The person doing the shift and the person running payroll see the same figures.",
        ],
      },
      {
        h: "Ten hours on a battery",
        ps: [
          "Tracking a van for a ten-hour shift puts a lot of pressure on a phone battery. We made the app ease off when the van parks and pick up again when it moves.",
          "The crew tested the screens out on site, sometimes with gloves on. A button that looks perfectly reasonable at a desk can feel very small in a yard.",
        ],
      },
      {
        h: "Friday, revisited",
        ps: [
          "By the end of the week, the timesheets are already there. The office can export the figures for the accountant and find each vehicle check against the right van. That gave the team hours back every week.",
        ],
      },
    ],
  },
  "cm-taylor": {
    intro:
      "A home for Craig Taylor’s books, films and essays, with the feel of an art book and an editor he can run himself.",
    colour: "#596451",
    sections: [
      {
        h: "Beyond the bookshelf",
        ps: [
          "Craig is a novelist, screenwriter and filmmaker. The template he’d used for his first site had room for the books. His essays ended up at the foot of the page and his films had nowhere to go.",
          "He wanted the feeling of opening an art book. Quiet pages, with all the colour coming from the work itself.",
        ],
      },
      {
        h: "A different opening",
        ps: [
          "We made Craig’s own footage the front door. The site picks a film for each visit and plays it silently until the visitor turns the sound on. Moving between sections feels like turning a page.",
          "Each novel has a jacket cut from one of his paintings. The film pages bring together trailers, festival laurels and the stories behind the productions. New essays arrive straight from his newsletter.",
        ],
      },
      {
        h: "The author’s copy",
        ps: [
          "We built Craig an editor with a short manual in his own language. He can sign in, change a page and publish it himself.",
          "Two rounds of notes came back during the build. We turned each around the day it arrived and launched a few weeks after the brief. Craig has run the site ever since.",
        ],
      },
    ],
  },
  "spencer-lynch": {
    intro:
      "A showreel and booking site for Liverpool magician Spencer Lynch, designed around the small details of a deck of cards.",
    colour: "#775231",
    sections: [
      {
        h: "After the show",
        ps: [
          "The best time to book Spencer might be five minutes after seeing him perform. Someone at a wedding takes out their phone, looks him up and sends the link to a friend.",
          "That link led to a fifteen-year-old website. In the meantime Spencer had performed for Premier League clubs, appeared on television and worked with international brands.",
        ],
      },
      {
        h: "A deck of credentials",
        ps: [
          "We borrowed the black, cream and foiled gold of a playing card box. The showreel opens the site, then a deck of cards tells the story of the stadiums, boardrooms, charities and broadcasters he’s worked with.",
          "Move across a card and it tilts, catching the light along its edge. There are a few other tricks tucked away for anyone curious enough to look.",
        ],
      },
      {
        h: "From guest to booking",
        ps: [
          "The site had to work on older phones too, from the first frames of the film through to the booking form. Enquiries go straight to Spencer’s phone, so he can pick up the conversation after the show.",
        ],
      },
    ],
  },
  pensionable: {
    intro:
      "A product site that shows actuaries how Diorama turns a pension scheme’s paperwork into calculations they can check.",
    colour: "#435e87",
    sections: [
      {
        h: "A question of trust",
        ps: [
          "PensionAble turns months of work on a pension scheme into days. Our job was to explain how it works to the actuaries and scheme administrators who would have to trust the results.",
          "Speed was only part of the story. Someone responsible for a pension calculation needs to see where the answer came from.",
        ],
      },
      {
        h: "Show the working",
        ps: [
          "We put a set of sample calculations in the opening screen. Each row pairs a recognisable rule with a result and a check. It gives a visitor something concrete to look at before they book a demo.",
          "The rest of the site follows the documents through Diorama. A deed, notes and workbooks go in. The team gets a calculation engine and a scheme guide they can audit.",
        ],
      },
      {
        h: "The first conversations",
        ps: [
          "The first version went from brief to launch in a weekend. It gave the founders a link to send ahead of meetings and a way for scheme administrators to request a demonstration.",
        ],
      },
    ],
  },
  "we-speak-to-robots": {
    intro:
      "A nine-page site that walks a business owner through an AI audit, the work that follows and how the fees add up.",
    colour: "#26574d",
    sections: [
      {
        h: "Before the first call",
        ps: [
          "People coming to We Speak to Robots often knew they wanted help with AI. What they needed to know was where to start, who would do the work and how they’d know it had paid off.",
        ],
      },
      {
        h: "Following the money",
        ps: [
          "We laid out the route from a free consultation to an audit, then explained how a share of the savings becomes part of the fee. Visitors can meet the team and book straight into the calendar.",
          "A floating 3D graphic introduces the navy and mint palette. We documented the type, colour and layout choices so the team can carry them through to the next piece of work.",
        ],
      },
      {
        h: "On a mobile connection",
        ps: [
          "We tested the animation on a mid-range Android phone over 4G. That gave us a useful benchmark for how much movement we could keep while people were trying to read and book.",
        ],
      },
    ],
  },
  "jack-crump": {
    intro:
      "A personal photography experiment that started with a table of loose prints and a phone full of landscapes.",
    colour: "#635744",
    sections: [
      {
        h: "A table of prints",
        ps: [
          "I take photographs on my phone, mostly of landscapes and buildings. I wanted to recreate the pleasure of moving prints around a table and noticing two pictures that belong beside each other.",
        ],
      },
      {
        h: "A little drift",
        ps: [
          "I built a grid that drifts as you move and settles when you stop. Pick a picture and it fills the screen. The captions stay out of sight until you want them.",
          "The interesting part was the moment after you let go. Too much movement and you lose the photograph you came for. Too little and the table feels stuck.",
        ],
      },
      {
        h: "Back in the studio",
        ps: [
          "This portfolio became a place to try out motion ideas before using them on a client project. It’s much easier to judge the timing of a transition when you care about the picture at the other end.",
        ],
      },
    ],
  },
  "d-farquharson": {
    intro:
      "A portfolio of groundworks and construction across Perthshire and Fife, built for the moment someone recommends a contractor.",
    colour: "#34485d",
    sections: [
      {
        h: "After a recommendation",
        ps: [
          "Most jobs came through word of mouth. The next thing a homeowner did was search for the name. There was very little online to show them the scale or quality of the work.",
        ],
      },
      {
        h: "A site visit in pictures",
        ps: [
          "We organised the gallery around the jobs people ask about, from drainage and foundations to stonework and driveways. A homeowner can find a similar job, check the contractor’s accreditations and ask for a quote.",
          "The form gathers the details the team needs to start pricing a job and sends them straight to the office.",
        ],
      },
      {
        h: "Out in the field",
        ps: [
          "We kept the pages light enough to load on a phone in a field with patchy reception. The gallery grows as the team finishes new jobs.",
        ],
      },
    ],
  },
  "brickin-awesome": {
    intro:
      "A one-page website for a brickwork specialist covering Wrexham and North Wales.",
    colour: "#91492f",
    sections: [
      {
        h: "Fifteen years of brickwork",
        ps: [
          "The team had spent fifteen years repointing walls, repairing chimneys and building across North Wales. A homeowner looking them up online had very little to go on.",
        ],
      },
      {
        h: "Will they come to us?",
        ps: [
          "We put the two things a homeowner needs first high on the page. Can they do this particular repair? Do they cover our town?",
          "The rest of the page shows the team’s experience and gives visitors a direct way to get in touch. We designed it around the phone someone might be holding as they stand outside looking at the wall.",
        ],
      },
    ],
  },
  "blue-shed": {
    intro:
      "A single page that introduces a coaching practice to prospective clients across three continents.",
    colour: "#50647c",
    sections: [
      {
        h: "An introduction by email",
        ps: [
          "The Blue Shed Group grew through personal recommendations. The coaches wanted a link they could pass on with each introduction, wherever in the world the next conversation happened.",
        ],
      },
      {
        h: "Making the first call count",
        ps: [
          "We put the programmes, the coaches’ approach and the experiences of past clients together on one page. Visitors can choose a time straight from the diary. By the time they meet, both sides can get into what the client wants to work on.",
        ],
      },
    ],
  },
  "waterloo-abc": {
    intro:
      "A guide to a Liverpool boxing club for anyone about to walk through the gym doors for the first time.",
    colour: "#31445c",
    sections: [
      {
        h: "The first session",
        ps: [
          "A parent looking for a children’s class and a boxer preparing for competition need different sessions. Both want to know when to turn up, what it costs and who will be there.",
        ],
      },
      {
        h: "Inside the gym",
        ps: [
          "We brought the weekly timetable, classes and coaches together on one page. Photos from the gym and reviews from members give newcomers a feel for the room. The map and address get them to the door.",
        ],
      },
    ],
  },
  lemovals: {
    intro:
      "A scroll-driven film and a short quote form for a removals team on the Sefton coast.",
    colour: "#415976",
    sections: [
      {
        h: "Beyond the Facebook page",
        ps: [
          "Lemovals had good reviews and a full diary. Their online presence came down to a phone number on Facebook. They wanted people comparing removal firms to be able to see the pricing and ask for a quote online.",
        ],
      },
      {
        h: "Moving day",
        ps: [
          "The opening film follows a move as you scroll. From there each of the four services has its own page, and the quote form asks the five questions the team needs to price a job.",
          "We also gave the areas they cover their own pages, so someone looking for a move in Formby can go straight to the local service.",
        ],
      },
      {
        h: "A film that travels",
        ps: [
          "We rebuilt the scroll sequence three times, testing on an inexpensive phone with mobile data until the film kept pace with a thumb.",
        ],
      },
    ],
  },
};
