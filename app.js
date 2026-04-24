const data = [
  {id:"w1",name:"Viper",type:"pistol",damage:24,image:"https://via.placeholder.com/300x200?text=Viper"},
  {id:"w2",name:"Titan",type:"rifle",damage:45,image:"https://via.placeholder.com/300x200?text=Titan"},
  {id:"w3",name:"Echo",type:"smg",damage:18,image:"https://via.placeholder.com/300x200?text=Echo"}
];

const grid = document.getElementById('grid');
const search = document.getElementById('search');

function render(list){
  grid.innerHTML = list.map(it=>`
    <div class="card">
      <img src="${it.image}" alt="${it.name}" loading="lazy">
      <h3>${it.name}</h3>
      <p>Type: ${it.type} • Damage: ${it.damage}</p>
    </div>
  `).join('');
}

search.addEventListener('input', ()=> {
  const q = search.value.toLowerCase();
  render(data.filter(d=>d.name.toLowerCase().includes(q) || d.type.toLowerCase().includes(q)));
});

render(data);
