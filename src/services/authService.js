

export const adminLogin = async (data) => {
  const res = await fetch("/api/auth/admin-sign", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create librarian");
  return res.json();
};


export const getCurrentUser = async (id) => {
   const token = sessionStorage.getItem("adminToken" || "token"); 
  const res = await fetch(`/api/auth/me`, { method: "GET",
     headers: {
      "Authorization": `Bearer ${token}`, // pass token here
    },
   });
  if (!res.ok) throw new Error("Failed to fetch librarian");
  return res.json();
};