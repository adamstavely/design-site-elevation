/**
 * The 30 laws of UX, in our own words: what each one is, a picture of it, how
 * to use it, and the research it comes from. Each law has:
 *   see, scene     its card: a line of text, and a drawing (laws/draw.js)
 *   key            the three key points
 *   page           an example screen (`parts`) and the notes for its pins
 *   use, dont, do  how to use it, and an example of each side (`limits` renames
 *                  that section when it's about where the law stops working)
 *   why            paragraphs: [1] is the first of its `sources`
 *   related        ids of three other laws
 * Jon Yablonski's Laws of UX (lawsofux.com) names and collects them. Link to
 * it, but don't copy its text: its license doesn't allow changed copies.
 */
import act from './laws/act.js';
import decide from './laws/decide.js';
import expect from './laws/expect.js';
import remember from './laws/remember.js';
import see from './laws/see.js';

const checked = '2026-12-30';
const paper = (title, publisher, doi) => ({ title, publisher, url: `https://doi.org/${doi}`, use: 'Referenced', checked });
const site = (title, publisher, url) => ({ title, publisher, url, use: 'Referenced', checked });
const nng = (title, path) => site(title, 'Nielsen Norman Group', `https://www.nngroup.com/${path}/`);

/** The research behind the laws. Check the link again, and `checked`, when you edit a law that cites it */
const SOURCES = {
  kurosu: paper('Apparent usability vs. inherent usability', 'Masaaki Kurosu and Kaori Kashimura, 1995', '10.1145/223355.223680'),
  nnAesthetic: nng('The Aesthetic-Usability Effect', 'articles/aesthetic-usability-effect'),
  palmer92: paper('Common region: A new principle of perceptual grouping', 'Stephen Palmer, Cognitive Psychology, 1992', '10.1016/0010-0285(92)90014-S'),
  nnRegion: nng('The Principle of Common Region: Containers Create Groupings', 'articles/common-region'),
  wertheimer: paper('Untersuchungen zur Lehre von der Gestalt. II', 'Max Wertheimer, Psychologische Forschung, 1923 (in German)', '10.1007/BF00410640'),
  wertheimerEn: site('Laws of Organization in Perceptual Forms', 'Max Wertheimer, 1923. Classics in the History of Psychology', 'https://psychclassics.yorku.ca/Wertheimer/Forms/forms.htm'),
  nnProximity: nng('Proximity Principle in Visual Design', 'articles/gestalt-proximity'),
  nnSimilarity: nng('Similarity Principle in Visual Design', 'articles/gestalt-similarity'),
  wagemans: paper('A century of Gestalt psychology in visual perception: I. Perceptual grouping and figure–ground organization', 'Johan Wagemans and others, Psychological Bulletin, 2012', '10.1037/a0029333'),
  palmerRock: paper('Rethinking perceptual organization: The role of uniform connectedness', 'Stephen Palmer and Irvin Rock, Psychonomic Bulletin & Review, 1994', '10.3758/BF03200760'),
  simons: paper('Gorillas in Our Midst: Sustained Inattentional Blindness for Dynamic Events', 'Daniel Simons and Christopher Chabris, Perception, 1999', '10.1068/p281059'),
  nnBanner: nng('Banner Blindness Revisited: Users Dodge Ads on Mobile and Desktop', 'articles/banner-blindness-old-and-new-findings'),
  restorff: paper('Über die Wirkung von Bereichsbildungen im Spurenfeld', 'Hedwig von Restorff, Psychologische Forschung, 1933 (in German)', '10.1007/BF02409636'),
  hunt: paper('The subtlety of distinctiveness: What von Restorff really did', 'R. Reed Hunt, Psychonomic Bulletin & Review, 1995', '10.3758/BF03214414'),
  iyengar: paper('When choice is demotivating: Can one desire too much of a good thing?', 'Sheena Iyengar and Mark Lepper, Journal of Personality and Social Psychology, 2000', '10.1037/0022-3514.79.6.995'),
  scheibehenne: paper('Can There Ever Be Too Many Options? A Meta-Analytic Review of Choice Overload', 'Benjamin Scheibehenne and others, Journal of Consumer Research, 2010', '10.1086/651235'),
  hick: paper('On the Rate of Gain of Information', 'William Hick, Quarterly Journal of Experimental Psychology, 1952', '10.1080/17470215208416600'),
  hyman: paper('Stimulus information as a determinant of reaction time', 'Ray Hyman, Journal of Experimental Psychology, 1953', '10.1037/h0056940'),
  tversky: paper('Judgment under Uncertainty: Heuristics and Biases', 'Amos Tversky and Daniel Kahneman, Science, 1974', '10.1126/science.185.4157.1124'),
  plato: site('Simplicity', 'Stanford Encyclopedia of Philosophy', 'https://plato.stanford.edu/entries/simplicity/'),
  nnPareto: nng('Prioritize Quantitative Data with the Pareto Principle', 'articles/pareto-principle'),
  miller: paper('The magical number seven, plus or minus two: Some limits on our capacity for processing information', 'George Miller, Psychological Review, 1956', '10.1037/h0043158'),
  nnChunking: nng('How Chunking Helps Content Processing', 'articles/chunking'),
  sweller: paper('Cognitive Load During Problem Solving: Effects on Learning', 'John Sweller, Cognitive Science, 1988', '10.1207/s15516709cog1202_4'),
  nnLoad: nng('Minimize Cognitive Load to Maximize Usability', 'articles/minimize-cognitive-load'),
  cowan: paper('The magical number 4 in short-term memory: A reconsideration of mental storage capacity', 'Nelson Cowan, Behavioral and Brain Sciences, 2001', '10.1017/S0140525X01003922'),
  baddeley: paper('Working Memory', 'Alan Baddeley and Graham Hitch, Psychology of Learning and Motivation, 1974', '10.1016/S0079-7421(08)60452-1'),
  nnMemory: nng('Working Memory and External Memory', 'articles/working-memory-external-memory'),
  murdock: paper('The serial position effect of free recall', 'Bennet Murdock, Journal of Experimental Psychology, 1962', '10.1037/h0045106'),
  zeigarnik: paper('Das Behalten erledigter und unerledigter Handlungen', 'Bluma Zeigarnik, Psychologische Forschung, 1927 (in German)', '10.1007/BF02409755'),
  ghibellini: paper('Interruption, recall and resumption: a meta-analysis of the Zeigarnik and Ovsiankina effects', 'Romain Ghibellini and Beat Meier, Humanities and Social Sciences Communications, 2025', '10.1057/s41599-025-05000-w'),
  kahneman: paper('When More Pain Is Preferred to Less: Adding a Better End', 'Daniel Kahneman and others, Psychological Science, 1993', '10.1111/j.1467-9280.1993.tb00589.x'),
  nnPeak: nng('The Peak–End Rule: How Impressions Become Memories', 'articles/peak-end-rule'),
  doherty: site('The Economic Value of Rapid Response Time', 'Walter Doherty and Ahrvind Thadani, IBM, 1982. Copied by Jim Elliott', 'https://jlelliotton.blogspot.com/p/the-economic-value-of-rapid-response.html'),
  nnTimes: nng('Response Time Limits', 'articles/response-times-3-important-limits'),
  fitts: paper('The information capacity of the human motor system in controlling the amplitude of movement', 'Paul Fitts, Journal of Experimental Psychology, 1954', '10.1037/h0055392'),
  nnFitts: nng('Fitts’s Law and Its Applications in UX', 'articles/fitts-law'),
  nakamura: paper('The Concept of Flow', 'Jeanne Nakamura and Mihaly Csikszentmihalyi, 2014', '10.1007/978-94-017-9088-8_16'),
  mark: paper('The cost of interrupted work: More speed and stress', 'Gloria Mark and others, CHI 2008', '10.1145/1357054.1357072'),
  kivetz: paper('The Goal-Gradient Hypothesis Resurrected: Purchase Acceleration, Illusionary Goal Progress, and Customer Retention', 'Ran Kivetz and others, Journal of Marketing Research, 2006', '10.1509/jmkr.43.1.39'),
  parkinsonBook: site('Parkinson’s Law', 'C. Northcote Parkinson, The Economist, 1955', 'https://www.economist.com/news/1955/11/19/parkinsons-law'),
  nnJakob: nng('Jakob’s Law of Internet User Experience', 'videos/jakobs-law-internet-ux'),
  nnEnd: nng('End of Web Design', 'articles/end-of-web-design'),
  nnMental: nng('Mental Models and User Experience Design', 'articles/mental-models'),
  nnParadox: nng('Paradox of the Active User', 'articles/paradox-of-the-active-user'),
  rfc761: site('RFC 761: DoD Standard Transmission Control Protocol', 'RFC Editor, 1980', 'https://www.rfc-editor.org/rfc/rfc761'),
  rfc9413: site('RFC 9413: Maintaining Robust Protocols', 'RFC Editor, 2023', 'https://www.rfc-editor.org/rfc/rfc9413'),
  tesler: site('The Law of Conservation of Complexity', 'Larry Tesler', 'https://www.nomodes.com/larry-tesler-consulting/complexity-law'),
};

