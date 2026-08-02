<!DOCTYPE html>
<html lang="id">
<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>Twibbon CASIS 2026</title>

<link rel="stylesheet" href="style.css">

</head>


<body>


<div class="container">


<header>

<img src="assets/logo-osis.png" class="logo">

<h1>
TWIBBON CASIS 2026
</h1>

<p>
Are You Ready For The Next Journey?
</p>

</header>



<div class="card">


<div class="preview">


<img id="photo">


<video id="twibbon"
autoplay
muted
loop>

<source src="assets/twibbon.mov">

</video>


<div id="empty">
Upload Foto
</div>


</div>



<input 
type="file"
id="upload"
accept="image/*"
>



<div class="tools">

<button onclick="zoomIn()">
+
</button>

<button onclick="zoomOut()">
-
</button>

<button onclick="resetPhoto()">
Reset
</button>

</div>



<button class="generate"
onclick="renderVideo()">

✨ Buat Video

</button>



<a id="download">
⬇ Download

</a>



</div>




<div class="info">


<img src="assets/logo-sekolah.png">


<h2>
Sudah menggunakan twibbon
</h2>


<h1>
1254
</h1>


<p>
Peserta CASIS
</p>


</div>



</div>



<canvas id="canvas"
width="1080"
height="1920">
</canvas>



<script src="script.js"></script>

</body>
</html>