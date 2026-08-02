const categories = [
  ['Business','▦'],['Restaurant','♨'],['E-commerce','🛒'],['Portfolio','◈'],
  ['Healthcare','✚'],['Real Estate','⌂'],['Education','▤'],['Travel','✈']
];

const projects = [
  {title:'Flavoria Restaurant Website',category:'Restaurant',price:59,tech:['Next.js','Tailwind'],seller:'Adeel',rating:'4.9',sales:84,badge:'Popular',type:'popular premium',image:'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80',description:'Elegant restaurant website with menu, booking and admin-ready pages.'},
  {title:'Nexa Corporate Agency',category:'Business',price:49,tech:['React','Vite'],seller:'Sara',rating:'4.8',sales:61,badge:'Trending',type:'popular',image:'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80',description:'Modern agency website designed for services, teams and lead generation.'},
  {title:'Medica Clinic & Hospital',category:'Healthcare',price:69,tech:['Next.js','Firebase'],seller:'Hamza',rating:'5.0',sales:38,badge:'New',type:'new premium',image:'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80',description:'Healthcare website with doctor profiles, booking flow and services.'},
  {title:'Cartify E-commerce Store',category:'E-commerce',price:89,tech:['React','Node.js'],seller:'Mina',rating:'4.9',sales:102,badge:'Best Seller',type:'popular premium',image:'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80',description:'Full responsive storefront UI with product, cart and checkout screens.'},
  {title:'EstatePro Property Portal',category:'Real Estate',price:75,tech:['Next.js','MongoDB'],seller:'Usman',rating:'4.7',sales:29,badge:'New',type:'new premium',image:'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80',description:'Property marketplace with listings, agents and enquiry forms.'},
  {title:'Aria Creative Portfolio',category:'Portfolio',price:29,tech:['HTML','CSS','JS'],seller:'Areeba',rating:'4.8',sales:47,badge:'Fresh',type:'new',image:'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=900&q=80',description:'Minimal portfolio for designers, developers and creative professionals.'},
  {title:'Learnly Course Platform',category:'Education',price:64,tech:['React','Firebase'],seller:'Bilal',rating:'4.6',sales:35,badge:'Popular',type:'popular',image:'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80',description:'Course marketplace UI with lessons, instructors and student dashboard.'},
  {title:'TripGo Travel Landing',category:'Travel',price:39,tech:['Next.js','Tailwind'],seller:'Noor',rating:'4.9',sales:52,badge:'Trending',type:'popular new',image:'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80',description:'Bright travel booking landing page with destinations and packages.'}
];

let selectedCategory = 'All';
let selectedFilter = 'all';

const categoryGrid = document.getElementById('categoryGrid');
const projectGrid = document.getElementById('projectGrid');
const marketSearch = document.getElementById('marketSearch');
const emptyState = document.getElementById('emptyState');

function renderCategories(){
  categoryGrid.innerHTML = categories.map(([name,icon]) => `<button class="category-card" data-category="${name}"><span>${icon}</span><strong>${name}</strong></button>`).join('');
  document.querySelectorAll('.category-card').forEach(button => button.addEventListener('click', () => {
    const wasActive = button.classList.contains('active');
    document.querySelectorAll('.category-card').forEach(item => item.classList.remove('active'));
    selectedCategory = wasActive ? 'All' : button.dataset.category;
    if(!wasActive) button.classList.add('active');
    document.getElementById('marketplace').scrollIntoView({behavior:'smooth'});
    renderProjects();
  }));
}