/** Laws of UX by Jon Yablonski: the collection as a whole */
export const COLLECTION = { title: 'Laws of UX', publisher: 'Jon Yablonski', url: 'https://lawsofux.com/', use: 'Names the laws', checked };

/** The five groups on the Laws of UX page. `short` is the name on its filter */
export const lawGroups = [
  { id: 'see', short: 'See', title: 'How people see a page', laws: see },
  { id: 'decide', short: 'Decide', title: 'How people choose', laws: decide },
  { id: 'remember', short: 'Remember', title: 'What sticks', laws: remember },
  { id: 'act', short: 'Act', title: 'How people move and wait', laws: act },
  { id: 'expect', short: 'Expect', title: 'What people bring with them', laws: expect },
].map((group) => ({
  ...group,
  laws: group.laws.map((law) => ({
    ...law,
    group: group.id,
    groupName: group.short,
    scene: law.scene.flat(),
    sources: [...law.sources.map((id) => SOURCES[id]), { ...COLLECTION, title: `${law.name}, in Laws of UX`, url: `https://lawsofux.com/${law.spot.replace('laws/', '').replace('pragnanz', 'pr%C3%A4gnanz').replace('fitts-law', 'fittss-law')}/`, use: 'Named and collected' }],
  })),
}));

/** Every law, in the order the Laws of UX page lists them */
export const lawsOfUX = lawGroups.flatMap((group) => group.laws);

export const lawsOfUXData = Object.fromEntries(lawsOfUX.map((law) => [law.id, law]));
