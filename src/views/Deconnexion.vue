<template>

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
</template>

<script>
export default {
    name: "Deconnexion"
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
</style>

