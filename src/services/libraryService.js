// services/libraryService.js

// Get all librar-shop
    export const getAllLibraries = async (page, limit, status = "all", search = "") => {
       const token = sessionStorage.getItem("adminToken"); 
      const params = new URLSearchParams({
        page: page?.toString() || "1",
        limit: limit?.toString() || "10",
      });

      if (status && status !== "all") {
        params.append("status", status);
      }

      if (search) {
        params.append("search", search);
      }

      const res = await fetch(`/api/library-shop?${params.toString()}`, { method: "GET",
         headers: {
      "Authorization": `Bearer ${token}`, // pass token here
    },

       });
      if (!res.ok) throw new Error("Failed to fetch libraries");
      return res.json();
    };


// Get librarian by ID
export const getLibraryById = async (id) => {
  const res = await fetch(`/api/library-shop/${id}`, { method: "GET" });
  if (!res.ok) throw new Error("Failed to fetch librarian");
  return res.json();
};

// Create librarian
export const createLibrary = async (data) => {
  const res = await fetch("/api/library-shop", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create librarian");
  return res.json();
};

// Update librarian
export const updateLibrary = async (id, data) => {
  const res = await fetch(`/api/library-shop/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update librarian");
  return res.json();
};

export const updateStatus = async (id, data) => {
  const res = await fetch(`/api/library-shop/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update librarian");
  return res.json();
};

// Delete librarian
export const deleteLibrary = async (id) => {
  const res = await fetch(`/api/library-shop/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete librarian");
  return res.json();
};


export const  getLibCount = async () => {
  const res = await fetch("/api/lib-analytics", { method: "GET" });
  if (!res.ok) throw new Error("Failed to fetch libraries");
  return res.json();
};