*{
box-sizing:border-box;
font-family:Arial,sans-serif;
}


body{

margin:0;

min-height:100vh;

display:flex;

justify-content:center;

align-items:center;


background:
linear-gradient(
rgba(0,0,0,.45),
rgba(0,0,0,.7)
),
url("assets/pantai.jpg");


background-size:cover;

color:white;

}



.container{

width:420px;

padding:20px;

text-align:center;

}



.logo{

width:90px;

}



.card{

padding:25px;

border-radius:30px;


background:
rgba(255,255,255,.15);


backdrop-filter:blur(15px);

}



.preview{

width:300px;

height:530px;

margin:auto;

overflow:hidden;

position:relative;

border-radius:25px;

background:black;

}



#photo{

position:absolute;

width:100%;

height:100%;

object-fit:cover;

z-index:1;

cursor:grab;

}



#twibbon{

position:absolute;

width:100%;

height:100%;

object-fit:cover;

z-index:2;

pointer-events:none;

}



#empty{

position:absolute;

top:50%;

width:100%;

z-index:3;

}



input{

margin:20px;

}



button{

border:none;

padding:12px 20px;

border-radius:30px;

cursor:pointer;

margin:5px;

font-size:16px;

}



.generate{

width:100%;

background:#ffc107;

}



#download{

display:block;

margin-top:20px;

color:white;

}



.info{

margin-top:25px;

padding:20px;

border-radius:25px;

background:
rgba(255,255,255,.15);

}



.info img{

width:80px;

}



#canvas{

display:none;

}