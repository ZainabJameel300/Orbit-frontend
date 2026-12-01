import { useEffect, useState } from "react";
import { Navigate } from "react-router";
import api from "../services/api";
import "../styles/AdminDashboard.css";
import AdminTotalsChart from "../components/AdminTotalChart";

const dateFormat = new Intl.DateTimeFormat("en", { dateStyle: "medium" });

function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    api.get("/admin/dashboard", { signal: controller.signal })
      .then(({ data }) => setDashboard(data))
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(err.response?.status ?? "unavailable");
        }
      });

    return () => controller.abort();
  }, []);

  if (error === 401) return <Navigate to="/sign-in" replace />;
  if (error === 403) return <Navigate to="/dashboard" replace />;

  return (
    <main className="admin-dashboard">
      <h1>Admin Dashboard</h1>

      {error && <p role="alert">Could not load the dashboard. Refresh to try again.</p>}
      {!error && !dashboard && <p role="status">Loading dashboard…</p>}

      {dashboard && (
        <>
          <dl className="admin-totals">
            <div>
              <dt>Total Users</dt>
              <dd>{dashboard.totals.users.toLocaleString()}</dd>
            </div>
            <div>
              <dt>Total Posts</dt>
              <dd>{dashboard.totals.posts.toLocaleString()}</dd>
            </div>
            <div>
              <dt>Total Interests</dt>
              <dd>{dashboard.totals.interests.toLocaleString()}</dd>
            </div>
          </dl>

          <section className="admin-recent" aria-labelledby="admin-chart-heading">
            <h2 id="admin-chart-heading">Platform totals</h2>
            <AdminTotalsChart {...dashboard.totals} />
          </section>

          <section className="admin-recent" aria-labelledby="admin-recent-heading">
            <h2 id="admin-recent-heading">Recent Posts</h2>
            {dashboard.recentPosts.length === 0 ? (
              <p>No posts yet.</p>
            ) : (
              <div className="admin-table-scroll">
                <table aria-labelledby="admin-recent-heading">
                  <thead>
                    <tr>
                      <th scope="col">Post</th>
                      <th scope="col">Author</th>
                      <th scope="col">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dashboard.recentPosts.map((post) => (
                      <tr key={post._id}>
                        <td><span dir="auto" className="admin-post-preview">{post.content}</span></td>
                        <td>{post.author?.username ?? "Deleted user"}</td>
                        <td>
                          {post.createdAt ? (
                            <time dateTime={post.createdAt}>
                              {dateFormat.format(new Date(post.createdAt))}
                            </time>
                          ) : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}

export default AdminDashboard;
