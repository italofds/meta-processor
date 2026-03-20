<script setup>
import { ref } from 'vue';
import { LEMetaParser } from 'le-meta-parser';

const jsonReturn = ref("");
const files = ref([]);

const handleFileChange = (event) => {
  files.value = Array.from(event.target.files);
};

const handleFormSubmit = async () => {  
  for(let i = 0; i < files.value.length; i++) {
    let file = files.value[i];

    const reader = new FileReader();
    reader.readAsText(file);
    reader.onload = (e) => {
      const domParser = new DOMParser();
      const doc = domParser.parseFromString(e.target.result, 'text/html');
      jsonReturn.value = LEMetaParser(doc);
      downloadFile();
    };
  }  
}

async function downloadFile() {
  const response = await fetch('/templates/index.html');
  let htmlContent = await response.text();
  const dadosString = jsonReturn.value;
  htmlContent = htmlContent.replace("REPLACE_ME_DATA", JSON.stringify(dadosString));
  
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
  <div class="container p-4 pb-0">
    <div class="card shadow-sm">
      <div class="card-body mb-3 p-3 p-lg-5">
        <h1 class="mb-3">{{ $t('home.title') }}</h1>
        <p class="lead" v-html="$t('home.intro1')"></p>
        <p class="lead" v-html="$t('home.intro2')"></p>
        
        <form @submit.prevent="handleFormSubmit" class="mt-5">
          <div class="row">
            <div class="input-group mb-2">
              <input @change="handleFileChange" id="inputFiles" name="file" type="file" class="form-control form-control-lg" aria-label="Upload" accept=".html" required multiple>
              <button id="btnSend" class="btn btn-primary btn-lg" type="submit">{{ $t('home.processButton') }}</button>
            </div>
          </div>
        </form>
        
        <div class="alert alert-info mt-2" role="alert">
          <i class="bi bi-info-circle-fill me-2"></i>
          <small v-html="$t('home.alert1')"></small>
        </div>       
      </div>
    </div>
  </div>
</template>
