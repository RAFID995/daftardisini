const client = window.supabase.createClient(
  "https://mdhycxcrnovzsirptiiw.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1kaHljeGNybm92enNpcnB0aWl3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgwNDU5MDUsImV4cCI6MjA5MzYyMTkwNX0.GBDiw7GUXOBbvpQxn_cdUWgbDNZaGENTLOPamhiqVQA"
);

// =======================
// SIMPAN PENDAFTARAN
// =======================

async function simpanPendaftaran() {

  const noPendaftaran = "P" + Date.now();

  const dataForm = {

    no_pendaftaran: noPendaftaran,
    username: document.getElementById("username").value,
    password: document.getElementById("password").value,

    nama_lengkap: document.getElementById("nama_lengkap").value,
    nama_panggilan: document.getElementById("nama_panggilan").value,
    jenis_kelamin: document.getElementById("jenis_kelamin").value,

    tempat_lahir: document.getElementById("tempat_lahir").value,
    tanggal_lahir: document.getElementById("tanggal_lahir").value,

    anak_ke: parseInt(document.getElementById("anak_ke").value) || 0,
    jumlah_saudara: parseInt(document.getElementById("jumlah_saudara").value) || 0,

    nama_ayah: document.getElementById("nama_ayah").value,
    nama_ibu: document.getElementById("nama_ibu").value,

    jalan: document.getElementById("jalan").value,
    desa: document.getElementById("desa").value,
    kecamatan: document.getElementById("kecamatan").value,
    kabupaten: document.getElementById("kabupaten").value,
    no_telp: document.getElementById("no_telp").value,

    nama_sekolah: document.getElementById("nama_sekolah").value,
    kelas: document.getElementById("kelas").value,
    alamat_sekolah: document.getElementById("alamat_sekolah").value
  };

  const { error } = await client
    .from("pendaftaran")
    .insert([dataForm]);

  if(error){
    alert(error.message);
  }else{
    alert(
      "Pendaftaran berhasil!\n\n" +
      "No Pendaftaran : " + noPendaftaran +
      "\nUsername dan Password anda mohon disimpan"
    );

    window.location.href = "login.html";
  }

}

// =======================
// LOGIN
// =======================

async function login() {

  const username = document.getElementById("login_username").value;
  const password = document.getElementById("login_password").value;

  const { data, error } = await client
    .from("pendaftaran")
    .select("*")
    .eq("username", username)
    .eq("password", password)
    .single();

  if(error || !data){
    alert("Login gagal");
  }else{

    localStorage.setItem("user", JSON.stringify(data));

    window.location.href = "data.html";
  }

}

// =======================
// TAMPIL DATA
// =======================

async function tampilData() {

  const user = JSON.parse(localStorage.getItem("user"));

  if(!user){
    window.location.href = "login.html";
    return;
  }

  document.getElementById("username_view").value = user.username;

  document.getElementById("nama_lengkap").value = user.nama_lengkap;
  document.getElementById("nama_panggilan").value = user.nama_panggilan;
  document.getElementById("jenis_kelamin").value = user.jenis_kelamin;

  document.getElementById("tempat_lahir").value = user.tempat_lahir;
  document.getElementById("tanggal_lahir").value = user.tanggal_lahir;

  document.getElementById("anak_ke").value = user.anak_ke;
  document.getElementById("jumlah_saudara").value = user.jumlah_saudara;

  document.getElementById("nama_ayah").value = user.nama_ayah;
  document.getElementById("nama_ibu").value = user.nama_ibu;

  document.getElementById("jalan").value = user.jalan;
  document.getElementById("desa").value = user.desa;
  document.getElementById("kecamatan").value = user.kecamatan;
  document.getElementById("kabupaten").value = user.kabupaten;
  document.getElementById("no_telp").value = user.no_telp;

  document.getElementById("nama_sekolah").value = user.nama_sekolah;
  document.getElementById("kelas").value = user.kelas;
  document.getElementById("alamat_sekolah").value = user.alamat_sekolah;

  document.getElementById("biaya_pendaftaran").value = user.biaya_pendaftaran || "";
  document.getElementById("infaq_bulanan").value = user.infaq_bulanan || "";
  document.getElementById("uang_makan").value = user.uang_makan || "";
  document.getElementById("uang_jajan").value = user.uang_jajan || "";

}
// =======================
// UPDATE DATA
// =======================

async function updateData() {

  const user = JSON.parse(localStorage.getItem("user"));

  const { error } = await client
    .from("pendaftaran")
    .update({

      nama_lengkap: document.getElementById("nama_lengkap").value,
      nama_panggilan: document.getElementById("nama_panggilan").value,
      jenis_kelamin: document.getElementById("jenis_kelamin").value,

      tempat_lahir: document.getElementById("tempat_lahir").value,
      tanggal_lahir: document.getElementById("tanggal_lahir").value,

      anak_ke: parseInt(document.getElementById("anak_ke").value) || 0,
      jumlah_saudara: parseInt(document.getElementById("jumlah_saudara").value) || 0,

      nama_ayah: document.getElementById("nama_ayah").value,
      nama_ibu: document.getElementById("nama_ibu").value,

      jalan: document.getElementById("jalan").value,
      desa: document.getElementById("desa").value,
      kecamatan: document.getElementById("kecamatan").value,
      kabupaten: document.getElementById("kabupaten").value,
      no_telp: document.getElementById("no_telp").value,

      nama_sekolah: document.getElementById("nama_sekolah").value,
      kelas: document.getElementById("kelas").value,
      alamat_sekolah: document.getElementById("alamat_sekolah").value,

      biaya_pendaftaran: parseInt(document.getElementById("biaya_pendaftaran").value) || 0,
      infaq_bulanan: parseInt(document.getElementById("infaq_bulanan").value) || 0,
      uang_makan: parseInt(document.getElementById("uang_makan").value) || 0,
      uang_jajan: parseInt(document.getElementById("uang_jajan").value) || 0

    })
    .eq("id", user.id);

  if(error){
    alert(error.message);
  } else {

    alert("Data berhasil diupdate");

  }

}

// =======================
// PRINT
// =======================

function printData(){
  window.print();
}