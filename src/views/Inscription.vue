<template>
  <div id="app">
    <header>
      <div class="sio-chat">
        <div class="brand"> <!--gauche-->
          <img src="/public/images/logo-gsh.png" alt="Logo" class="logo-banner">
          <p>GSH SOCIAL</p>
        </div>
      </div>
    </header>
  </div>
  <div class="login-form">
    <h2>Créer un compte</h2>
    <form @submit.prevent="handleInscription">
      <div>
        <label class="label">Pseudo</label>
        <input type="text" v-model="pseudo" class="input" placeholder="Pseudo" required />
      </div>
      <div>
        <label class="label">Email</label>
        <input type="email" v-model="email" class="input" placeholder="nom@gmail.com" required />
      </div>
      <div>
        <label class="label">Mot de passe</label>
        <input type="password" v-model="mot_de_passe" class="input" placeholder="Mot de passe" required />
      </div>
      <div>
        <label class="label">Confirmer le mot de passe</label>
        <input type="password" v-model="confirmation" class="input" placeholder="Confirmer le mot de passe" required />
      </div>
      <button type="submit">S'inscrire</button>
    </form>
  </div>
</template> 

<script>
export default {
  data() {
    return {
      pseudo: '',
      email: '',
      mot_de_passe: '',
      confirmation: ''
    };
  },
  methods: {
    handleInscription() {
      if (this.mot_de_passe !== this.confirmation) {
        alert("Les mots de passe ne correspondent pas !");
        return;
      }

      // Traitement d'inscription
      alert(`Inscription réussie pour ${this.pseudo} (${this.email})`);
      // Tu peux ensuite rediriger vers la page de connexion :
      this.$router.push('/');
    }
  }
};
</script>


<style>

body, html {
  height: 100%;
  margin: 0;
  background-image: url('/images/background.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000; /* pour qu'elle reste au-dessus du reste */
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
}


#app {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.sio-chat {
  display: flex;
  align-items: center;
  background-color: black;
  color: white;
  padding: 10px 20px;
  font-size: 24px;
  font-weight: bold;
  font-family: Arial, Helvetica, sans-serif;
}

.logo-banner {
  margin-right: 15px;
  height: 70px;
}

.login-form {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px); 
  padding: 3em;
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #5479F7;
  max-width: 400px;
  width: 100%;
  text-align: center;
  font-family: Arial, Helvetica, sans-serif;
  z-index: 10;
  margin-top: 100px;
}

.login-form label {
  display: block;
  margin-bottom: 0.5rem;
}

.login-form input {
  width: 95%;
  padding: 0.5rem;
  margin-bottom: 1rem;
  border: 1px solid black;
  border-radius: 25px;
}

.login-form button {
  width: 100%;
  padding: 0.5rem;
  border-radius: 25px;
  border: none;
  background-color: #5479F7;
  color: white;
  cursor: pointer;
}

</style>