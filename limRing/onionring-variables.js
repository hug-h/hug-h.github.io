// onionring.js is made up of four files - onionring-widget.js, onionring-index.js, onionring-variables.js (this one!), and onionring.css
// it's licensed under the cooperative non-violent license (CNPL) v4+ (https://thufie.lain.haus/NPL.html)
// it was originally made by joey + mord of allium (蒜) house, last updated 2020-11-24

// === ONIONRING-VARIABLES ===
//this file contains the stuff you edit to set up your specific webring

//the full URLs of all the sites in the ring
var sites = [
'https://hug-h.github.io/',
'https://lmfao061.com/',
'https://ferrertyr.neocities.org/',
'https://paddydelany.com/5/',
//'https://doireann.neocities.org/',
'https://johnnymcmahon.neocities.org/',
'https://arwenduggan.neocities.org/',
'https://mobys.neocities.org/',
'https://michealkeating.xyz/about/',
'https://analiagoodman.neocities.org/',
'https://seanfreeney.neocities.org/',
'https://martiansubculture.neocities.org/',
'https://less-air.github.io/orkid/',
'https://hazelgardner.neocities.org/',
'https://baliboc.com/'
];

/*
soon 2 b members of the limring: 
    oliwia
    caimin
*/

//the name of the ring
var ringName = 'Limerick Adjacent Online Network Of WebUsers';

/* the unique ID of the widget. two things to note:
 1) make sure there are no spaces in it - use dashes or underscores if you must
 2) remember to change 'webringid' in the widget code you give out and all instances of '#webringid' in the css file to match this value!*/
var ringID = 'limring';

//should the widget include a link to an index page?
var useIndex = true;
//the full URL of the index page. if you're not using one, you don't have to specify anything here
var indexPage = 'https://lim3r.ing';

//should the widget include a random button?
var useRandom = true;
var indexShuffle = true;
