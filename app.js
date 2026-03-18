
//lire les top10 music depuis l api et les afficher dirrectement dans le html
async function getTop(){

const url = "https://itunes.apple.com/us/rss/topsongs/limit=10/json";//l url de l api

const response = await fetch(url);

const data = await response.json();

const container = document.getElementById("liste");
console.log(data.feed.entry);
data.feed.entry.forEach((song,i)=>{

const title = song["im:name"].label;
const auteur = song["im:artist"].label;
const image = song["im:image"][2].label;
container.innerHTML += `
<div class="music">
<img src="${image}" alt="${title}">
<h3>${i+1}. ${title}</h3>
<h3> ${auteur}</h3>
</div>
`;

});

}
getTop();
