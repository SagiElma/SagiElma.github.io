// Films shown on the site, grouped by series, in priority order.
// films = full films that open in the player (with sound). vtt = English subtitle file.
// clips = short silent loops shown inline. status = small label next to the series name.
(function () {
  function f(id, title, topic, vtt) {
    var o = { title: title, topic: topic, src: 'assets/video/films/' + id + '.mp4', poster: 'assets/img/films/' + id + '.jpg' };
    if (vtt) o.vtt = 'assets/video/films/' + id + '.vtt';
    return o;
  }
  function c(id, title) { return { title: title, src: 'assets/video/clips/' + id + '.mp4', poster: 'assets/img/clips/' + id + '.jpg' }; }
  window.FILM_SERIES = [
    {
      name: 'Space Week',
      status: 'in production',
      note: '3D animated series · Hebrew · grades 4–6 · an observatory lifts off into the solar system',
      show: 1,
      films: [
        f('space-observatory-scene', 'The Observatory', 'Full scene with sound · English subtitles', true)
      ],
      clips: [
        c('space-exact-03-robot-encounter-film', 'Robot encounter'),
        c('space-sun', 'The Sun in the window'),
        c('space-exact-04-four-inner-planets-film', 'The inner planets'),
        c('space-earth', 'Earth in orbit'),
        c('space-exact-02-planet-at-the-window-film', 'At the window'),
        c('space-observatory', 'Inside the observatory'),
        c('space-exact-01-lamp-and-orbit-film', 'Lamp and orbit')
      ]
    },
    {
      name: 'Exodus',
      status: 'new · grades 7–9',
      note: 'The Courage to Choose · photoreal Bible series · English · a story told as a chain of choices',
      show: 4,
      films: [
        f('exodus-crossing', 'The Crossing', 'The sea parts · English, with subtitles', true),
        f('exodus-plagues', 'The Plagues', 'From the Nile to the darkness · English, with subtitles', true),
        f('ws-night-of-departure', 'The Night of Departure', 'What would you carry? · English, with subtitles', true),
        f('tanakh-shore-song', 'Song of the Sea', 'The shore celebration · original English song')
      ],
      clips: [
        c('tanakh-12-sea-parts', 'The sea parts'),
        c('tanakh-14-crossing-from-above', 'The crossing'),
        c('tanakh-16-waters-return', 'The waters return'),
        c('tanakh-11-outstretched-hand', 'The outstretched hand'),
        c('tanakh-05-river-turns-red', 'The river turns red'),
        c('tanakh-09-hail', 'Hail'),
        c('tanakh-10-locusts', 'Locusts'),
        c('tanakh-01-staff-to-serpent', 'Staff to serpent')
      ]
    },
    {
      name: 'BioMimicry JH',
      note: '20-film photoreal science series · Hebrew · a field researcher shows how nature solves engineering problems',
      show: 6,
      films: [
        f('ws-water-from-fog', 'Water from Fog', 'A desert beetle harvests fog · English subtitles', true),
        f('14-kingfisher-train', 'The Kingfisher and the Bullet Train', 'Quieter high-speed trains'),
        f('15-morpho-blue', 'Morpho Blue', 'Color without pigment'),
        f('34-gecko-grip', 'Gecko Grip', 'Dry adhesion'),
        f('32-whale-flippers', 'Whale Flippers', 'Better turbine blades'),
        f('39-insect-flight', 'Insect Flight', 'Miniature flying robots'),
        f('13-learning-from-nature', 'Learning from Nature', 'How engineers study nature'),
        f('27-riverbank-investigation', 'A Riverbank Investigation', 'Field journal 1'),
        f('28-burdock-fasteners', 'Burdock Fasteners', 'The idea behind hook-and-loop'),
        f('29-lotus-effect', 'The Lotus Effect', 'Self-cleaning surfaces'),
        f('30-invisible-air', 'Invisible Air', 'Field journal 2 · air and motion'),
        f('31-wings-and-lift', 'Wings and Lift', 'How a wing lifts'),
        f('33-stone-cabin', 'A Night in a Stone Cabin', 'Field journal 3'),
        f('35-spider-silk', 'Spider Silk', 'Light and strong'),
        f('36-mosquito-needle', 'The Mosquito Needle', 'Less painful needles'),
        f('37-wetlands-at-night', 'Wetlands at Night', 'Field journal 4 · sensing in the dark'),
        f('38-bat-echolocation', 'Bat Echolocation', 'Robots that hear their way'),
        f('16-termite-architecture', 'Termite Architecture', 'Passive cooling'),
        f('40-desert-fieldwork', 'Desert Fieldwork', 'Field journal 5 · heat and water'),
        f('42-locust-digging', 'Locust Digging', 'The limits of natural design')
      ]
    },
    {
      name: 'Brazil',
      status: 'in production',
      note: '2D animated series · English edition · a new boy finds his place at school, one word at a time',
      show: 1,
      films: [
        f('brazil-six-days', 'Six Days', 'Day 1 story film · English · work in progress')
      ],
      clips: [
        c('brazil-new-03-first-day', 'First day'),
        c('brazil-new-06-in-the-round', 'In the round'),
        c('brazil-new-04-the-toucan', 'The toucan'),
        c('brazil-new-08-sharing-a-turn', 'Sharing a turn'),
        c('brazil-new-09-the-catch', 'The catch'),
        c('brazil-new-10-golden-feather', 'The golden feather')
      ]
    },
    {
      name: 'Math Voyage',
      note: '3D animated math adventures · Hebrew · grade 4',
      show: 3,
      films: [
        f('ws-tower-lock', 'The Tower Lock', 'Order of operations · English subtitles', true),
        f('math-lights-in-the-fog', 'Lights in the Fog', 'Angles and turns · English subtitles', true),
        f('18-the-captains-die', "The Captain's Die", 'Probability and certainty')
      ]
    },
    {
      name: 'AI ethics',
      status: 'grades 7–9',
      note: 'Short films about choices online: what to share, what to trust, when to stop and think',
      show: 2,
      films: [
        f('ai-deepfake', 'The Deepfake', 'Would you forward it? · English subtitles', true),
        f('ai-whose-work', 'Whose Work Is It?', 'AI and schoolwork · English subtitles', true)
      ],
      clips: [
        c('03-ai-ethics', 'Digital trace'),
        c('teens-07-human-judgment', 'Human judgment'),
        c('ai-network', 'The network at night'),
        c('teens-09-the-message-travels', 'The message travels'),
        c('teens-08-choices-in-class', 'Choices in class'),
        c('teens-10-after-hours', 'After hours')
      ]
    },
    {
      name: 'Aliyot',
      note: 'Cinematic history series about the journeys to Israel · Hebrew · grades 3–6',
      show: 2,
      films: [
        f('aliyot-passage-by-sea', 'Passage by Sea', 'The night ships of 1947 · English subtitles', true),
        f('aliyot-growing-city', 'The Growing City', '1924 to 1929 · English subtitles', true)
      ],
      clips: [
        c('aliyot-departure', 'Departure'),
        c('05-migration', 'Moonlit crossing'),
        c('04-history', 'Harbor arrival')
      ]
    }
  ];
})();