function projectCard(project){
  const initials = project.seller.slice(0,1).toUpperCase();
  return `<article class="project-card">
    <div class="project-cover" style="background-image:url('${project.image}')">
      <div class="project-badges"><span>${project.badge}</span><span>Live Preview</span></div>
    </div>
    <div class="project-body">
      <div class="project-meta"><div class="seller"><span class="avatar">${initials}</span><span>${project.seller}</span></div><span>${project.rating} ★ · ${project.sales} sales</span></div>
      <h3>${project.title}</h3><p>${project.description}</p>
      <div class="tech-list">${project.tech.map(item=>`<span>${item}</span>`).join('')}</div>
    </div>
    <div class="project-footer"><div><small>From</small><strong>$${project.price}</strong></div><div class="project-actions"><button onclick="previewProject('${project.title}')">Preview</button><button onclick="buyProject('${project.title}')">Details</button></div></div>
  </article>`;
}

function renderProjects(){
  const query = marketSearch.value.trim().toLowerCase();
  const list = projects.filter(project => {
    const matchCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchFilter = selectedFilter === 'all' || project.type.includes(selectedFilter);
    const text = `${project.title} ${project.category} ${project.tech.join(' ')} ${project.description}`.toLowerCase();
    return matchCategory && matchFilter && text.includes(query);
  });
  projectGrid.innerHTML = list.map(projectCard).join('');
  emptyState.classList.toggle('hidden', list.length > 0);
}

function showToast(message){
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(()=>toast.classList.add('hidden'),2800);
}

window.previewProject = title => showToast(`Opening live preview for ${title} (demo action).`);
window.buyProject = title => showToast(`${title} details page will be connected in the full version.`);

renderCategories();
renderProjects();
marketSearch.addEventListener('input', renderProjects);

document.querySelectorAll('#filterTabs button').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('#filterTabs button').forEach(item => item.classList.remove('active'));
  button.classList.add('active'); selectedFilter = button.dataset.filter; renderProjects();
}));

document.getElementById('heroSearchButton').addEventListener('click', () => {
  marketSearch.value = document.getElementById('heroSearch').value;
  document.getElementById('marketplace').scrollIntoView({behavior:'smooth'}); renderProjects();
});
document.getElementById('heroSearch').addEventListener('keydown', event => { if(event.key === 'Enter') document.getElementById('heroSearchButton').click(); });

document.getElementById('themeButton').addEventListener('click', () => {
  document.body.classList.toggle('light');
  document.getElementById('themeButton').textContent = document.body.classList.contains('light') ? '☾' : '☀';
});

document.getElementById('menuButton').addEventListener('click', () => showToast('Mobile menu can be connected in the full build.'));
document.getElementById('loginButton').addEventListener('click', () => showToast('Login and registration will use Firebase Authentication.'));
document.getElementById('dashboardButton').addEventListener('click', () => showToast('Seller dashboard preview opened (demo action).'));
document.getElementById('viewAllCategories').addEventListener('click', () => { selectedCategory='All'; document.querySelectorAll('.category-card').forEach(i=>i.classList.remove('active')); renderProjects(); document.getElementById('marketplace').scrollIntoView({behavior:'smooth'}); });

const modal = document.getElementById('uploadModal');
document.querySelectorAll('.open-upload').forEach(button => button.addEventListener('click', () => modal.classList.remove('hidden')));
document.getElementById('closeModal').addEventListener('click', () => modal.classList.add('hidden'));
modal.addEventListener('click', event => { if(event.target === modal) modal.classList.add('hidden'); });

document.getElementById('uploadForm').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  projects.unshift({
    title:data.get('title'), category:data.get('category'), price:Number(data.get('price')),
    tech:data.get('technology').split(',').map(item=>item.trim()).filter(Boolean), seller:'You', rating:'New', sales:0,
    badge:'Pending Review', type:'new', image:'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
    description:data.get('description')
  });
  event.currentTarget.reset(); modal.classList.add('hidden'); selectedCategory='All'; selectedFilter='all';
  document.querySelectorAll('#filterTabs button').forEach((item,index)=>item.classList.toggle('active',index===0));
  document.querySelectorAll('.category-card').forEach(item=>item.classList.remove('active'));
  renderProjects(); showToast('Project submitted! It is now shown as Pending Review.');
  document.getElementById('marketplace').scrollIntoView({behavior:'smooth'});
});
