import { mount } from "@vue/test-utils"
import ApprovalList from "@/components/ApprovalList.vue"
import { describe, it, expect, vi, beforeEach } from "vitest"
import api from "@/service/api"

vi.mock("@/service/api", () => ({
  default: {
    get: vi.fn(() =>
      Promise.resolve({
        data: [
          { id: 1, document_name: "Doc 1", status: "PENDING" },
          { id: 2, document_name: "Doc 2", status: "APPROVED" },
        ],
      })
    ),
    put: vi.fn(() => Promise.resolve({})),
  }
}))

describe("ApprovalList.vue", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renders table with documents", async () => {
    const wrapper = mount(ApprovalList)
    
    // รอ API 
    await vi.waitFor(() => {
      expect(api.get).toHaveBeenCalledWith("/doc")
    })
    
    // รอ DOM update
    await wrapper.vm.$nextTick()
    
    const rows = wrapper.findAll("tbody tr")
    expect(rows).toHaveLength(2)
    expect(rows[0].text()).toContain("Doc 1")
    expect(rows[1].text()).toContain("Doc 2")
  })

  it("select all works", async () => {
    const wrapper = mount(ApprovalList)
    
    // รอ data โหลด
    await vi.waitFor(() => {
      expect(wrapper.vm.documents).toHaveLength(2)
    })
    await wrapper.vm.$nextTick()
    
    const toggle = wrapper.find("thead input[type='checkbox']")
    await toggle.setChecked(true)
    
    
    expect(wrapper.vm.selectedDocs).toEqual([1])
  })

  it("opens modal when approve button clicked", async () => {
    const wrapper = mount(ApprovalList)
    
   
    await vi.waitFor(() => {
      expect(wrapper.vm.documents).toHaveLength(2)
    })
    
 
    wrapper.vm.selectedDocs = [1]
    await wrapper.vm.$nextTick()

   
    await wrapper.find(".approve-btn").trigger("click")
    await wrapper.vm.$nextTick()

    expect(wrapper.vm.showModal).toBe(true)
    expect(wrapper.vm.modalAction).toBe("approve")
  })
})