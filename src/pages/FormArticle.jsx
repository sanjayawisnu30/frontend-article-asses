import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function FormArticle() {
   const { id } = useParams();
   const navigate = useNavigate();

   const [formData, setFormData] = useState({
      title: "",
      content: "",
      category: "",
   });

   useEffect(() => {
      if (id) {
         axios
            .get(`http://127.0.0.1:8000/article/${id}`)
            .then((res) => {
               setFormData({
                  title: res.data.title,
                  content: res.data.content,
                  category: res.data.category,
               });
            })
            .catch((err) => {
               console.error(err);
               alert("Gagal mengambil data artikel dari server");
            });
      }
   }, [id]);

   const handleChange = (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
   };

   const handleSubmit = (status) => {
      const payload = {
         ...formData,
         status: status,
      };

      const apiCall = id
         ? axios.put(`http://127.0.0.1:8000/article/${id}`, payload)
         : axios.post("http://127.0.0.1:8000/article/", payload);

      apiCall
         .then(() => {
            alert(`Artikel berhasil di-${status}!`);
            navigate("/");
         })
         .catch((err) => {
            console.error(err);
            if (err.response && err.response.data && err.response.data.detail) {
               alert(
                  "Error Validasi: Pastikan karakter Title minimal 20, Content 200, Category 3.\n\nDetail: " +
                     JSON.stringify(err.response.data.detail),
               );
            } else {
               alert("Terjadi kesalahan saat menyimpan artikel");
            }
         });
   };

   return (
      <div style={{ maxWidth: "600px" }}>
         <h2>{id ? "Edit Article" : "Add New Article"}</h2>

         <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <div>
               <label style={{ display: "block", marginBottom: "5px" }}>
                  Title (min 20 karakter):
               </label>
               <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  style={{ width: "100%", padding: "8px" }}
               />
            </div>

            <div>
               <label style={{ display: "block", marginBottom: "5px" }}>
                  Content (min 200 karakter):
               </label>
               <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleChange}
                  rows="8"
                  style={{ width: "100%", padding: "8px" }}
               />
            </div>

            <div>
               <label style={{ display: "block", marginBottom: "5px" }}>
                  Category (min 3 karakter):
               </label>
               <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  style={{ width: "100%", padding: "8px" }}
               />
            </div>

            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
               <button
                  onClick={() => handleSubmit("publish")}
                  style={{ padding: "10px 20px", cursor: "pointer" }}>
                  Publish
               </button>
               <button
                  onClick={() => handleSubmit("draft")}
                  style={{ padding: "10px 20px", cursor: "pointer" }}>
                  Draft
               </button>
            </div>
         </div>
      </div>
   );
}
