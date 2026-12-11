const doramas = [
 {title:"Pousando no Amor",country:"Coreia do Sul",year:"2019",episodes:"16 episódios",genres:["Romance","Comédia"],colors:["#5b7e8e","#bd637a"],synopsis:"Uma empresária sul-coreana sofre um acidente de parapente e acaba atravessando a fronteira para a Coreia do Norte. Lá, conhece um oficial que decide ajudá-la a encontrar um caminho de volta para casa."},
 {title:"Pretendente Surpresa",country:"Coreia do Sul",year:"2022",episodes:"12 episódios",genres:["Romance","Comédia"],colors:["#9d536c","#e6a16e"],synopsis:"Ao aceitar um encontro às cegas no lugar de uma amiga, uma jovem descobre que seu pretendente é justamente o presidente da empresa onde trabalha. Uma comédia romântica cheia de confusões."},
 {title:"Uma Advogada Extraordinária",country:"Coreia do Sul",year:"2022",episodes:"16 episódios",genres:["Drama","Romance"],colors:["#438c88","#b6b87b"],synopsis:"Uma jovem advogada brilhante começa a trabalhar em um grande escritório e enfrenta desafios profissionais, novas amizades e situações que ampliam sua visão sobre o mundo."},
 {title:"A Lição",country:"Coreia do Sul",year:"2022",episodes:"16 episódios",genres:["Suspense","Drama"],colors:["#34394d","#9a5364"],synopsis:"Anos depois de sofrer violência na escola, uma mulher coloca em prática um plano cuidadosamente preparado para confrontar as pessoas responsáveis pelo seu sofrimento."},
 {title:"Alquimia das Almas",country:"Coreia do Sul",year:"2022",episodes:"30 episódios",genres:["Fantasia","Romance"],colors:["#384e79","#9b6c9b"],synopsis:"Em um mundo fictício onde a magia pode alterar destinos, uma poderosa feiticeira acaba presa em um corpo inesperado e cruza o caminho de um jovem de uma família importante."},
 {title:"Goblin",country:"Coreia do Sul",year:"2016",episodes:"16 episódios",genres:["Fantasia","Romance"],colors:["#42566e","#b38a63"],synopsis:"Um ser imortal procura a pessoa capaz de encerrar sua longa existência. Sua rotina muda quando conhece uma jovem que parece estar ligada ao seu destino."},
 {title:"Alice in Borderland",country:"Japão",year:"2020",episodes:"16 episódios",genres:["Suspense","Ação"],colors:["#334c50","#9d4c54"],synopsis:"Um jovem apaixonado por jogos e seus amigos são transportados para uma versão misteriosa e vazia de Tóquio, onde precisam participar de desafios para continuar vivos."},
 {title:"First Love",country:"Japão",year:"2022",episodes:"9 episódios",genres:["Romance","Drama"],colors:["#6c7e9b","#c68c91"],synopsis:"Duas pessoas que viveram um amor marcante na juventude se reencontram muitos anos depois, enquanto lembranças e escolhas do passado voltam à tona."},
 {title:"Amor entre Fada e Demônio",country:"China",year:"2022",episodes:"36 episódios",genres:["Fantasia","Romance"],colors:["#68558c","#cf8c9e"],synopsis:"O encontro inesperado entre uma fada de personalidade gentil e um poderoso ser de outro reino provoca uma ligação que pode mudar o equilíbrio entre seus mundos."},
 {title:"Hidden Love",country:"China",year:"2023",episodes:"25 episódios",genres:["Romance","Drama"],colors:["#bd806f","#e5bd9c"],synopsis:"Uma jovem guarda sentimentos por muito tempo e, ao crescer, começa a enxergar o amor e seus próprios sonhos de uma nova maneira."},
 {title:"F4 Thailand",country:"Tailândia",year:"2021",episodes:"16 episódios",genres:["Romance","Drama"],colors:["#5b648a","#c58a70"],synopsis:"Uma estudante comum entra em conflito com um grupo de rapazes muito populares e ricos. Entre diferenças sociais, amizades e sentimentos, todos precisam amadurecer."},
 {title:"Bad Buddy",country:"Tailândia",year:"2021",episodes:"12 episódios",genres:["Romance","Comédia"],colors:["#477c83","#d38a75"],synopsis:"Dois jovens de famílias rivais desenvolvem uma amizade inesperada. A relação desafia antigas disputas e muda a forma como eles enxergam o mundo ao redor."}
];
const grid=document.querySelector("#grid"), search=document.querySelector("#search"), country=document.querySelector("#country"), genre=document.querySelector("#genre");
let chip="Todos";
function render(){
 const q=search.value.trim().toLocaleLowerCase("pt-BR");
 const list=doramas.filter(d=>(country.value==="Todos"||d.country===country.value)&&(genre.value==="Todos"||d.genres.includes(genre.value))&&(chip==="Todos"||d.genres.includes(chip))&&[d.title,d.country,d.year,...d.genres].join(" ").toLocaleLowerCase("pt-BR").includes(q));
 grid.innerHTML=list.map(d=>{const i=doramas.indexOf(d);return `<article class="card"><div class="poster" style="--a:${d.colors[0]};--b:${d.colors[1]}"><span class="poster-country">${d.country}</span><span class="poster-title">${d.title}</span></div><div class="card-body"><span class="card-meta">${d.genres.join(" • ")}</span><h3>${d.title}</h3><p>${d.synopsis.slice(0,100)}...</p><button class="more" data-id="${i}">Ver detalhes →</button></div></article>`}).join("");
 document.querySelector("#count").textContent=`${list.length} títulos`;
 document.querySelector("#empty").hidden=list.length>0;
 document.querySelectorAll(".more").forEach(b=>b.addEventListener("click",()=>openDetails(doramas[Number(b.dataset.id)])));
}
function openDetails(d){
 document.querySelector("#modalMeta").textContent=d.genres.join(" • ");
 document.querySelector("#modalTitle").textContent=d.title;
 document.querySelector("#modalSynopsis").textContent=d.synopsis;
 document.querySelector("#modalCountry").textContent=d.country;
 document.querySelector("#modalYear").textContent=d.year;
 document.querySelector("#modalEpisodes").textContent=d.episodes;
 document.querySelector("#modalPosterTitle").textContent=d.title;
 document.querySelector("#modalPoster").style.background=`linear-gradient(120deg,${d.colors[0]},${d.colors[1]})`;
 document.querySelector("#watchLink").href="https://www.justwatch.com/br/busca?q="+encodeURIComponent(d.title);
 document.querySelector("#details").showModal();
}
search.addEventListener("input",render);country.addEventListener("change",render);genre.addEventListener("change",render);
document.querySelectorAll(".chip").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".chip").forEach(x=>x.classList.remove("active"));b.classList.add("active");chip=b.dataset.chip;genre.value="Todos";render()}));
document.querySelector("#close").addEventListener("click",()=>document.querySelector("#details").close());
document.querySelector("#details").addEventListener("click",e=>{if(e.target.id==="details")e.target.close()});
render();