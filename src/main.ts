
import './style.css'

/*----------------- EMAIL JS--------------- */
import "./client_form.css";
import { createClientForm } from './client_form'; 
const app = document.querySelector<HTMLDivElement>("#app");
if (app) {
    createClientForm(app);
}


document.querySelector<HTMLDivElement>('#app')!.innerHTML = `

  <!-- MENU -->
  
  <!-- HEADER PHOTO -->
  <header id="inicio" class="header-photo">
    <!----- Fade Image---------->
      <img src="/src/images/top.jpg" alt="Header Photo">

    <div class="header-text">
      <h1>Bem vindo ao meu site</h1>
      <p>Podes ver apreciar os meus trabalhos</p>
    </div>
  </header>


  <!-- PROMOTION -->
  <section id="promocao" class="promotion">

    <h2>Aulas de Música ONLINE</h2>
    <p>Guitarra Eléctrica - Guitarra Portuguesa - Viola Classica - Viola de fado</p>

    <div class="promotion-cards">

      <div class="promo-card">
        <h3>1 Aula</h3>
        <p>Aula individual</p>
        <div class="price">30 €</div>
        <p>1 hora</p>        
        <a href="#contacto" class="promo-button">Inscrever</a>
      </div>

      <div class="promo-card">
        <h3>4 Aulas</h3>
        <p>Aula individual</p>
        <div class="price">100 €</div>
        <p>4 x 1 hora</p>
        <a href="#contacto" class="promo-button">Inscrever</a>
      </div>

      <div class="promo-card">
        <h3>8 Aulas</h3>
        <p>Aula individual</p>
        <div class="price">180 €</div>
        <p>8 x 1 hora</p>
        <a href="#contacto" class="promo-button">Inscrever</a>
      </div>

    </div>

  </section>


`
