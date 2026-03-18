<script setup>
import { ref } from 'vue'
let valor = ref("");

async function baixarArquivo() {
  const response = await fetch('/templates/index.html');
  let htmlContent = await response.text();
  const dadosString = valor.value;
  htmlContent = htmlContent.replace("REPLACE_ME_DATA", dadosString);

  // 4. Gera o download
  const blob = new Blob([htmlContent], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `resultado.html`;
  a.click();
}

</script>

<template>
  <input type="text" v-model="valor" />
  <button @click="baixarArquivo" type="button">DOWNLOAD</button>
</template>
