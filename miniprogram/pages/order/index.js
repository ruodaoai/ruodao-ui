Page({
  data: {
    products: [
      { name: '燕麦拿铁', detail: '燕麦奶 · 中深烘焙', price: 18, image: 'coffee', qty: 0 },
      { name: '轻食沙拉', detail: '时蔬 · 低脂油醋汁', price: 27, image: 'food', qty: 0 },
      { name: '双杯分享装', detail: '两杯拿铁 · 热饮', price: 36, image: 'latte', qty: 0 },
    ],
    method: '门店自取',
    count: 0,
    total: 0,
  },
  method(event) {
    this.setData({ method: event.currentTarget.dataset.value })
  },
  adjust(event) {
    const { i, delta } = event.currentTarget.dataset
    const products = this.data.products.map((p, index) =>
      index === Number(i) ? { ...p, qty: Math.max(0, Math.min(99, p.qty + Number(delta))) } : p,
    )
    this.setData({
      products,
      count: products.reduce((n, p) => n + p.qty, 0),
      total: products.reduce((n, p) => n + p.price * p.qty, 0),
    })
  },
  checkout() {
    if (!this.data.count) return
    wx.showModal({
      title: '核对订单',
      content: `${this.data.method} · 共 ${this.data.count} 件，¥${this.data.total}\n演示模式，不会提交订单或扣款`,
      showCancel: false,
    })
  },
})
