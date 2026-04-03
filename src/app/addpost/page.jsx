// "use client";

// import { useEffect, useState } from "react";
// import { useForm } from "react-hook-form";

// export default function Home() {
//   const [posts, setPosts] = useState([]);

//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm();

//   // Fetch posts
//   const fetchPosts = async () => {
//     const res = await fetch("/api/posts");
//     const data = await res.json();
//     setPosts(data);
//   };

//   useEffect(() => {
//     fetchPosts();
//   }, []);

//   // Submit form
//   const onSubmit = async (data) => {
//     await fetch("/api/posts", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(data),
//     });

//     reset();
//     fetchPosts();
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <div className="max-w-4xl mx-auto">

//         {/* Header */}
//         <h1 className="text-3xl font-bold text-center mb-8">
//           📝 Post Manager
//         </h1>

//         {/* Form Card */}
//         <div className="bg-white shadow-md rounded-2xl p-6 mb-8">
//           <h2 className="text-xl font-semibold mb-4">Add New Post</h2>

//           <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

//             {/* Title */}
//             <div>
//               <input
//                 {...register("title", { required: "Title is required" })}
//                 placeholder="Enter title"
//                 className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
//               />
//               {errors.title && (
//                 <p className="text-red-500 text-sm mt-1">
//                   {errors.title.message}
//                 </p>
//               )}
//             </div>

//             {/* Content */}
//             <div>
//               <textarea
//                 {...register("content", { required: "Content is required" })}
//                 placeholder="Enter content"
//                 rows={4}
//                 className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
//               />
//               {errors.content && (
//                 <p className="text-red-500 text-sm mt-1">
//                   {errors.content.message}
//                 </p>
//               )}
//             </div>

//             {/* Button */}
//             <button
//               type="submit"
//               className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
//             >
//               ➕ Add Post
//             </button>
//           </form>
//         </div>

//         {/* Posts Section */}

//         <div>
//           <h2 className="text-xl font-semibold mb-4">All Posts</h2>

//           {posts.length === 0 ? (
//             <p className="text-gray-500">No posts yet</p>
//           ) : (
//             <div className="grid gap-4">
//               {posts.map((post) => (
//                 <div
//                   key={post._id}
//                   className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition"
//                 >
//                   <h3 className="text-lg font-bold text-gray-800">
//                     {post.title}
//                   </h3>
//                   <p className="text-gray-600 mt-2">
//                     {post.content}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>



//       </div>
//     </div>
//   );
// }

import React from 'react'

function page() {
  return (
    <div>
      
    </div>
  )
}

export default page
