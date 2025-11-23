alert("Try to enter username or password to see the panda reacting to your actions.");
$(document).ready(function(){
			$(":text").focus(function(){
				$(".handl").css({
					transform: 'rotate(0deg)',
					bottom: '140px',
					left:'50px',
					height:'45px',
					width:'35px'
				});
				$(".handr").css({
					transform: 'rotate(0deg)',
					bottom: '185px',
					left:'250px',
					height:'45px',
					width:'35px'
				});
				$(".eyeball1").css({
					top: '20px',
					left: '13px'
				});
				$(".eyeball2").css({
					top: '20px',
					left: '8px'
				});
			});
			$(":password").focus(function(){
				$(".eyeball1").css({
					top: '10px',
					left: '10px'
				});
				$(".eyeball2").css({
					top: '10px',
					left: '10px'
				});
				$(".handl").css({
					transform: 'rotate(-150deg)',
					bottom: '215px',
					left:'105px',
					height:'90px',
					width:'40px'
				});
				$(".handr").css({
					transform: 'rotate(150deg)',
					bottom: '308px',
					left:'192px',
					height:'90px',
					width:'40px'
				});
			});
			// ... (Kode yang sudah ada di dalam $(document).ready(function(){...})

// Tambahkan kode ini di bawah logika fokus password
					
					$('#loginButton').click(function(){
						// Tindakan yang akan dilakukan setelah tombol Login ditekan.
						
						// Ganti URL di bawah ini dengan link yang sudah ada (misal: website universitas, Google, dll.)
						window.location.href = 'https://dalam-weld.vercel.app/'; 
						// <-- GANTI DENGAN LINK YANG DITUJU
						alert("Login Berhasil! Selamat datang di program selanjutnya.");
    
    // PENTING: Pastikan Anda menyertakan 'http://' atau 'https://' pada URL eksternal.
});

}); // penutup document ready
						// Opsi 1: Arahkan ke halaman baru (misalnya, dashboard.html)
						// window.location.href = 'dashboard.html';

						// Opsi 2: Tampilkan pesan sukses di halaman yang sama (tanpa redirect)
						// alert("Login Berhasil! Selamat datang di program selanjutnya.");
						// ... (Kode yang sudah ada di dalam $(document).ready(function(){...})

// Tambahkan kode ini di bawah logika fokus password
						
							
							// Atau, jika file Anda berada di folder yang berbeda, pastikan path-nya benar:
							// Contoh: window.location.href = 'pages/dashboard.html'; 
					

						 // penutup document ready

						// Opsi 3: Ganti seluruh konten di body (jika Anda tidak ingin membuat halaman baru)
						// $('body').html('<h1>Selamat Datang! Ini adalah halaman selanjutnya.</h1>');

						// Karena ini adalah demo interaktif, saya sarankan menggunakan alert atau redirect 
						// jika Anda sudah menyiapkan halaman 'dashboard.html'.
						// Saya akan gunakan alert agar tidak mengganggu demo Panda.
						//alert("Login Berhasil! Selamat datang di program selanjutnya."); 
						
						// Jika Anda ingin melanjutkan ke halaman lain:
						// window.location.href = 'dashboard.html'; 
		