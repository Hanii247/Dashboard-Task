const toggleBtn = document.querySelector('.toggle-btn');
const hamburger = document.querySelector('.hamburger');
const sidebar = document.querySelector('.sidebar');
const overlay = document.querySelector('.overlay');

// Desktop collapse
toggleBtn.addEventListener('click', () => {
  if (window.innerWidth > 992) {
    sidebar.classList.toggle('collapsed');
  }
});

// Mobile open/close
hamburger.addEventListener('click', () => {
  sidebar.classList.toggle('open');
  overlay.classList.toggle('show');
});

// Close sidebar when clicking outside (overlay)
overlay.addEventListener('click', () => {
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
});

// Active menu highlight
const menuLinks = document.querySelectorAll('.menu a');
menuLinks.forEach(link => {
  link.addEventListener('click', () => {
    menuLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
    // Auto close sidebar on mobile after click
    if (window.innerWidth <= 992) {
      sidebar.classList.remove('open');
      overlay.classList.remove('show');
    }
  });
});

// Dark/Light mode
const modeToggle = document.getElementById('modeToggle');
const modeIcon = modeToggle.querySelector('i');
modeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  modeIcon.classList.toggle('fa-sun', document.body.classList.contains('dark'));
  modeIcon.classList.toggle('fa-moon', !document.body.classList.contains('dark'));
});

// Search filter
const searchInput = document.getElementById('searchInput');
const userTable = document.getElementById('userTable');
searchInput.addEventListener('keyup', () => {
  let filter = searchInput.value.toLowerCase();
  let rows = userTable.getElementsByTagName('tr');
  for (let i=0;i<rows.length;i++){
    let cells = rows[i].getElementsByTagName('td');
    let match=false;
    for(let j=0;j<cells.length;j++){
      if(cells[j].innerText.toLowerCase().includes(filter)){match=true;}
    }
    rows[i].style.display = match?'':'none';
  }
});

// Pagination
const rows = userTable.getElementsByTagName('tr');
const rowsPerPage = 3;
let currentPage = 1;
function displayTablePage(page){
  const start=(page-1)*rowsPerPage;
  const end=start+rowsPerPage;
  for(let i=0;i<rows.length;i++){
    rows[i].style.display = (i>=start && i<end)?'':'none';
  }
  document.getElementById('pageInfo').textContent = `Page ${page} of ${Math.ceil(rows.length/rowsPerPage)}`;
}
document.getElementById('prevPage').addEventListener('click',()=>{
  if(currentPage>1){currentPage--;displayTablePage(currentPage);}
});
document.getElementById('nextPage').addEventListener('click',()=>{
  if(currentPage<Math.ceil(rows.length/rowsPerPage)){currentPage++;displayTablePage(currentPage);}
});
displayTablePage(currentPage);

// Chart.js with 12 months
const ctx = document.getElementById('salesChart').getContext('2d');
new Chart(ctx,{
  type:'line',
  data:{
    labels:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
    datasets:[{
      label:'Sales',
      data:[1200,1900,3000,2500,3200,4000,3800,4200,3900,4500,4700,5000],
      borderColor:'var(--primary-color)',
      backgroundColor:'rgba(225,48,108,0.2)',
      fill:true,tension:0.2
    }]
  },
  options:{
    responsive:true,
    plugins:{legend:{labels:{color:getComputedStyle(document.body).getPropertyValue('--text-color')}}},
    scales:{
      x:{ticks:{color:getComputedStyle(document.body).getPropertyValue('--text-color')}},
      y:{ticks:{color:getComputedStyle(document.body).getPropertyValue('--text-color')}}
    }
  }
});
