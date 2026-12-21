
const SUPABASE_URL = "https://yxmmjggykmujydfnpzbj.supabase.co";
const SUPABASE_KEY = "sb_publishable_ncEPRG3M8V6kkOBC1o6f4g_Ozm0Q903";

const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

async function isAdmin() {
  const { data: { user } } = await db.auth.getUser();
  if (!user) return false;

  const { data } = await db
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  return !
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const { error } = await db.auth.signInWithPassword({ email, password });

  if (error) return alert(error.message);

  if (await isAdmin()) {
    document.getElementById("loginBox").hidden = true;
    document.getElementById("dashboard").hidden = false;
    loadAdminMovies();
  } else {
    await db.auth.signOut();
    alert("Admin access denied.");
  }
}

async function publishMovie() {
  if (!(await isAdmin())) return alert("Admin access required.");

  const movie = {
    title: document.getElementById("title").value.trim(),
    category: document.getElementById("category").value.trim(),
    poster_url: document.getElementById("poster").value.trim(),
    download_url: document.getElementById("download").value.trim(),
    description: document.getElementById("description").value.trim()
  };

  if (!movie.title || !movie.category ||
      !movie.poster_url || !movie.download_url) {
    return alert("Fill all required fields.");
  }

  const { error } = await db.from("movies").insert(movie);

  if (error) return alert(error.message);

  alert("Movie published successfully!");
  loadAdminMovies();
}

async function loadAdminMovies() {
  const { data, error } = await db.from("movies")
    .select("*").order("created_at", { ascending: false });

  if (error) return alert(error.message);

  const list = document.getElementById("movieList");
  list.replaceChildren();

  data.forEach(movie => {
    const item = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = movie.title;

    const button = document.createElement("button");
    button.textContent = "Delete";
    button.onclick = () => deleteMovie(movie.id);

    item.append(title, button);
    list.append(item);
  });
}

async function deleteMovie(id) {
  if (!(await isAdmin())) return;
  if (!confirm("Delete this movie?")) return;

  const { error } = await db.from("movies").delete().eq("id", id);
  if (error) return alert(error.message);

  loadAdminMovies();
}

async function logout() {
  await db.auth.signOut();
  location.reload();
}
