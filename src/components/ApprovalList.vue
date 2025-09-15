<template>
  <div>
    <h2>รายการเอกสาร</h2>

    <!-- ปุ่มอนุมัติ/ไม่อนุมัติ ด้านบน -->
    <div class="actions">
      <button
        class="approve-btn"
        :disabled="selectedDocs.length === 0"
        @click="openBulkModal('approve')"
      >
        อนุมัติที่เลือก
      </button>
      <button
        class="reject-btn"
        :disabled="selectedDocs.length === 0"
        @click="openBulkModal('reject')"
      >
        ไม่อนุมัติที่เลือก
      </button>
    </div>

    <table class="doc-table">
      <thead>
        <tr>
          <th>
            <input
              type="checkbox"
              @change="toggleAll($event)"
              :checked="allSelected"
            />
          </th>
          <th>ID</th>
          <th>ชื่อเอกสาร</th>
          <th>สถานะ</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="doc in documents" :key="doc.id">
          <td>
            <label class="checkbox-wrapper" :data-status="doc.status">
              <input
                type="checkbox"
                v-model="selectedDocs"
                :value="doc.id"
                :disabled="doc.status !== 'PENDING'"
              />
              <span class="custom-checkbox"></span>
            </label>
          </td>

          <td>{{ doc.id }}</td>
          <td>{{ doc.document_name }}</td>
          <td :class="doc.status">{{ statusText(doc.status) }}</td>
        </tr>
      </tbody>
    </table>

    <!-- ApprovalModal -->
    <ApprovalModal
      v-if="showModal"
      :action="modalAction"
      :selectedDocs="selectedDocs"
      @close="showModal = false"
      @confirm="updateStatus"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import ApprovalModal from "./ApprovalModal.vue";
import api from "../service/api";

const documents = ref([]);
const selectedDocs = ref([]);
const showModal = ref(false);
const modalAction = ref("");

const statusMap = {
  approve: "APPROVED",
  reject: "REJECTED",
};

async function fetchDocuments() {
  try {
    const res = await api.get("/doc");
    documents.value = res.data;
  } catch (err) {
    console.error("โหลดเอกสารไม่สำเร็จ:", err);
  }
}

function statusText(status) {
  switch (status) {
    case "PENDING":
      return "รออนุมัติ";
    case "APPROVED":
      return "อนุมัติ";
    case "REJECTED":
      return "ไม่อนุมัติ";
    default:
      return status;
  }
}

function openBulkModal(action) {
  modalAction.value = action;
  showModal.value = true;
}

const allSelected = computed(() => {
  const pendingIds = documents.value
    .filter((doc) => doc.status === "PENDING")
    .map((doc) => doc.id);
  return (
    pendingIds.length > 0 &&
    pendingIds.every((id) => selectedDocs.value.includes(id))
  );
});

function toggleAll(event) {
  if (event.target.checked) {
    selectedDocs.value = documents.value
      .filter((doc) => doc.status === "PENDING")
      .map((doc) => doc.id);
  } else {
    selectedDocs.value = [];
  }
}

async function updateStatus({ reason }) {
  try {
    await api.put("/doc/update-staus", {
      document_ids: selectedDocs.value,
      status: statusMap[modalAction.value],
      reason,
    });
    await fetchDocuments();
    selectedDocs.value = [];
  } catch (err) {
    console.error("อัปเดตไม่สำเร็จ:", err);
  } finally {
    showModal.value = false;
  }
}

onMounted(fetchDocuments);
</script>

<style scoped>
.doc-table {
  width: 100%;
  border-collapse: collapse;
  color: #000;
  background-color: #fff; /* ตารางพื้นขาว */
}
.doc-table th,
.doc-table td {
  border: 1px solid #ccc;
  padding: 8px;
  text-align: left;
}

/* Status */
.doc-table td.APPROVED {
  color: green;
  font-weight: bold;
}
.doc-table td.REJECTED {
  color: red;
  font-weight: bold;
}
.doc-table td.PENDING {
  color: black;
}

/* Checkbox ของเอกสารที่ไม่ใช่ PENDING */
.doc-table td input[type="checkbox"]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.doc-checkbox:disabled {
  accent-color: blue;
  cursor: not-allowed;
}
/* ปุ่ม */
.actions {
  margin-bottom: 12px;
  display: flex;
  gap: 10px;
}
.approve-btn {
  background-color: #4caf50;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
}
.reject-btn {
  background-color: #f44336;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
}
.approve-btn:disabled,
.reject-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
