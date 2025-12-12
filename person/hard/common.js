const SUPABASE_URL = "https://dstxcwwmamvxicyyiezl.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRzdHhjd3dtYW12eGljeXlpZXpsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUyODU4NjEsImV4cCI6MjA4MDg2MTg2MX0.n15VIU4ZM_BJlj4sKNjcGq0M_vFgGiLZoNcveOxorg8";

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// SIGNUP
async function createUser(name, email, password) {
  return await supabase.from("users").insert([{ name, email, password }]);
}


// common.js
async function loginUser(email, password) {
  return await supabase
    .from("users")
    .select("id, name")
    .eq("email", email) // Check 1
    .eq("password", password) // Check 2
    .single();
}

// NEW BLOG
async function createBlog(userId, title, content) {
  return await supabase
    .from("blogs")
    .insert([{ user_id: userId, title, content }]);
}

// UPDATE BLOG
async function updateBlog(blogId, title, content) {
  return await supabase
    .from("blogs")
    .update({ title, content })
    .eq("id", blogId);
}

// FETCH ALL BLOGS
async function getBlogs(uid) {
  return await supabase
    .from("blogs")
    .select("*")
    .eq("user_id", uid)
    .order("id", { ascending: false });
}
