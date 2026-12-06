/* 章の一覧。words は各 data/chN.js の W() で追加される */
const CHAPTERS=[
 {id:1,title:"単語問題で狙われる動詞",pos:"動",words:[]},
 {id:2,title:"単語問題で狙われる名詞",pos:"名",words:[]},
 {id:3,title:"単語問題で狙われるその他の単語",pos:"形",words:[]},
 {id:4,title:"熟語問題で狙われる表現",pos:"熟",words:[]},
 {id:5,title:"読解問題で狙われる動詞",pos:"動",words:[]},
 {id:6,title:"読解問題で狙われる名詞",pos:"名",words:[]},
 {id:7,title:"読解問題で狙われるその他の単語",pos:"",words:[]}
];
function W(id,arr){CHAPTERS.find(c=>c.id===id).words.push(...arr);}
