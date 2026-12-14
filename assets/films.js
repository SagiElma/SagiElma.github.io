// Films shown on the site, grouped by series. Each series shows its first `show` films; the rest open with "All N films".
// src = mp4 in assets/video/films, poster = jpg in assets/img/films.
(function () {
  function f(id, title, topic) {
    return { title: title, topic: topic, src: 'assets/video/films/' + id + '.mp4', poster: 'assets/img/films/' + id + '.jpg' };
  }
  window.FILM_SERIES = [
    {
      name: 'BioMimicry JH',
      note: '20-film photoreal science series · Hebrew · a field researcher shows how nature solves engineering problems',
      show: 6,
      films: [
        f('14-kingfisher-train', 'The Kingfisher and the Bullet Train', 'Quieter high-speed trains'),
        f('15-morpho-blue', 'Morpho Blue', 'Color without pigment'),
        f('34-gecko-grip', 'Gecko Grip', 'Dry adhesion'),
        f('32-whale-flippers', 'Whale Flippers', 'Better turbine blades'),
        f('41-harvesting-fog', 'Harvesting Fog', 'Water from the air'),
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
      name: 'Math Voyage',
      note: 'Animated math adventures · Hebrew · grade 4',
      show: 3,
      films: [
        f('25-lights-in-the-fog', 'Lights in the Fog', 'Angles and a lighthouse beam · silent cut'),
        f('17-tower-lock', 'The Tower Lock', 'Order of operations'),
        f('18-the-captains-die', "The Captain's Die", 'Probability and certainty')
      ]
    },
    {
      name: 'Brazil',
      note: 'Culture and geography series · Portuguese edition · an English edition is in production',
      show: 1,
      films: [
        f('27-river-villages', 'Indigenous Villages', 'Rainforest homes and canoe travel · silent cut')
      ]
    }
  ];
})();
