<template>
    <div id="app">
    <header>
      <div class="sio-chat">
        <div class="brand"> <!--gauche-->
          <img src="/public/images/logo-gsh.png" alt="Logo" class="logo-banner">
          <p>GSH SOCIAL</p>
        </div>

        <nav class="menu">
          <router-link to="/profil" class="menu-item">Profil</router-link>
          <router-link to="/messages" class="menu-item">Messages</router-link>
        </nav>
        <a href="deconnexion" class="menu-item">Se déconnecter</a>
      </div>
    </header>
    </div>

    <div class="modifProfil">
        <h3>Modifier le profil</h3>
        <div class="avatar">
            <div className="w-24 rounded-x1">
            <img src="https://img.daisyui.com/images/profile/demo/yellingcat@192.webp" />
            <hr>
            </div>
        </div>

      <div class="label">
        <div>
          <label class="label">Pseudo :</label>
          <input type="n" v-model="pseudo" class="input" placeholder="" required />
        </div>
        <div>
          <label class="label">Biographie :</label>
          <input type="n" v-model="pseudo" class="input" placeholder="" required />
        </div>
      </div>
  </div>
</template>

<script>
export default {
  name: "ModifProfil"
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

.modifProfil {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: black;
  padding: 2em;
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: white;
  max-width: 400px;
  width: 100%;
  text-align: center;
  font-family: Arial, Helvetica, sans-serif;
  z-index: 10;
  margin-top: 100px;
  font-weight: bold;
  font-size: 24px;
}

.avatar {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.avatar img {
  width: 100px;
  height: 100px;
  border-radius: 50%;

}

hr {
  color: white;
  margin: 0;
  width: 100%;
  border: 1px solid rgba(255, 255, 255, 0.3);

}

.modifProfil {
  text-align: center;
}

.label {
  text-align: left;
}
</style>