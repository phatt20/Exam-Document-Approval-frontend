<template>
  <div class="container">
    <h1>Document Approval</h1>
    <ApprovalList />
  </div>
</template>

<script setup>
import ApprovalList from './components/ApprovalList.vue'
</script>

<style>
.container {
  max-width: 800px;
  margin: auto;
  padding: 20px;
  font-family: sans-serif;
}
</style>
