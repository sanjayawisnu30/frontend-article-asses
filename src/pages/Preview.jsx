import { useState, useEffect } from "react";
import axios from "axios";

export default function Preview() {
   const [articles, setArticles] = useState([]);
   const [currentPage, setCurrentPage] = useState(1);
   const itemsPerPage = 3;

   useEffect(() => {
      axios
         .get("http://127.0.0.1:8000/article/100/0")
         .then((res) => {
            const publishedArticles = res.data.filter(
               (item) => item.status === "publish",
            );
            setArticles(publishedArticles);
         })
         .catch((err) => console.error("Gagal mengambil data preview:", err));
   }, []);

   const totalPages = Math.ceil(articles.length / itemsPerPage);
   const startIndex = (currentPage - 1) * itemsPerPage;
   const currentArticles = articles.slice(
      startIndex,
      startIndex + itemsPerPage,
   );

   const handlePrev = () => {
      if (currentPage > 1) setCurrentPage(currentPage - 1);
   };

   const handleNext = () => {
      if (currentPage < totalPages) setCurrentPage(currentPage + 1);
   };

   return (
      <div style={{ maxWidth: "800px" }}>
         <h2>Preview Articles</h2>

         <div
            style={{
               display: "flex",
               flexDirection: "column",
               gap: "20px",
               marginBottom: "20px",
            }}>
            {currentArticles.length > 0 ? (
               currentArticles.map((article) => (
                  <div
                     key={article.id}
                     style={{ border: "1px solid #000", padding: "15px" }}>
                     <h3 style={{ margin: "0 0 10px 0" }}>{article.title}</h3>

                     <div
                        style={{
                           marginBottom: "10px",
                           fontStyle: "italic",
                           fontSize: "14px",
                        }}>
                        Category: {article.category}
                     </div>

                     <p style={{ whiteSpace: "pre-wrap", margin: 0 }}>
                        {article.content}
                     </p>
                  </div>
               ))
            ) : (
               <p>Belum ada artikel yang di-publish.</p>
            )}
         </div>

         {totalPages > 1 && (
            <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
               <button
                  onClick={handlePrev}
                  disabled={currentPage === 1}
                  style={{
                     padding: "5px 15px",
                     cursor: currentPage === 1 ? "not-allowed" : "pointer",
                  }}>
                  Prev
               </button>

               <span>
                  Page {currentPage} of {totalPages}
               </span>

               <button
                  onClick={handleNext}
                  disabled={currentPage === totalPages}
                  style={{
                     padding: "5px 15px",
                     cursor:
                        currentPage === totalPages ? "not-allowed" : "pointer",
                  }}>
                  Next
               </button>
            </div>
         )}
      </div>
   );
}
