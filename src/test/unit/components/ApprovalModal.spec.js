import { mount } from "@vue/test-utils"
import ApprovalModal from "@/components/ApprovalModal.vue"
import { describe, it, expect, vi } from "vitest"

describe("ApprovalModal.vue", () => {
  it("renders correctly with props", () => {
    const wrapper = mount(ApprovalModal, {
      props: { action: "approve", selectedDocs: [1,2] }
    })
    expect(wrapper.text()).toContain("จำนวนเอกสารที่เลือก: 2")
    expect(wrapper.find("textarea").exists()).toBe(true)
  })

  it("emits confirm with reason", async () => {
    const wrapper = mount(ApprovalModal, {
      props: { action: "approve", selectedDocs: [1] }
    })
    await wrapper.find("textarea").setValue("OK")
    await wrapper.findAll("button")[1].trigger("click") 
    expect(wrapper.emitted().confirm).toBeTruthy()
    expect(wrapper.emitted().confirm[0][0]).toEqual({ reason: "OK" })
  })

  it("alerts if reason is empty", async () => {
    
    window.alert = vi.fn()

    const wrapper = mount(ApprovalModal, {
      props: { action: "approve", selectedDocs: [1] }
    })
    await wrapper.findAll("button")[1].trigger("click") 
    expect(window.alert).toHaveBeenCalledWith("กรุณากรอกเหตุผลก่อน")
  })
})
