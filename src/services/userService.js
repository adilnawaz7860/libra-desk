// services/libraryService.js

// Get all librar-shop
export const getAllUsers = async (page, limit, status = "all", search = "") => {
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
  const res = await fetch("/api/user", { method: "GET",
      headers: {
      "Authorization": `Bearer ${token}`, // pass token here
    },
   });
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
};

// Get librarian by ID
export const getUserById = async (id) => {
  const res = await fetch(`/api/user/${id}`, { method: "GET" });
  if (!res.ok) throw new Error("Failed to fetch user");
  return res.json();
};

// Create librarian
export const createUser = async (data) => {
 

  const token = sessionStorage.getItem("adminToken"); // or localStorage, depending on where you store it

  const res = await fetch("/api/user", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`, // Pass token in Authorization header
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Failed to create user: ${errorText}`);
  }

  return res.json();
};


// Update librarian
export const updateUser = async (id, data) => {
  const res = await fetch(`/api/user/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update librarian");
  return res.json();
};

export const updateUserStatus = async (id, data) => {
  const res = await fetch(`/api/user/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update user");
  return res.json();
};

// Delete librarian
export const deleteUser = async (id) => {
  const res = await fetch(`/api/user/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete librarian");
  return res.json();
};


export const  getUserCount = async () => {
    const token = sessionStorage.getItem("adminToken"); // or localStorage, depending on where you store it

  const res = await fetch("/api/user-analytics", { method: "GET",
      headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`, // Pass token in Authorization header
    },
   });
  if (!res.ok) throw new Error("Failed to fetch libraries");
  return res.json();
};