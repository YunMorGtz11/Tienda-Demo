/* =====================================================================
   LISTA COMPLETA DE PRODUCTOS (IMÁGENES CORREGIDAS: p.image)
   ===================================================================== */

   const products = [

    // ------------------ 10 ELECTRÓNICA ------------------
    { id: 1, name: "Teclado Mecánico RGB", price: 899, category: "electronica", image: "https://selectsound.com.mx/cdn/shop/products/teclado-gamer-mecanico-dragon-pro-sg-t1-luz-rgb-466675_1080x1080.jpg?v=1696023318" },
    { id: 2, name: "Bocina Bluetooth Portátil", price: 699, category: "electronica", image: "https://m.media-amazon.com/images/I/61Ph+p48yJL._AC_SY300_SX300_QL70_ML2_.jpg" },
    { id: 3, name: "Webcam Full HD 1080p", price: 499, category: "electronica", image: "https://m.media-amazon.com/images/I/71eGb1FcyiL._AC_SY300_SX300_QL70_ML2_.jpg" },
    { id: 4, name: "Smartwatch Deportivo", price: 1299, category: "electronica", image: "https://m.media-amazon.com/images/I/61VhL9mDOuL._AC_SY450_.jpg" },
    { id: 5, name: "Memoria USB 128GB", price: 249, category: "electronica", image: "https://www.officedepot.com.mx/medias/75194.jpg-515ftw?context=bWFzdGVyfHJvb3R8NjM2OTh8aW1hZ2UvanBlZ3xhRFJrTDJneE1DODVOek0wT0Rnd09ESXhNamM0TG1wd1p3fGRiOGFhYzc2YzQ5ODVmNmQyYTRiZmM5ZmJlOTMzZWZmZTkyMDI5YTRjNWFkNGQ4NjM5MGFlMjhjZTE3YTIwNzM" },
    { id: 6, name: "Cargador Inalámbrico Rápido", price: 349, category: "electronica", image: "https://i.blogs.es/663ac6/base-anker/1366_2000.jpg" },
    { id: 7, name: "Laptop Ultrabook 14”", price: 8999, category: "electronica", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQvdwmtRaCbmupzYb25C-XBWBa1L5NGKUpbA&shttps://m.media-amazon.com/images/I/71h+P1cOmJL._AC_SX300_SY300_QL70_FMwebp_.jpg" },
    { id: 8, name: "Audífonos Over-Ear Pro", price: 1599, category: "electronica", image: "https://m.media-amazon.com/images/I/71dh6tyxONL._AC_SY300_SX300_QL70_ML2_.jpg" },
    { id: 9, name: "Monitor LED 24”", price: 1799, category: "electronica", image: "https://www.lg.com/content/dam/channel/wcms/mx/images/monitores/24mk430h-b_awm_enms_mx_c/gallery/large01.jpg?w=800" },
    { id: 10, name: "Mouse Gamer RGB", price: 399, category: "electronica", image: "https://m.media-amazon.com/images/I/61+OtcxTeGL._AC_SY300_SX300_QL70_ML2_.jpg" },

    // ------------------ 10 ROPA ------------------
    { id: 11, name: "Camisa Casual de Algodón", price: 299, category: "ropa", image: "https://i5.walmartimages.com/asr/1fe13eac-0a9b-4214-bbbb-16650cc2e150.17f0e886bee83715dac18c3a45e7a1a6.jpeg?odnHeight=612&odnWidth=612&odnBg=FFFFFF" },
    { id: 12, name: "Pantalón Jogger Unisex", price: 449, category: "ropa", image: "https://static2.goldengoose.com/public/Style/ECOMM/GUP02205.P002147-90498.jpg?im=Resize=(1200)" },
    { id: 13, name: "Gorra Negra Clásica", price: 199, category: "ropa", image: "https://www.sportcaps.com.mx/cdn/shop/files/7500326042782-1.jpg?v=1745284065&width=600" },
    { id: 14, name: "Tenis Deportivos Urbanos", price: 749, category: "ropa", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRud59HkYpZmRhCim_XB9bmpciupoHCO6CBfA&s" },
    { id: 15, name: "Sudadera térmica", price: 599, category: "ropa", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmHMMjqyd4gv5AvkO1dlYp5hQzCukK0CPeYQ&s" },
    { id: 16, name: "Shorts Deportivos", price: 199, category: "ropa", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-lhHfrlofUGiIap-SK9u3jHUZFE9fsvPWJQ&s" },
    { id: 17, name: "Chamarra de Invierno", price: 999, category: "ropa", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwrOfz0W_ov6jO8A-16doUN1BzrN1hzpmB9w&s" },
    { id: 18, name: "Calcetas Premium 3 Pares", price: 129, category: "ropa", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmbnuFn-frPMJNkF8GXsLj_a-YPPvwGEDJ4g&s" },
    { id: 19, name: "Playera Oversize Blanca", price: 179, category: "ropa", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqzEkILqQmbyPCq_H6fUrN98-oJYGITxS3_Q&s" },
    { id: 20, name: "Pants Deportivos", price: 399, category: "ropa", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs6om6CCF04W6Hdsa9L7_vN200I6QwN93diA&s" },

    // ------------------ 10 LIBROS ------------------
    { id: 21, name: "Guía de Python para Principiantes", price: 299, category: "libros", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwAWI9dHVKO5nYxH5gy5nhi09X6fM5Q_8xDA&s" },
    { id: 22, name: "El Arte de la Programación", price: 399, category: "libros", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi7ZTXTMDel48Hw3lsE8wBQJBKG4iGLUHubA&s" },
    { id: 23, name: "Historia Universal Ilustrada", price: 499, category: "libros", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQXeSGWqL9UpqigmZSCPYq6qHeuJj1uaS3ZA&s" },
    { id: 24, name: "Manual de Electrónica Básica", price: 259, category: "libros", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbtQNl7s82fd1We0QcxuQq5XH0QcQ_noMGdA&s" },
    { id: 25, name: "Aprende CSS desde Cero", price: 229, category: "libros", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9_T5zui8gkVJxFWenTr7rUW6bU-sajDGtug&s" },
    { id: 26, name: "Programación con Java Moderno", price: 349, category: "libros", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwUIGv_PLVaHRovmRbY-040oyxjm5p31Wg5Q&s" },
    { id: 27, name: "Física Básica para Estudiantes", price: 279, category: "libros", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRtSJYAt-GFbpvIfbSmp-oSqSL8VG7wwVrJg&s" },
    { id: 28, name: "Cuentos Fantásticos Ilustrados", price: 199, category: "libros", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9i3Hfl1gz91k1Aqxn4jWkiNbs4Io9uKvHIg&s" },
    { id: 29, name: "Matemáticas para Ingeniería", price: 549, category: "libros", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoUjEM_i1g7pAwkpRsSpXRCLhavqF155AKLQ&s" },
    { id: 30, name: "Guía para Aprender React", price: 299, category: "libros", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_16H9B6C6FkEHaeb684Jssr1yh958Qvx5Iw&s" },

    // ------------------ 10 ACCESORIOS ------------------
    { id: 31, name: "Reloj Clásico Unisex", price: 499, category: "accesorios", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkRbvUBAwz-FIUxC56DceEOiMn4PO4sxBF1A&s" },
    { id: 32, name: "Pulsera Minimalista Acero", price: 159, category: "accesorios", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6f0dVprjV9gRGpinzVTQz9O1FYKLNcbD0ZA&s" },
    { id: 33, name: "Collar de Plata 925", price: 699, category: "accesorios", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSeMV0bwb2psh48_bqMWUoxSXSiS_wlxGFXQ&s" },
    { id: 34, name: "Lentes de Sol UV400", price: 249, category: "accesorios", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCSrRrGDADOCvx8VNLyNpxXlX14aoY5qItJQ&s" },
    { id: 35, name: "Mochila Urbana Impermeable", price: 549, category: "accesorios", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVxif640o7kh6TiSa4YHIslYDJ5rfbj3ZUHQ&s" },
    { id: 36, name: "Cartera de Piel Sintética", price: 199, category: "accesorios", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThTUEiu8dGZwfTJr7X6yRHVsBaM0hLP8KPfg&s" },
    { id: 37, name: "Gafete Porta ID Premium", price: 129, category: "accesorios", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq69TJYOVmhrkIToB9-0uMM15HlvdsKHy4Mg&s" },
    { id: 38, name: "Anillo Ajustable Inoxidable", price: 149, category: "accesorios", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR48JFRBhS4PV6iJW4ZHKMeHEWQn6kmjxNPFg&s" },
    { id: 39, name: "Bolsa Tote Reforzada", price: 179, category: "accesorios", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-j_U5w6dfkBn-9wMHSl3M6A_Yf62h8EZTDQ&s" },
    { id: 40, name: "Cinturón Unisex Casual", price: 159, category: "accesorios", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIwocaTDQ4aKlfb3doj8DISBx27TFcGKc_3w&s" },

    // ------------------ 10 COCINA ------------------
    { id: 41, name: "Sartén Antiadherente 28cm", price: 349, category: "cocina", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFKpL-HN92Wvbg0IWsKLHfASxjDelqK1WkHg&s" },
    { id: 42, name: "Set de Cuchillos Premium", price: 499, category: "cocina", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHHAxuDJURObHp5Ds_oEQqOpGlUrltn2uWjw&s" },
    { id: 43, name: "Tabla de Corte de Bambú", price: 189, category: "cocina", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNmyOP3KshtOVdg1GD6DKxEaV8AQDdSramiQ&s" },
    { id: 44, name: "Olla de Acero Inoxidable", price: 399, category: "cocina", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWHamcmh_gY3w_IdgQD4MQDOgIarJMCX5EEw&s" },
    { id: 45, name: "Vaso Térmico 600ml", price: 249, category: "cocina", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDxPjlSEUm8HvMqt07v3NNleWTw2f1VS0AHw&s" },
    { id: 46, name: "Tostador de Pan Doble", price: 499, category: "cocina", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNIb0bRh_3rAy-lUzl64M9vwr--ChgWSTV6Q&s" },
    { id: 47, name: "Batidora Manual 5 Velocidades", price: 329, category: "cocina", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMXiuNVS9YaONwjebQGzAObG76Fy4iuE8fgA&s" },
    { id: 48, name: "Juego de Contenedores Herméticos", price: 259, category: "cocina", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGQAY2RN73h-OKN1yU-ll1qIoY4w8_FL1xMQ&s" },
    { id: 49, name: "Taza Cerámica Diseño Retro", price: 129, category: "cocina", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZVgM2N7eyZx3N3V3yDgd9XlylSkEf_TwTVQ&s" },
    { id: 50, name: "Airfryer 3.5 Litros", price: 1299, category: "cocina", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8nMIltHAEVVI3ySdghj9C8VxhdpmaUE68rw&s" },
    { id: 51, name: "Almohada Memory Foam", price: 399, category: "hogar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9_zFHQprogT5aIfpmK_DNYeIJ2NdUKD_4vw&s" },

    // ------------------ 10 HOGAR ------------------
    { id: 51, name: "Almohada Memory Foam", price: 399, category: "hogar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9_zFHQprogT5aIfpmK_DNYeIJ2NdUKD_4vw&s" },
    { id: 52, name: "Lámpara LED de Escritorio", price: 299, category: "hogar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwsMmwW_mc-y0wGN2I3yWF3bNJw6KqGghQVw&s" },
    { id: 53, name: "Cortinas Blackout", price: 459, category: "hogar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2t3G7rnp1G4322jLiB3NeHXL43H3R9W5fIQ&s" },
    { id: 54, name: "Espejo Decorativo Redondo", price: 349, category: "hogar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmLHeH-uL5AWcdrAkm-u0TYhI4aonFq5p5LQ&s" },
    { id: 55, name: "Difusor de Aroma USB", price: 199, category: "hogar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQT_D-zavGaxhE2nWxN6V0ZlRX2m2LY7ep9Qw&s" },
    { id: 56, name: "Organizador de Ropa", price: 179, category: "hogar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0eaiWeAVRD07tRdwtM3KD5Tyd594LVWc1Wg&s" },
    { id: 57, name: "Cobija Suave Microfibra", price: 299, category: "hogar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7Dq1ksjAErlTaUVlA85jRU5Q87-_ZtRg4-g&s" },
    { id: 58, name: "Tapete Decorativo Moderno", price: 349, category: "hogar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjKgskRllHbFVBKmhGVYPsnRETnexbloPPkg&s" },
    { id: 59, name: "Reloj de Pared Minimalista", price: 249, category: "hogar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAGaxeWt3MOhjKXbobxtkJLuPHsVgOMP6Zkg&s" },
    { id: 60, name: "Set de Velas Aromáticas", price: 199, category: "hogar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPf745PCiu3gi9owKFgbjFuHxP8DbwLeupyA&s" },
    // ------------------ 10 MASCOTAS ------------------
    { id: 61, name: "Croquetas Premium para Perro 5kg", price: 499, category: "mascotas", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHePOvEfXHP7DcpsxyDdd1hrlqP52vf5CBng&s" },
    { id: 62, name: "Juguete Pelota Indestructible", price: 149, category: "mascotas", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX6bYrrKJCV3d7soqzSqUI-3YLBZce2kew1w&s" },
    { id: 63, name: "Cama Acolchonada para Mascotas", price: 399, category: "mascotas", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvA-PBVRMtkbs3xlV2mWsWoaV1Luv4rKrIsQ&s" },
    { id: 64, name: "Plato Doble Antiderrame", price: 179, category: "mascotas", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkeAvraxjH1DTjWQVoyu4XfNJ6zbVE3BiL2Q&s" },
    { id: 65, name: "Rascador para Gato Deluxe", price: 499, category: "mascotas", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNvY3bkwYLPe4qFK1I5ev-WUcSL92PTUa84g&s" },
    { id: 66, name: "Collar Ajustable con Placa", price: 129, category: "mascotas", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDzMUfdO3SfLDYlZXK5NAgBukyIVdxMAdmVQ&s" },
    { id: 67, name: "Shampoo para Perros Hipoalergénico", price: 159, category: "mascotas", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc0I_awz52yiHeFUS1-GARwg0-WeRNHfeb3w&s" },
    { id: 68, name: "Transportadora de Mascotas", price: 599, category: "mascotas", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdYWXZFEedmk2r7iAEBikXFth9P2QjPK92VQ&s" },
    { id: 69, name: "Arena para Gato 6kg", price: 199, category: "mascotas", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxdeNs7VVk__C0M07bkQa75T2Iw1_CyRy-3g&s" },
    { id: 70, name: "Juguete Interactivo con Plumas", price: 139, category: "mascotas", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTLlpfdZAhCXEEYMG-7ityo-MNGwbjlyt8pg&s" },

    // ------------------ 10 BELLEZA ------------------
    { id: 70, name: "Juguete Interactivo con Plumas", price: 139, category: "mascotas", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTLlpfdZAhCXEEYMG-7ityo-MNGwbjlyt8pg&s" },
    { id: 71, name: "Plancha para Cabello Pro", price: 699, category: "belleza", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkRZSjkEMIaqrUtZLy1MAiMhzeM1WpCQcXNA&s" },
    { id: 72, name: "Secadora de Cabello 2000W", price: 499, category: "belleza", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNTSIGB1XYmfiqqDvJ7ttOW2R7HgYQ0EiPCg&s" },
    { id: 73, name: "Kit de Brochas Profesional", price: 299, category: "belleza", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6hBoKujcZHJ0zOtfEWQAYXczzYc4NsbxYKg&s" },
    { id: 74, name: "Paleta de Sombras 18 Colores", price: 249, category: "belleza", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLugGGcD7RLUGBRaNtX_bRh2LdSiqCoSlObA&s" },
    { id: 75, name: "Rímel Waterproof", price: 129, category: "belleza", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGTbj0XhNph2BN_Qrca0Mop0m8JE3XsE0ySA&s" },
    { id: 76, name: "Labial Mate Larga Duración", price: 119, category: "belleza", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSit7cqMa4Bf5D0evzB8KnaZSo2ZgMWfztvYQ&s" },
    { id: 77, name: "Crema Capilar Reparadora", price: 159, category: "belleza", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZiGUp9HDCDrSx4-9FInt6FmKm-wU6pFRf_A&s" },
    { id: 78, name: "Risador de Pestañas Premium", price: 99, category: "belleza", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLhNvCIwNzBR5GVtQfgLFuPS4BpFQ5NKsdiw&s" },
    { id: 79, name: "Espejo con Luz LED", price: 299, category: "belleza", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCj2EM3D4ovdGoYIPhPrGeVMAe8XKGtj161g&s" },
    { id: 80, name: "Peine Antiestático Profesional", price: 89, category: "belleza", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRysbq9ZfAFBG2bcNbZQbHO8Cyly2aeeCXoxg&s" },

    // ------------------ 10 SKINCARE ------------------
    { id: 81, name: "Serum de Ácido Hialurónico", price: 249, category: "skincare", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3GGcR11GnRmMv_YoCIAYGzzypYymXISrUEA&s" },
    { id: 82, name: "Crema Hidratante Facial", price: 199, category: "skincare", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBU0d4Yo8XEm5QKI_2QZnSPPxJp7S2emwUAg&s" },
    { id: 83, name: "Protector Solar FPS50", price: 219, category: "skincare", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSY9g6XIdJjgc0rtUtGvqFznUhbo_RvDzcfcw&s" },
    { id: 84, name: "Tónico Facial Antioxidante", price: 159, category: "skincare", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShQ-GQ8cstvFIIuUbdM3Ic65mDrhX4EQHOMg&s" },
    { id: 85, name: "Mascarilla de Arcilla Detox", price: 129, category: "skincare", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2QEJifuPHu7YODIC9uxkQyf9EYYgwgjAe8g&s" },
    { id: 86, name: "Exfoliante Facial Suave", price: 149, category: "skincare", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5JMM37lAyc8iX8-H6pTQKal0TW_n_rY6UJw&s" },
    { id: 87, name: "Crema Corporal Hidratante", price: 179, category: "skincare", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8bBbnn-EbcAenbkIQjXoNALHjPeGYm39GAQ&s" },
    { id: 88, name: "Gel Facial Aloe Vera", price: 119, category: "skincare", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_RQ9rjw4iocO5terE4JhTWfasFwIpwGBfGQ&s" },
    { id: 89, name: "Bálsamo Labial Nutritivo", price: 89, category: "skincare", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwKCYRrsS0Sx42VxpOdRtXsXrxCyUszGswQA&s" },
    { id: 90, name: "Aceite Facial Regenerador", price: 259, category: "skincare", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1DGR3_rrLdq3kAihNG904bP5itiqmLflSSg&s" },

];


/* =====================================================================
   VARIABLES GLOBALES
   ===================================================================== */
   let filteredCategory = "all";
   let searchQuery = "";
   let sortOption = "relevancia";
   let cart = [];
   
   /* ELEMENTOS DEL DOM */
   const productsContainer = document.getElementById("productsContainer");
   const searchInput = document.getElementById("searchInput");
   const sortSelect = document.getElementById("sortSelect");
   const cartBtn = document.getElementById("cartBtn");
   const cartPanel = document.getElementById("cartPanel");
   const closeCart = document.getElementById("closeCart");
   const cartItemsContainer = document.getElementById("cartItems");
   const cartCount = document.getElementById("cartCount");
   const subtotalDisplay = document.getElementById("subtotal");
   const toastContainer = document.getElementById("toastContainer");
   const payBtn = document.getElementById("payBtn");
   
   
   /* =====================================================================
      FUNCIONES AUXILIARES
      ===================================================================== */
   
   // Mezcla un array (Fisher-Yates)
   function shuffle(array) {
       let currentIndex = array.length, randomIndex;
   
       while (currentIndex !== 0) {
           randomIndex = Math.floor(Math.random() * currentIndex);
           currentIndex--;
           [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
       }
   
       return array;
   }
   
   
   /* =====================================================================
      FUNCION PARA MOSTRAR PRODUCTOS
      ===================================================================== */
   function renderProducts() {
       let list = [...products];
   
       if (filteredCategory !== "all") {
           list = list.filter(p => p.category === filteredCategory);
       } else {
           // Para "Todo", mezclamos los productos para que aparezcan distintos
           list = shuffle(list);
       }
   
       if (searchQuery.trim() !== "") {
           list = list.filter(p =>
               p.name.toLowerCase().includes(searchQuery.toLowerCase())
           );
       }
   
       if (sortOption === "menor") {
           list.sort((a, b) => a.price - b.price);
       } else if (sortOption === "mayor") {
           list.sort((a, b) => b.price - a.price);
       }
   
       productsContainer.innerHTML = "";
   
       if (list.length === 0) {
           productsContainer.innerHTML = `<p>No hay productos que coincidan.</p>`;
           return;
       }
   
       list.forEach(p => {
           const card = document.createElement("div");
           card.classList.add("product-card");
   
           card.innerHTML = `
               <img src="${p.image}">
               <h3>${p.name}</h3>
               <p>$${p.price.toFixed(2)}</p>
               <button class="add-btn" onclick="addToCart(${p.id})">Agregar</button>
           `;
   
           productsContainer.appendChild(card);
       });
   }
   
   
   /* =====================================================================
      FILTRO DE CATEGORÍAS
      ===================================================================== */
   document.querySelectorAll(".filter-btn").forEach(btn => {
       btn.addEventListener("click", () => {
           document.querySelectorAll(".filter-btn").forEach(x => x.classList.remove("active"));
           btn.classList.add("active");
   
           filteredCategory = btn.dataset.category;
           renderProducts();
       });
   });
   
   
   /* =====================================================================
      BUSCADOR
      ===================================================================== */
   searchInput.addEventListener("input", () => {
       searchQuery = searchInput.value;
       renderProducts();
   });
   
   
   /* =====================================================================
      ORDENAR POR
      ===================================================================== */
   sortSelect.addEventListener("change", () => {
       sortOption = sortSelect.value;
       renderProducts();
   });
   
   
   /* =====================================================================
      AGREGAR AL CARRITO
      ===================================================================== */
   function addToCart(id) {
       const product = products.find(p => p.id === id);
       const existing = cart.find(item => item.id === id);
   
       if (existing) {
           existing.qty++;
       } else {
           cart.push({ ...product, qty: 1 });
       }
   
       updateCart();
       showToast("Producto agregado al carrito");
   }
   
   
   /* =====================================================================
      ACTUALIZAR CARRITO
      ===================================================================== */
   function updateCart() {
       cartItemsContainer.innerHTML = "";
       let subtotal = 0;
   
       cart.forEach(item => {
           subtotal += item.price * item.qty;
   
           const div = document.createElement("div");
           div.classList.add("cart-item");
   
           div.innerHTML = `
               <img src="${item.image}">
               <div>
                   <h4>${item.name}</h4>
                   <p>$${item.price.toFixed(2)}</p>
   
                   <div class="quantity-controls">
                       <button onclick="changeQty(${item.id}, -1)">-</button>
                       <span>${item.qty}</span>
                       <button onclick="changeQty(${item.id}, 1)">+</button>
                   </div>
   
                   <button onclick="removeItem(${item.id})" style="margin-top:6px;color:#ff6b6b;background:none;border:none;cursor:pointer;">
                       Eliminar
                   </button>
               </div>
           `;
   
           cartItemsContainer.appendChild(div);
       });
   
       cartCount.textContent = cart.reduce((a, b) => a + b.qty, 0);
       subtotalDisplay.textContent = `$${subtotal.toFixed(2)}`;
   }
   
   
   /* =====================================================================
      CAMBIAR CANTIDAD
      ===================================================================== */
   function changeQty(id, amount) {
       const item = cart.find(i => i.id === id);
   
       if (!item) return;
   
       item.qty += amount;
   
       if (item.qty <= 0) {
           cart = cart.filter(i => i.id !== id);
       }
   
       updateCart();
   }
   
   
   /* =====================================================================
      ELIMINAR ARTÍCULO
      ===================================================================== */
   function removeItem(id) {
       cart = cart.filter(i => i.id !== id);
       updateCart();
       showToast("Producto eliminado");
   }
   
   
   /* =====================================================================
      ABRIR / CERRAR CARRITO
      ===================================================================== */
   cartBtn.addEventListener("click", () => {
       cartPanel.classList.add("open");
   });
   
   closeCart.addEventListener("click", () => {
       cartPanel.classList.remove("open");
   });
   
   
   /* =====================================================================
      TOAST
      ===================================================================== */
   function showToast(msg) {
       const toast = document.createElement("div");
       toast.classList.add("toast");
       toast.textContent = msg;
   
       toastContainer.appendChild(toast);
   
       setTimeout(() => {
           toast.remove();
       }, 2500);
   }
   
   
   /* =====================================================================
      FUNCIONALIDAD PAGAR
      ===================================================================== */
   payBtn.addEventListener("click", () => {
       if (cart.length === 0) {
           showToast("El carrito está vacío");
           return;
       }
   
       const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
       showToast(`¡Pago realizado! Subtotal: $${subtotal.toFixed(2)}`);
       cart = [];
       updateCart();
       cartPanel.classList.remove("open");
   });
   
   
   /* =====================================================================
      INICIALIZAR
      ===================================================================== */
   renderProducts();

