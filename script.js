// const vis = document.querySelector('.zone-visuelle'),mock = document.querySelector('.maquette');
// if (vis && mock && matchMedia('(hover:hover)').matches) {
//   vis.addEventListener('mousemove', e => {
//     const r = vis.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
//     mock.style.transform = rotateY(${x*14}deg) ;rotateX(${-y * 14}deg);
//   });
//   vis.addEventListener('mouseleave', () => mock.style.transform = '');
// }


const vis = document.querySelector('.zone-visuelle');
const mock = document.querySelector('.maquette');

if (vis && mock && matchMedia('(hover: hover)').matches) {
  vis.addEventListener('mousemove', e => {
    const r = vis.getBoundingClientRect();

    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;

    mock.style.transform =
      `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  });

  vis.addEventListener('mouseleave', () => {
    mock.style.transform = '';
  });
}


//con

const formulaire = document.getElementById("formulaire")

const name=document.getElementById("name");
const email =document.getElementById("email");
const mdp =document.getElementById("mot-de-passe");
const confirmation =document.getElementById("confirmation");

const message = document.getElementById("message");

function verifierMdp() {
  if(mdp.value !== confirmation.value){
    confirmation.setCurstomValidity("Les 2 mdp ne correspondant pas");
  }else{
    confirmation.setCurstomValidit("");
  }
}


mdp.addEventListener("input",verifierMdp);
confirmation.addEventListener("input",verifierMdp);

formulaire.addEventListener("submit", function(event){
  event.preventDefault();
   verifierMdp();
  if(!formulaire.checkVisibility())
    formulaire.reportValidity();
    return;
  
    message.textContent = "prochaine etape";

    message.style.color="#0BDEBA";
  });

