
// 1. Ubah teks judul menu saat diklik
const titles = document.querySelectorAll(".section-title"); // document.querySelectorAll untuk mengambil semua elemen

titles.forEach(title => { //for each merupakan perintah untuk mengulang atau looping
    title.addEventListener("click", () => { //apa yang harus dilakukan ketika event terjadi, nah click merupakan salah satu eventnya
        title.textContent = "Silahkan dipilih!";
    });
});

// 2. Menampilkan alert ketika card menu diklik
const cards = document.querySelectorAll(".card"); //cardss merupakan isi semua element html card yang ada di bagian menu

cards.forEach(card => { //for each merupakan perintah untuk mengulang atau looping
    card.addEventListener("click", () => { //apa yang harus dilakukan ketika event terjadi, nah click merupakan salah satu eventnya
        const menuName = card.querySelector("h3").textContent;
        alert("Kamu memilih menu: " + menuName);
    });
});

// 3. Mengubah warna background header jika tombol ditekan

const header = document.querySelector("header");

if (header) {
    header.addEventListener("dblclick", () => { //
        header.style.backgroundColor = "#3b2f2f";
        header.style.color = "white";
    });
}

