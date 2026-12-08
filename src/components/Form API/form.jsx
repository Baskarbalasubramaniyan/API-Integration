export function Apiform() {
  return (
    <>
      <div className="container">
        <div className="form-card">
          <h2>Registration Form</h2>

          <form>
            <div className="input-group">
              <label>User Name</label>
              <input type="text" placeholder="Enter your Name" />
            </div>

            <div className="input-group">
              <label>Email</label>
              <input type="email" placeholder="Enter your email" />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input type="password" placeholder="Enter your password" />
            </div>

            <button className="submit-btn" type="submit">
              Submit
            </button>
          </form>
        </div>

        <div className="table-card">
            <h3>User Details </h3>
          <div className="table-wrapper">
            <table className="user-table">
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
