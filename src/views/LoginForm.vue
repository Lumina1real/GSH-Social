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
    <h2>Se connecter</h2>
    <form @submit.prevent="handleLogin">
      <div>
        <label class="label">Nom utilisateur</label>
        <input type="n" v-model="pseudo" class="input" placeholder="Nom utilisateur" required />
      </div>
      <div>
        <label class="label">Mot de passe</label>
        <input type="password" v-model="mdp" class="input" placeholder="Mot de passe" required />
      </div>
      <button type="submit">Se connecter</button><p></p>
      <button @click="$router.push('/inscription')">S'inscrire</button>
      <div>
        <p><a href="">Mot de passe oublié ? Changez</a></p>
      </div>
    </form>
  </div>
</template>

<script>
export default {
  data() {
    return {
      pseudo: '',
      mot_de_passe: ''
    };
  },
  methods: {
    handleLogin() {
      // Exemple de traitement
      alert(`Email: ${this.pseudo}, Mot de passe: ${this.mot_de_passe}`);
      alert(`Email: ${this.pseudo}, Mot de passe: ${this.mot_de_passe}`);
    // Redirection vers la page Inscription
    this.$router.push('/inscription');
    // Exemple simple de validation
      if (this.pseudo && this.mdp) {
        // Redirection vers une page blanche
        this.$router.push('/accueil');
    } else {
      alert('Veuillez remplir tous les champs.');
    }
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
  justify-content: space-between; /* Sépare gauche/droite */
  background-color: black;
  color: white;
  padding: 10px 20px;
  font-size: 24px;
  font-weight: bold;
  font-family: Arial, Helvetica, sans-serif;
  position: relative;
}

.brand {
  display: flex;
  align-items: center;
  gap: 15px;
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
