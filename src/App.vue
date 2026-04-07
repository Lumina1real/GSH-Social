<template>
  <div id="app">
    <router-view/>
  </div>
</template>

<style>
  body {
  margin: 0;
  height: 100vh;
  background-image: url('/images/background.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

#app {
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>