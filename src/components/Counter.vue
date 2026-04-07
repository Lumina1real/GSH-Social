<script setup>
import { useCounterStore } from '@/stores/counter';

// récupérer le store
const counter = useCounterStore()
</script>

<template>
    <div>
        <p>Compteur : {{ counter.count }}</p>
        <p>Double : {{ counter.double }}</p>
        <p>Pair ? {{ counter.isEven ? "Oui" : "Non" }}</p>

        <button @click="counter.increment">+1</button>
        <button @click="counter.incrementBy(5)">+5</button>
    </div>
</template>