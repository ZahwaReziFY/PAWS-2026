document.addEventListener("DOMContentLoaded", () => {
    const featuredMovies = [
        {
            title: "Krusty Krab: Rahasia di Balik Brankas Formula",
            description: "Sebuah film dokumenter investigasi kelam mengenai obsesi Plankton mencuri resep rahasia, serta konspirasi harga Krabby Patty yang dimanipulasi oleh Tuan Krabs.",
            image: "https://i.pinimg.com/1200x/33/14/77/33147706e79acbcc800f136df631db81.jpg"
        },
        {
            title: "Krisis Penuaan Dini: Kutukan Gas Plankton",
            description: "Kepanikan massal di Bikini Bottom setelah gas eksperimen Plankton mendadak membuat wajah semua orang menjadi keriput dan menua dalam sedetik.",
            image: "https://i.pinimg.com/1200x/fe/da/d4/fedad4515ca871a5d9f86ee2d2ccabfd.jpg"
        },
        {
            title: "Bikini Bottom Prasejarah: Penemuan Api Pertama",
            description: "Petualangan nenek moyang SpongeBob di zaman purba saat secara tidak sengaja menemukan keajaiban api pertama di bawah laut.",
            image: "https://i.pinimg.com/1200x/bd/8e/5d/bd8e5dc245fd89d5dffd6242df7b82d8.jpg"
        }
    ];

    let currentMovieIndex = 0;
    
    // Mengambil elemen-elemen DOM Hero Banner
    const heroBg = document.getElementById("hero-bg");
    const heroTitle = document.getElementById("hero-title");
    const heroDesc = document.getElementById("hero-desc");
    const heroContent = document.getElementById("hero-content");

    // Fungsi untuk mengganti konten banner dengan efek transisi memudar (fade)
    function changeHeroMovie() {
        currentMovieIndex = (currentMovieIndex + 1) % featuredMovies.length;
        const nextMovie = featuredMovies[currentMovieIndex];

        // Efek Keluar (Fade Out)
        heroBg.classList.add("opacity-0");
        heroContent.classList.add("opacity-0", "translate-y-2");

        // Tunggu efek selesai sebelum mengganti konten teks & gambar
        setTimeout(() => {
            heroBg.src = nextMovie.image;
            heroTitle.textContent = nextMovie.title;
            heroDesc.textContent = nextMovie.description;

            // Efek Masuk Kembali (Fade In)
            heroBg.classList.remove("opacity-0");
            heroBg.classList.add("opacity-35"); // Menjaga kecerahan background tetap low agar teks terbaca
            heroContent.classList.remove("opacity-0", "translate-y-2");
        }, 500); // Setengah jalan dari durasi transisi css
    }

    // Jalankan pergantian film otomatis setiap 6 detik sekali
    setInterval(changeHeroMovie, 4500);
    
    const playButton = document.getElementById("btn-play");
    if (playButton) {
        playButton.addEventListener("click", () => {
            const activeTitle = heroTitle.textContent.trim();
            alert(`Memutar Film: ${activeTitle}...\nSelamat menyaksikan di BikiniStream! 🍿`);
        });
    }

    const detailButtons = document.querySelectorAll(".btn-detail");
    detailButtons.forEach(button => {
        button.addEventListener("click", (event) => {
            const movieName = event.target.getAttribute("data-movie");
            let message = "";
            switch(movieName) {
                case "SpongeBob":
                    message = "Membuka detail episode SpongeBob SquarePants saat berburu ubur-ubur secara ilegal.";
                    break;
                case "Patrick":
                    message = "Membuka detail film dokumenter filosofis Patrick Star mengenai seni tidak melakukan apa-apa.";
                    break;
                case "Squidward":
                    message = "Membuka konser spesial grup musik legendaris pimpinan Squidward Tentacles di Bubble Bowl.";
                    break;
                default:
                    message = "Membuka detail informasi film.";
            }
            alert(message);
        });
    });
});