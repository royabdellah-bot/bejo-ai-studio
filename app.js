// Isi dua nilai ini dari Supabase > Project Settings > API Keys.
// Gunakan Project URL dan Publishable key (sb_publishable_...).
// Jangan pernah menaruh Secret key atau service_role di browser.
const SUPABASE_URL = "https://gxxgisqkylkqqsiydfrb.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_keZ-2SgIm6ciK8Jltlk7xg_BD9jVXRK";

const configured = SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("PASTE_") &&
  SUPABASE_PUBLISHABLE_KEY.startsWith("sb_publishable_");
const client = configured
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
  : null;

let mode = "login";
const $ = id => document.getElementById(id);
function message(id, text){ $(id).textContent = text; }
function setMode(next){
  mode = next;
  $("loginTab").classList.toggle("active",mode==="login");
  $("signupTab").classList.toggle("active",mode==="signup");
  $("authSubmit").textContent = mode==="login" ? "Masuk" : "Buat akun";
  $("password").autocomplete = mode==="login" ? "current-password" : "new-password";
}
$("loginTab").addEventListener("click",()=>setMode("login"));
$("signupTab").addEventListener("click",()=>setMode("signup"));
if(!configured) message("authMessage","Konfigurasi belum diisi. Isi Project URL dan Publishable Key pada app.js. Jangan kirim key rahasia ke chat.");
$("authForm").addEventListener("submit",async e=>{
  e.preventDefault();
  if(!client){message("authMessage","Project URL atau Publishable Key belum diatur di app.js.");return;}
  const email=$("email").value.trim(), password=$("password").value;
  $("authSubmit").disabled=true;
  try{
    const result = mode==="login"
      ? await client.auth.signInWithPassword({email,password})
      : await client.auth.signUp({email,password});
    if(result.error) throw result.error;
    if(mode==="signup" && !result.data.session){
      message("authMessage","Pendaftaran diterima. Periksa email untuk konfirmasi, lalu masuk setelah email dikonfirmasi.");
    }else{
      message("authMessage","Berhasil. Membuka workspace...");
      await refreshSession();
    }
  }catch(err){message("authMessage",err.message||"Terjadi kesalahan.");}
  finally{$("authSubmit").disabled=false;}
});
async function refreshSession(){
  if(!client)return;
  const {data:{session}}=await client.auth.getSession();
  $("authPanel").classList.toggle("hidden",!!session);
  $("appPanel").classList.toggle("hidden",!session);
  if(session){$("userEmail").textContent=session.user.email||"";await loadProjects();}
}
$("logoutBtn").addEventListener("click",async()=>{
  if(!client)return; await client.auth.signOut(); await refreshSession();
});
$("projectForm").addEventListener("submit",async e=>{
  e.preventDefault(); if(!client)return;
  const {data:{user}}=await client.auth.getUser();
  if(!user){message("projectMessage","Sesi login tidak ditemukan. Silakan masuk kembali.");return;}
  const row={user_id:user.id,title:$("title").value.trim(),project_type:$("type").value,description:$("description").value.trim()};
  const {error}=await client.from("projects").insert(row);
  if(error){message("projectMessage",error.message);return;}
  $("projectForm").reset();message("projectMessage","Proyek berhasil disimpan.");
  await loadProjects();
});
async function loadProjects(){
  const {data,error}=await client.from("projects").select("id,title,project_type,status,created_at").order("created_at",{ascending:false});
  if(error){$("projectsList").textContent="Gagal memuat proyek: "+error.message;return;}
  if(!data.length){$("projectsList").textContent="Belum ada proyek. Buat proyek pertama di atas.";return;}
  $("projectsList").innerHTML="";
  for(const p of data){
    const item=document.createElement("div");item.className="project";
    const title=document.createElement("strong");title.textContent=p.title;
    const meta=document.createElement("span");meta.className="muted";meta.textContent=p.project_type+" · "+p.status+" · "+new Date(p.created_at).toLocaleString("id-ID");
    item.append(title,meta);$("projectsList").append(item);
  }
}
if(client){client.auth.onAuthStateChange(()=>{refreshSession();});refreshSession();}
