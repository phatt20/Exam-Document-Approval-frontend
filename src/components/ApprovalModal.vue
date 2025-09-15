<template>
  <div class="overlay">
    <div class="modal">
      <h2>{{ action === 'approve' ? 'อนุมัติเอกสาร' : 'ไม่อนุมัติเอกสาร' }}</h2>
      <p>จำนวนเอกสารที่เลือก: {{ selectedDocs.length }}</p>

      <textarea v-model="reason" placeholder="กรอกเหตุผล"></textarea>

      <div class="actions">
        <button @click="$emit('close')">ยกเลิก</button>
        <button @click="confirm">
          {{ action === 'approve' ? 'อนุมัติ' : 'ไม่อนุมัติ' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"

const props = defineProps({
  action: String,
  selectedDocs: Array,
})
const emit = defineEmits(["close", "confirm"])

const reason = ref("")

function confirm() {
  if (!reason.value) {
    alert("กรุณากรอกเหตุผลก่อน")
    return
  }
  emit("confirm", { reason: reason.value })
}
</script>

<style>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}
.modal {
  background: gray;
  padding: 20px;
  border-radius: 8px;
  width: 400px;
}
textarea {
  width: 100%;
  height: 80px;
  margin: 10px 0;
}
.actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
