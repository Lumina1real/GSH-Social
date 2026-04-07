<template>
<div id="#app">
  <header>
    <div class="sio-chat">
        <div class="brand"> <!--gauche-->
          <img src="/public/images/logo-gsh.png" alt="Logo" class="logo-banner">
          <p>GSH SOCIAL</p>
        </div>

    <nav class="menu"> <!--centre-->
          <router-link to="/profil" class="menu-item">Profil</router-link>
          <router-link to="/messages" class="menu-item">Messages</router-link>
    </nav>
      <a href="deconnexion" class="menu-item">Se déconnecter</a> <!--droite-->
    </div>
  </header>

  <div class="chat">
    <div class="class-message sent">
      <p></p>
    </div>
    <div class="class-message received">
      <p></p>
    </div>
    <div class="chat-input">
      <input type="text" v-model="pseudo" class="input" placeholder="Ecrire un message" required />
      <img src="/images/icone-fleche.png" alt="envoyer" class="chat-send-icon">
    </div>
    
  </div>

</div>

</template>

<script>
export default {
  name: "Messages"
}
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

.sio-chat p {
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px; /* Espacement entre mes éléments */
  text-decoration: none;
}

.brand {
  display: flex;
  align-items: center;
  gap: 15px;
}

.logo-banner {
  height: 70px;
}

.menu {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.menu-center {
  display: flex;
  justify-content: space-between;
  flex: 1;
}

.menu-item {
  text-decoration: none;
  color: white;
  font-weight: bold;
  text-align: center;
  margin: 0 10px;
}

.chat {
    position: relative;
    width: 400px;
    height: 500px;
    margin: auto;
    background: #fff;
    border-radius: 15px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.5);
    display: flex;
    flex-direction: column; /* messages en haut, input en bas */
    overflow: hidden;
  }

  .chat-message {  /* message envoyé vers la droite */
    max-width: 70%; 
    padding: 10px 14px; 
    margin: 8px 0; 
    border-radius: 12px; 
    font-size: 14px; 
    line-height: 1.4; 
    display: inline-block; 
  }

  .chat-message.sent { /* message reçu vers la gauche */
    background-color: #4f8cff; 
    color: white; 
    margin-left: auto; 
    border-bottom-right-radius: 2px; 
  }

  .chat-input {
    display: flex;
    align-items: flex-end;
    height: 30px;
    border: 1px solid #ccc;
    font-size: 14px;
    padding: 10px;
  }

.chat-input .input {
  flex: 1; /* prend toute la largeur */
}

  .chat-send-icon {
    width: 28px;
    height: 28px;
    cursor: pointer;
  }

</style>