// [Fieldnotes ID, deck ID, deck headword]. Each pair was checked for the same sense.
// Different senses such as a capital city and financial capital stay independent.
// Read through the original stores. Never write synthetic attempts into another deck.
window.WordCredit=(()=>{
 const fieldKey='fieldnotes-history-v1'
 const decks={
  gre500_v1:{label:"GRE I",pairs:[
   [170,26,"anachronism"],
   [211,70,"cartography"],
   [78,199,"hegemony"],
   [353,308,"monastic"],
   [195,322,"numismatics"],
   [346,473,"venerate"]
  ]},
  gre2_v1:{label:"GRE II",pairs:[
   [319,68,"belligerent"],
   [224,136,"consensus"],
   [238,253,"empirical"],
   [350,488,"secular"],
   [432,521,"subjugate"],
   [234,523,"substantiate"]
  ]},
  gre3_v1:{label:"GRE III",pairs:[
   [274,77,"decipher"],
   [294,83,"depose"],
   [377,90,"disperse"],
   [378,176,"marginalize"],
   [110,187,"mutiny"],
   [343,250,"schism"]
  ]},
  ielts_vocab_v1:{label:"IELTS",pairs:[
   [444,0,"excavate"],
   [40,1,"artefact"],
   [166,3,"antiquity"],
   [240,4,"civilisation"],
   [497,5,"prehistoric"],
   [0,7,"stratigraphy"],
   [356,9,"settlement"],
   [396,10,"caravan"],
   [279,12,"maritime"],
   [24,16,"manuscript"],
   [32,17,"inscription"],
   [60,18,"dynasty"],
   [61,19,"empire"],
   [120,23,"citadel"],
   [249,25,"tomb"],
   [450,26,"pottery"],
   [152,30,"migration"],
   [381,31,"nomadic"],
   [405,33,"agrarian"],
   [383,34,"indigenous"],
   [434,35,"colonial"],
   [167,36,"renaissance"],
   [154,38,"industrialisation"],
   [181,40,"restoration"],
   [28,41,"provenance"],
   [160,42,"chronology"],
   [23,43,"archive"],
   [323,47,"ritual"],
   [477,48,"ancestor"],
   [476,50,"fossil"],
   [468,54,"masonry"],
   [126,55,"aqueduct"],
   [329,56,"relic"],
   [30,66,"bias"],
   [290,103,"autonomy"],
   [478,116,"species"],
   [486,133,"foraging"],
   [479,152,"extinction"],
   [475,161,"evolution"],
   [480,205,"adaptation"],
   [455,241,"alloy"],
   [86,255,"calibration"],
   [366,271,"epidemic"],
   [297,281,"hereditary"],
   [153,300,"urbanisation"],
   [397,315,"entrepot"],
   [470,329,"drainage"],
   [146,342,"monopoly"],
   [392,363,"revenue"],
   [466,394,"facade"],
   [464,395,"vault"],
   [465,396,"dome"],
   [259,397,"mosaic"],
   [260,398,"fresco"],
   [148,406,"patronage"],
   [221,414,"narrative"],
   [197,416,"iconography"],
   [51,417,"patina"],
   [222,435,"interpretation"],
   [223,441,"hypothesis"],
   [173,444,"causation"],
   [140,462,"agriculture"],
   [385,464,"irrigation"],
   [386,470,"harvest"],
   [194,481,"epigraphy"],
   [64,482,"sovereignty"],
   [494,500,"neolithic"],
   [492,501,"palaeolithic"],
   [266,505,"obelisk"],
   [133,506,"stele"],
   [262,507,"cuneiform"],
   [263,508,"hieroglyph"],
   [243,509,"papyrus"],
   [244,511,"scroll"],
   [261,512,"codex"],
   [44,513,"amphora"],
   [47,514,"kiln"],
   [487,515,"hearth"],
   [53,516,"flint"],
   [52,517,"obsidian"],
   [454,519,"pigment"],
   [388,522,"granary"],
   [137,523,"necropolis"],
   [265,525,"sarcophagus"],
   [121,528,"rampart"],
   [122,529,"moat"],
   [127,533,"cistern"],
   [147,534,"guild"],
   [33,535,"charter"],
   [149,537,"serfdom"],
   [76,538,"vassal"],
   [75,539,"tribute"]
  ]}
 }
 function read(key){
  try{return JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{return {}}
 }
 function forDeck(key){
   const history=read(fieldKey)
   const ids=new Set()
   if(history.version===2)for(const [field,id] of decks[key]?.pairs||[]){
     if(history.stats?.[field]?.done===true)ids.add(id)
   }
   return ids
 }
 function forField(){
   const ids=new Map()
   for(const [key,deck] of Object.entries(decks)){
     const stats=read(key).stats||{}
     for(const [field,id] of deck.pairs){
       if(stats[id]?.known===true||stats[id]?.mastered===true)ids.set(field,deck.label)
     }
   }
   return ids
 }
 return {forDeck,forField,fieldKey,decks}
})()
