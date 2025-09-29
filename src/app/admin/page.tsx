export default function AdminPage() {
  return (
    <>
      <h1 className="admin-h1">Dashboard</h1>

      {/* Статистика */}
      <div className="stat-grid">
        <section className="panel card"><p>Sales</p><h2>$2,568</h2></section>
        <section className="panel card"><p>Orders</p><h2>45</h2></section>
        <section className="panel card"><p>Products</p><h2>32</h2></section>
        <section className="panel card"><p>Customers</p><h2>97</h2></section>
      </div>

      <div className="split">
        {/* Recent orders */}
        <section className="panel" style={{padding:16}}>
          <h3 style={{marginTop:0}}>Recent Orders</h3>
          <table className="table">
            <thead>
              <tr><th>Order</th><th>Customer</th><th>Date</th><th>Status</th></tr>
            </thead>
            <tbody>
              <tr><td>#1124</td><td>John Doe</td><td>Apr 14, 2024</td><td><span className="badge ok">Completed</span></td></tr>
              <tr><td>#1123</td><td>John Doe</td><td>Apr 14, 2024</td><td><span className="badge warn">Processing</span></td></tr>
            </tbody>
          </table>
          <div style={{textAlign:"right",marginTop:12}}>
            <a className="btn-ghost" href="/admin/orders">View all orders</a>
          </div>
        </section>

        {/* Products overview */}
        <section className="panel" style={{padding:16}}>
          <h3 style={{marginTop:0}}>Products Overview</h3>
          <div className="list">
            <div className="list-item">
              <img src="/product-placeholder.png" alt="Smart Terrarium" />
              <div className="flex-1">
                <div style={{fontWeight:600}}>Smart Terrarium</div>
                <div style={{color:"var(--txt-2)"}}>$599</div>
              </div>
            </div>
            <div className="list-item">
              <img src="/product-placeholder.png" alt="Heat Lamp" />
              <div className="flex-1">
                <div style={{fontWeight:600}}>Heat Lamp</div>
                <div style={{color:"var(--txt-2)"}}>$49</div>
              </div>
            </div>
          </div>
          <div style={{textAlign:"right",marginTop:12}}>
            <a className="btn-ghost" href="/admin/products">Manage products</a>
          </div>
        </section>
      </div>
    </>
  );
}
