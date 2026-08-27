import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Dashboard() {
   const [articles, setArticles] = useState([]);
   const [activeTab, setActiveTab] = useState("publish");

   const fetchArticles = () => {
      axios
         .get("http://127.0.0.1:8000/article/100/0")
         .then((res) => setArticles(res.data))
         .catch((err) => console.error("Gagal mengambil data:", err));
   };

   useEffect(() => {
      fetchArticles();
   }, []);

   const handleTrash = (article) => {
      const payload = {
         title: article.title,
         content: article.content,
         category: article.category,
         status: "thrash",
      };

      axios
         .put(`http://127.0.0.1:8000/article/${article.id}`, payload)
         .then(() => {
            alert("Artikel berhasil dipindahkan ke Trash!");
            fetchArticles();
         })
         .catch((err) => console.error("Gagal memindah ke trash:", err));
   };

   const filteredArticles = articles.filter(
      (article) => article.status === activeTab,
   );

   return (
      <div>
         <h2>Dashboard (All Posts)</h2>
         <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
            <button
               onClick={() => setActiveTab("publish")}
               style={{
                  fontWeight: activeTab === "publish" ? "bold" : "normal",
               }}>
               Published
            </button>
            <button
               onClick={() => setActiveTab("draft")}
               style={{
                  fontWeight: activeTab === "draft" ? "bold" : "normal",
               }}>
               Drafts
            </button>
            <button
               onClick={() => setActiveTab("thrash")}
               style={{
                  fontWeight: activeTab === "thrash" ? "bold" : "normal",
               }}>
               Trashed
            </button>
         </div>
         <table
            border="1"
            cellPadding="10"
            style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
               <tr style={{ backgroundColor: "#f0f0f0" }}>
                  <th style={{ textAlign: "left" }}>Title</th>
                  <th style={{ textAlign: "left" }}>Category</th>
                  <th style={{ textAlign: "left", width: "150px" }}>Action</th>
               </tr>
            </thead>
            <tbody>
               {filteredArticles.length > 0 ? (
                  filteredArticles.map((article) => (
                     <tr key={article.id}>
                        <td>{article.title}</td>
                        <td>{article.category}</td>
                        <td>
                           <Link
                              to={`/edit/${article.id}`}
                              style={{ marginRight: "15px" }}>
                              Edit
                           </Link>
                           {activeTab !== "thrash" && (
                              <button onClick={() => handleTrash(article)}>
                                 Trash
                              </button>
                           )}
                        </td>
                     </tr>
                  ))
               ) : (
                  <tr>
                     <td colSpan="3" style={{ textAlign: "center" }}>
                        Tidak ada data artikel.
                     </td>
                  </tr>
               )}
            </tbody>
         </table>
      </div>
   );
}
