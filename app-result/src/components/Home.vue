<script setup>
const dadosBrutos = window.__APP_DATA__;
</script>
<template>


<div class="container mt-5">
    <h1 class="text-primary">Vite + Vue + Bootstrap</h1>
    <button class="btn btn-success" data-bs-toggle="modal" data-bs-target="#meuModal">
      Abrir Modal
    </button>

    <div class="modal fade" id="meuModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Sucesso!</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            {{ dadosBrutos }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
