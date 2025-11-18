const templates = {
  home: `
    <section>
      <h1>Bem-vindo à Circle</h1>
      <p>Conectando solidariedade através de projetos sociais que transformam vidas.</p>
    </section>
    <section class="hero">
    <img src="assets/alfabetizacao-1.jpg"
  alt="Alfabetização Comunitária">
</section>
  `,
  projects: `
    <section>
    <h2>Projetos Ativos</h2>
    <div class="projects-container">
      <div class="card">
        <img src="assets/professora.jpg" alt="Projeto de Alfabetização Comunitária">
        <h3>Alfabetização Comunitária</h3>
        <p>Oferecemos aulas gratuitas de alfabetização para adultos e jovens.</p>
      </div>
      <div class="card">
        <img src="assets/entrega-cesta.jpg" alt="Entrega de cestas básicas">
        <h3>Entregas Solidárias</h3>
        <p>Distribuição de cestas básicas e refeições prontas para famílias em vulnerabilidade.</p>
      </div>
    </div>
  </section>
`,
  volunteer: `
    <section>
      <h2>Seja um Voluntário</h2>
      <form id="volunteer-form">
        <input type="text" name="name" placeholder="Seu nome" required>
        <input type="email" name="email" placeholder="Seu e-mail" required>
        <textarea name="message" placeholder="Conte-nos por que quer participar"></textarea>
        <button type="submit" class="btn">Enviar</button>
      </form>
    </section>
  `,
  donate: `
    <section>
      <h2>Faça uma Doação</h2>
      <p>Sua contribuição ajuda a Circle a continuar transformando vidas.</p>
      <a
      href="https://www.vakinha.com.br/5792097"
      target="_blank" class="btn">Doar Agora</a>
    </section>
  `,
  contact: `
    <section>
      <h2>Contato</h2>
      <p>Email: contato@circle.org.br</p>
      <p>Endereço: Rua Esperança, 123 - São Paulo/SP</p>
    </section>
  `
};
