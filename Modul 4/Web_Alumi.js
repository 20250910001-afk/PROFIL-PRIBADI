
$(document).ready(function () {

    $("#search").on("keyup", function () {

        let keyword = $(this).val().toLowerCase();
        let jumlah = 0;

        $(".card").each(function () {

            let nama = $(this).find("h3").text().toLowerCase();

            if (nama.includes(keyword)) {
                $(this).show();
                jumlah++;
            } else {
                $(this).hide();
            }

        });

        $("#notFound").toggle(jumlah === 0);

    });

    $("#filterJurusan").on("change", function () {

        let jurusan = $(this).val();
        let keyword = $("#search").val().toLowerCase();
        let jumlah = 0;

        $(".card").each(function () {

            let nama = $(this).find("h3").text().toLowerCase();
            let dataJurusan = $(this).data("jurusan");

            let cocokNama = nama.includes(keyword);
            let cocokJurusan =
                jurusan === "" || dataJurusan === jurusan;

            if (cocokNama && cocokJurusan) {
                $(this).show();
                jumlah++;
            } else {
                $(this).hide();
            }

        });

        $("#notFound").toggle(jumlah === 0);

    });


    $("#contactForm").submit(function (event) {

        event.preventDefault();

        let nama = $("#nama").val();

        alert("Terima kasih " + nama +
            ", pesan kamu berhasil dikirim!");

        $(this)[0].reset();

    });


    $("nav a").click(function () {

        let tujuan = $(this).attr("href");

        $("html, body").animate({
            scrollTop: $(tujuan).offset().top - 70
        }, 700);

        <script src="script.js"></script>

    });

});
