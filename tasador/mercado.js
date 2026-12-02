/*
 * HUB TECH · Tasador de seminuevos · VALORES DE MERCADO (Quito)
 * ------------------------------------------------------------------
 * Cada valor es el PRECIO DE VENTA ENTRE PARTICULARES en Quito (USD) de un
 * equipo seminuevo en buen estado, liberado, sin reparaciones y con batería
 * sana. NO es lo que se paga al recibirlo: la app descuenta el margen de la
 * tienda y el estado del equipo.
 *
 * Fuentes (relevadas el 2 dic 2026):
 *   · Facebook Marketplace Quito: ~300 anuncios activos (mediana por modelo,
 *     sin anuncios de $0/$1, repuestos, "vendo o cambio" sin precio ni
 *     tiendas que publican equipos sellados).
 *   · MercadoLibre Ecuador, sección Usados.
 *   · Precios open box de tiendas de Quito (Bestech, Tech To Go, Altagama),
 *     que suelen estar 15–25 % sobre el precio entre particulares.
 *   · Modelos sin anuncios suficientes: estimados desde el precio nuevo en
 *     Ecuador y la curva de depreciación de su marca.
 *
 * conf: "alta" = 5+ anuncios comparables · "media" = pocos anuncios o tiendas ·
 *       "baja" = estimado (verifica en vivo antes de ofertar).
 * gama: "apple" | "premium" | "media"  → define el margen por defecto.
 *
 * Para actualizar: cambia los números y la fecha. La app también permite
 * corregir un valor desde la pantalla (se guarda en ese navegador).
 */
window.TASADOR_MERCADO = {
  fecha: "2026-12-02",
  ciudad: "Quito",
  equipos: [
    // ───────────── Apple ─────────────
    { marca: "Apple", modelo: "iPhone 17 Pro Max", anio: 2025, gama: "apple", conf: "alta",  precios: { "256GB": 1150, "512GB": 1250, "1TB": 1340, "2TB": 1450 } },
    { marca: "Apple", modelo: "iPhone 17 Pro",     anio: 2025, gama: "apple", conf: "alta",  precios: { "256GB": 1080, "512GB": 1170, "1TB": 1260 } },
    { marca: "Apple", modelo: "iPhone Air",        anio: 2025, gama: "apple", conf: "baja",  precios: { "256GB": 780, "512GB": 850, "1TB": 920 } },
    { marca: "Apple", modelo: "iPhone 17",         anio: 2025, gama: "apple", conf: "media", precios: { "256GB": 720, "512GB": 790 } },
    { marca: "Apple", modelo: "iPhone 16e",        anio: 2025, gama: "apple", conf: "media", precios: { "128GB": 420, "256GB": 470, "512GB": 520 } },
    { marca: "Apple", modelo: "iPhone 16 Pro Max", anio: 2024, gama: "apple", conf: "media", precios: { "256GB": 840, "512GB": 900, "1TB": 960 } },
    { marca: "Apple", modelo: "iPhone 16 Pro",     anio: 2024, gama: "apple", conf: "media", precios: { "128GB": 680, "256GB": 730, "512GB": 790, "1TB": 850 } },
    { marca: "Apple", modelo: "iPhone 16 Plus",    anio: 2024, gama: "apple", conf: "baja",  precios: { "128GB": 600, "256GB": 650, "512GB": 700 } },
    { marca: "Apple", modelo: "iPhone 16",         anio: 2024, gama: "apple", conf: "alta",  precios: { "128GB": 600, "256GB": 645, "512GB": 690 } },
    { marca: "Apple", modelo: "iPhone 15 Pro Max", anio: 2023, gama: "apple", conf: "alta",  precios: { "256GB": 660, "512GB": 710, "1TB": 760 } },
    { marca: "Apple", modelo: "iPhone 15 Pro",     anio: 2023, gama: "apple", conf: "media", precios: { "128GB": 550, "256GB": 580, "512GB": 620, "1TB": 660 } },
    { marca: "Apple", modelo: "iPhone 15 Plus",    anio: 2023, gama: "apple", conf: "baja",  precios: { "128GB": 500, "256GB": 540, "512GB": 580 } },
    { marca: "Apple", modelo: "iPhone 15",         anio: 2023, gama: "apple", conf: "alta",  precios: { "128GB": 455, "256GB": 500, "512GB": 540 } },
    { marca: "Apple", modelo: "iPhone 14 Pro Max", anio: 2022, gama: "apple", conf: "media", precios: { "128GB": 500, "256GB": 535, "512GB": 565, "1TB": 595 } },
    { marca: "Apple", modelo: "iPhone 14 Pro",     anio: 2022, gama: "apple", conf: "alta",  precios: { "128GB": 430, "256GB": 460, "512GB": 490, "1TB": 520 } },
    { marca: "Apple", modelo: "iPhone 14 Plus",    anio: 2022, gama: "apple", conf: "media", precios: { "128GB": 380, "256GB": 415, "512GB": 445 } },
    { marca: "Apple", modelo: "iPhone 14",         anio: 2022, gama: "apple", conf: "media", precios: { "128GB": 340, "256GB": 375, "512GB": 405 } },
    { marca: "Apple", modelo: "iPhone 13 Pro Max", anio: 2021, gama: "apple", conf: "media", precios: { "128GB": 420, "256GB": 455, "512GB": 485, "1TB": 515 } },
    { marca: "Apple", modelo: "iPhone 13 Pro",     anio: 2021, gama: "apple", conf: "media", precios: { "128GB": 370, "256GB": 400, "512GB": 430, "1TB": 460 } },
    { marca: "Apple", modelo: "iPhone 13",         anio: 2021, gama: "apple", conf: "alta",  precios: { "128GB": 280, "256GB": 330, "512GB": 360 } },
    { marca: "Apple", modelo: "iPhone 13 mini",    anio: 2021, gama: "apple", conf: "baja",  precios: { "128GB": 230, "256GB": 260, "512GB": 285 } },
    { marca: "Apple", modelo: "iPhone 12 Pro Max", anio: 2020, gama: "apple", conf: "media", precios: { "128GB": 300, "256GB": 330, "512GB": 355 } },
    { marca: "Apple", modelo: "iPhone 12 Pro",     anio: 2020, gama: "apple", conf: "baja",  precios: { "128GB": 250, "256GB": 270, "512GB": 290 } },
    { marca: "Apple", modelo: "iPhone 12",         anio: 2020, gama: "apple", conf: "media", precios: { "64GB": 190, "128GB": 210, "256GB": 230 } },
    { marca: "Apple", modelo: "iPhone 12 mini",    anio: 2020, gama: "apple", conf: "media", precios: { "64GB": 165, "128GB": 185, "256GB": 200 } },
    { marca: "Apple", modelo: "iPhone 11 Pro Max", anio: 2019, gama: "apple", conf: "baja",  precios: { "64GB": 200, "256GB": 220, "512GB": 235 } },
    { marca: "Apple", modelo: "iPhone 11 Pro",     anio: 2019, gama: "apple", conf: "media", precios: { "64GB": 155, "256GB": 175, "512GB": 190 } },
    { marca: "Apple", modelo: "iPhone 11",         anio: 2019, gama: "apple", conf: "alta",  precios: { "64GB": 130, "128GB": 148, "256GB": 165 } },
    { marca: "Apple", modelo: "iPhone SE (2022)",  anio: 2022, gama: "apple", conf: "baja",  precios: { "64GB": 110, "128GB": 130, "256GB": 150 } },

    // ───────────── Samsung ─────────────
    { marca: "Samsung", modelo: "Galaxy S25 Ultra",  anio: 2025, gama: "premium", conf: "alta",  precios: { "256GB": 740, "512GB": 790, "1TB": 830 } },
    { marca: "Samsung", modelo: "Galaxy S25 Edge",   anio: 2025, gama: "premium", conf: "baja",  precios: { "256GB": 560, "512GB": 610 } },
    { marca: "Samsung", modelo: "Galaxy S25+",       anio: 2025, gama: "premium", conf: "media", precios: { "256GB": 620, "512GB": 670 } },
    { marca: "Samsung", modelo: "Galaxy S25",        anio: 2025, gama: "premium", conf: "alta",  precios: { "128GB": 500, "256GB": 545, "512GB": 585 } },
    { marca: "Samsung", modelo: "Galaxy S25 FE",     anio: 2025, gama: "premium", conf: "media", precios: { "128GB": 420, "256GB": 460, "512GB": 500 } },
    { marca: "Samsung", modelo: "Galaxy S24 Ultra",  anio: 2024, gama: "premium", conf: "media", precios: { "256GB": 600, "512GB": 650, "1TB": 690 } },
    { marca: "Samsung", modelo: "Galaxy S24+",       anio: 2024, gama: "premium", conf: "media", precios: { "256GB": 480, "512GB": 520 } },
    { marca: "Samsung", modelo: "Galaxy S24",        anio: 2024, gama: "premium", conf: "alta",  precios: { "128GB": 410, "256GB": 440, "512GB": 470 } },
    { marca: "Samsung", modelo: "Galaxy S24 FE",     anio: 2024, gama: "premium", conf: "alta",  precios: { "128GB": 310, "256GB": 350, "512GB": 380 } },
    { marca: "Samsung", modelo: "Galaxy S23 Ultra",  anio: 2023, gama: "premium", conf: "alta",  precios: { "256GB": 465, "512GB": 540, "1TB": 580 } },
    { marca: "Samsung", modelo: "Galaxy S23+",       anio: 2023, gama: "premium", conf: "baja",  precios: { "256GB": 380, "512GB": 410 } },
    { marca: "Samsung", modelo: "Galaxy S23",        anio: 2023, gama: "premium", conf: "media", precios: { "128GB": 330, "256GB": 360, "512GB": 385 } },
    { marca: "Samsung", modelo: "Galaxy S23 FE",     anio: 2023, gama: "premium", conf: "baja",  precios: { "128GB": 230, "256GB": 260 } },
    { marca: "Samsung", modelo: "Galaxy S22 Ultra",  anio: 2022, gama: "premium", conf: "media", precios: { "128GB": 330, "256GB": 360, "512GB": 390, "1TB": 410 } },
    { marca: "Samsung", modelo: "Galaxy S22",        anio: 2022, gama: "premium", conf: "baja",  precios: { "128GB": 230, "256GB": 250 } },
    { marca: "Samsung", modelo: "Galaxy S21 Ultra",  anio: 2021, gama: "premium", conf: "baja",  precios: { "128GB": 240, "256GB": 260, "512GB": 280 } },
    { marca: "Samsung", modelo: "Galaxy S21 FE",     anio: 2022, gama: "premium", conf: "baja",  precios: { "128GB": 160, "256GB": 180 } },
    { marca: "Samsung", modelo: "Galaxy Z Fold7",    anio: 2025, gama: "premium", conf: "baja",  precios: { "256GB": 1050, "512GB": 1140, "1TB": 1230 } },
    { marca: "Samsung", modelo: "Galaxy Z Fold6",    anio: 2024, gama: "premium", conf: "baja",  precios: { "256GB": 750, "512GB": 820, "1TB": 880 } },
    { marca: "Samsung", modelo: "Galaxy Z Fold5",    anio: 2023, gama: "premium", conf: "media", precios: { "256GB": 470, "512GB": 500, "1TB": 540 } },
    { marca: "Samsung", modelo: "Galaxy Z Flip7",    anio: 2025, gama: "premium", conf: "baja",  precios: { "256GB": 600, "512GB": 660 } },
    { marca: "Samsung", modelo: "Galaxy Z Flip6",    anio: 2024, gama: "premium", conf: "alta",  precios: { "256GB": 480, "512GB": 515 } },
    { marca: "Samsung", modelo: "Galaxy Z Flip5",    anio: 2023, gama: "premium", conf: "media", precios: { "256GB": 330, "512GB": 360 } },
    { marca: "Samsung", modelo: "Galaxy Z Flip4",    anio: 2022, gama: "premium", conf: "media", precios: { "128GB": 190, "256GB": 210, "512GB": 230 } },
    { marca: "Samsung", modelo: "Galaxy A57 5G",     anio: 2026, gama: "media", conf: "baja",  precios: { "128GB": 370, "256GB": 400 } },
    { marca: "Samsung", modelo: "Galaxy A56 5G",     anio: 2025, gama: "media", conf: "baja",  precios: { "128GB": 300, "256GB": 330 } },
    { marca: "Samsung", modelo: "Galaxy A55 5G",     anio: 2024, gama: "media", conf: "media", precios: { "128GB": 220, "256GB": 240 } },
    { marca: "Samsung", modelo: "Galaxy A37 5G",     anio: 2026, gama: "media", conf: "baja",  precios: { "128GB": 300, "256GB": 330 } },
    { marca: "Samsung", modelo: "Galaxy A36 5G",     anio: 2025, gama: "media", conf: "baja",  precios: { "128GB": 250, "256GB": 280 } },
    { marca: "Samsung", modelo: "Galaxy A35 5G",     anio: 2024, gama: "media", conf: "media", precios: { "128GB": 195, "256GB": 215 } },
    { marca: "Samsung", modelo: "Galaxy A54 5G",     anio: 2023, gama: "media", conf: "baja",  precios: { "128GB": 150, "256GB": 170 } },
    { marca: "Samsung", modelo: "Galaxy A34 5G",     anio: 2023, gama: "media", conf: "media", precios: { "128GB": 105, "256GB": 120 } },
    { marca: "Samsung", modelo: "Galaxy A26 5G",     anio: 2025, gama: "media", conf: "baja",  precios: { "128GB": 185, "256GB": 205 } },
    { marca: "Samsung", modelo: "Galaxy A25 5G",     anio: 2024, gama: "media", conf: "media", precios: { "128GB": 125, "256GB": 140 } },
    { marca: "Samsung", modelo: "Galaxy A17",        anio: 2025, gama: "media", conf: "media", precios: { "128GB": 145, "256GB": 165 } },
    { marca: "Samsung", modelo: "Galaxy A16",        anio: 2024, gama: "media", conf: "media", precios: { "128GB": 95, "256GB": 110 } },
    { marca: "Samsung", modelo: "Galaxy A15",        anio: 2024, gama: "media", conf: "media", precios: { "128GB": 90, "256GB": 100 } },
    { marca: "Samsung", modelo: "Galaxy A07",        anio: 2025, gama: "media", conf: "baja",  precios: { "64GB": 80, "128GB": 95 } },
    { marca: "Samsung", modelo: "Galaxy A52 / A53",  anio: 2022, gama: "media", conf: "media", precios: { "128GB": 85, "256GB": 95 } },
    { marca: "Samsung", modelo: "Galaxy A14 / A05",  anio: 2023, gama: "media", conf: "media", precios: { "64GB": 55, "128GB": 65 } },

    // ───────────── Google ─────────────
    { marca: "Google", modelo: "Pixel 10 Pro XL", anio: 2025, gama: "premium", conf: "baja",  precios: { "256GB": 830, "512GB": 900 } },
    { marca: "Google", modelo: "Pixel 10 Pro",    anio: 2025, gama: "premium", conf: "baja",  precios: { "128GB": 700, "256GB": 750 } },
    { marca: "Google", modelo: "Pixel 10",        anio: 2025, gama: "premium", conf: "media", precios: { "128GB": 560, "256GB": 600 } },
    { marca: "Google", modelo: "Pixel 10a",       anio: 2026, gama: "premium", conf: "baja",  precios: { "128GB": 480, "256GB": 520 } },
    { marca: "Google", modelo: "Pixel 9 Pro XL",  anio: 2024, gama: "premium", conf: "baja",  precios: { "128GB": 560, "256GB": 600 } },
    { marca: "Google", modelo: "Pixel 9 Pro",     anio: 2024, gama: "premium", conf: "baja",  precios: { "128GB": 490, "256GB": 530 } },
    { marca: "Google", modelo: "Pixel 9",         anio: 2024, gama: "premium", conf: "baja",  precios: { "128GB": 370, "256GB": 400 } },
    { marca: "Google", modelo: "Pixel 9a",        anio: 2025, gama: "premium", conf: "baja",  precios: { "128GB": 320, "256GB": 350 } },
    { marca: "Google", modelo: "Pixel 8 Pro",     anio: 2023, gama: "premium", conf: "media", precios: { "128GB": 310, "256GB": 340 } },
    { marca: "Google", modelo: "Pixel 8",         anio: 2023, gama: "premium", conf: "media", precios: { "128GB": 230, "256GB": 255 } },
    { marca: "Google", modelo: "Pixel 8a",        anio: 2024, gama: "premium", conf: "baja",  precios: { "128GB": 210 } },
    { marca: "Google", modelo: "Pixel 7 Pro",     anio: 2022, gama: "premium", conf: "baja",  precios: { "128GB": 230, "256GB": 250 } },
    { marca: "Google", modelo: "Pixel 7",         anio: 2022, gama: "premium", conf: "alta",  precios: { "128GB": 205, "256GB": 225 } },
    { marca: "Google", modelo: "Pixel 7a",        anio: 2023, gama: "premium", conf: "media", precios: { "128GB": 185 } },
    { marca: "Google", modelo: "Pixel 6 / 6 Pro", anio: 2021, gama: "premium", conf: "media", precios: { "128GB": 170, "256GB": 190 } },
    { marca: "Google", modelo: "Pixel 6a",        anio: 2022, gama: "premium", conf: "media", precios: { "128GB": 150 } },

    // ───────────── Xiaomi / Redmi / POCO ─────────────
    { marca: "Xiaomi", modelo: "Xiaomi 17T Pro",        anio: 2026, gama: "premium", conf: "baja",  precios: { "512GB": 640, "1TB": 700 } },
    { marca: "Xiaomi", modelo: "Xiaomi 17T",            anio: 2026, gama: "premium", conf: "baja",  precios: { "256GB": 480, "512GB": 520 } },
    { marca: "Xiaomi", modelo: "Xiaomi 15T Pro",        anio: 2025, gama: "premium", conf: "media", precios: { "256GB": 560, "512GB": 610, "1TB": 650 } },
    { marca: "Xiaomi", modelo: "Xiaomi 15T",            anio: 2025, gama: "premium", conf: "media", precios: { "256GB": 410, "512GB": 440 } },
    { marca: "Xiaomi", modelo: "Xiaomi 15",             anio: 2025, gama: "premium", conf: "baja",  precios: { "256GB": 500, "512GB": 540 } },
    { marca: "Xiaomi", modelo: "Xiaomi 14T Pro",        anio: 2024, gama: "premium", conf: "alta",  precios: { "256GB": 390, "512GB": 420, "1TB": 450 } },
    { marca: "Xiaomi", modelo: "Xiaomi 14T",            anio: 2024, gama: "premium", conf: "alta",  precios: { "256GB": 360, "512GB": 385 } },
    { marca: "Xiaomi", modelo: "Xiaomi 13T / 13T Pro",  anio: 2023, gama: "premium", conf: "baja",  precios: { "256GB": 260, "512GB": 300 } },
    { marca: "Xiaomi", modelo: "Redmi Note 17 Pro+",    anio: 2026, gama: "media", conf: "baja",  precios: { "256GB": 300, "512GB": 330 } },
    { marca: "Xiaomi", modelo: "Redmi Note 17 Pro",     anio: 2026, gama: "media", conf: "baja",  precios: { "256GB": 260, "512GB": 285 } },
    { marca: "Xiaomi", modelo: "Redmi Note 17",         anio: 2026, gama: "media", conf: "media", precios: { "128GB": 190, "256GB": 210 } },
    { marca: "Xiaomi", modelo: "Redmi Note 15 Pro+",    anio: 2025, gama: "media", conf: "baja",  precios: { "256GB": 280, "512GB": 300 } },
    { marca: "Xiaomi", modelo: "Redmi Note 15 Pro",     anio: 2025, gama: "media", conf: "media", precios: { "256GB": 255, "512GB": 280 } },
    { marca: "Xiaomi", modelo: "Redmi Note 15",         anio: 2025, gama: "media", conf: "media", precios: { "128GB": 165, "256GB": 185 } },
    { marca: "Xiaomi", modelo: "Redmi Note 14 Pro+",    anio: 2025, gama: "media", conf: "baja",  precios: { "256GB": 240, "512GB": 260 } },
    { marca: "Xiaomi", modelo: "Redmi Note 14 Pro",     anio: 2025, gama: "media", conf: "media", precios: { "256GB": 210, "512GB": 230 } },
    { marca: "Xiaomi", modelo: "Redmi Note 14",         anio: 2025, gama: "media", conf: "baja",  precios: { "128GB": 120, "256GB": 135 } },
    { marca: "Xiaomi", modelo: "Redmi Note 13 Pro+",    anio: 2024, gama: "media", conf: "baja",  precios: { "256GB": 210, "512GB": 230 } },
    { marca: "Xiaomi", modelo: "Redmi Note 13 Pro",     anio: 2024, gama: "media", conf: "alta",  precios: { "256GB": 155, "512GB": 175 } },
    { marca: "Xiaomi", modelo: "Redmi Note 13",         anio: 2024, gama: "media", conf: "media", precios: { "128GB": 80, "256GB": 90 } },
    { marca: "Xiaomi", modelo: "Redmi Note 12 / 12S",   anio: 2023, gama: "media", conf: "alta",  precios: { "128GB": 75, "256GB": 85 } },
    { marca: "Xiaomi", modelo: "Redmi Note 10 / 11",    anio: 2021, gama: "media", conf: "alta",  precios: { "64GB": 55, "128GB": 62 } },
    { marca: "Xiaomi", modelo: "Redmi 17 / 15C",        anio: 2026, gama: "media", conf: "baja",  precios: { "128GB": 120, "256GB": 140 } },
    { marca: "Xiaomi", modelo: "Redmi 14C / 13C",       anio: 2024, gama: "media", conf: "baja",  precios: { "128GB": 70, "256GB": 80 } },
    { marca: "Xiaomi", modelo: "POCO X8 Pro",           anio: 2026, gama: "media", conf: "media", precios: { "256GB": 360, "512GB": 390 } },
    { marca: "Xiaomi", modelo: "POCO F7 / F7 Pro",      anio: 2025, gama: "media", conf: "baja",  precios: { "256GB": 360, "512GB": 390 } },
    { marca: "Xiaomi", modelo: "POCO F6 Pro",           anio: 2024, gama: "media", conf: "media", precios: { "256GB": 290, "512GB": 315 } },
    { marca: "Xiaomi", modelo: "POCO X7 Pro",           anio: 2025, gama: "media", conf: "alta",  precios: { "256GB": 270, "512GB": 290 } },
    { marca: "Xiaomi", modelo: "POCO X7",               anio: 2025, gama: "media", conf: "media", precios: { "256GB": 230, "512GB": 250 } },
    { marca: "Xiaomi", modelo: "POCO X6 Pro",           anio: 2024, gama: "media", conf: "alta",  precios: { "256GB": 225, "512GB": 250 } },
    { marca: "Xiaomi", modelo: "POCO X6",               anio: 2024, gama: "media", conf: "media", precios: { "256GB": 175, "512GB": 190 } },

    // ───────────── Motorola ─────────────
    { marca: "Motorola", modelo: "Razr 60 Ultra",     anio: 2025, gama: "premium", conf: "baja",  precios: { "512GB": 640 } },
    { marca: "Motorola", modelo: "Razr 60",           anio: 2025, gama: "premium", conf: "baja",  precios: { "256GB": 370 } },
    { marca: "Motorola", modelo: "Razr 50 Ultra",     anio: 2024, gama: "premium", conf: "baja",  precios: { "512GB": 400 } },
    { marca: "Motorola", modelo: "Edge 70",           anio: 2025, gama: "premium", conf: "media", precios: { "256GB": 400, "512GB": 430 } },
    { marca: "Motorola", modelo: "Edge 70 Fusion",    anio: 2026, gama: "media", conf: "alta",  precios: { "256GB": 375, "512GB": 400 } },
    { marca: "Motorola", modelo: "Edge 60 Pro",       anio: 2025, gama: "media", conf: "baja",  precios: { "256GB": 320, "512GB": 345 } },
    { marca: "Motorola", modelo: "Edge 60 Fusion",    anio: 2025, gama: "media", conf: "alta",  precios: { "256GB": 215, "512GB": 235 } },
    { marca: "Motorola", modelo: "Edge 50 Pro / Ultra", anio: 2024, gama: "media", conf: "baja", precios: { "256GB": 230, "512GB": 260 } },
    { marca: "Motorola", modelo: "Edge 50 Fusion",    anio: 2024, gama: "media", conf: "alta",  precios: { "256GB": 175, "512GB": 190 } },
    { marca: "Motorola", modelo: "Edge 40 / 30",      anio: 2023, gama: "media", conf: "media", precios: { "128GB": 120, "256GB": 140 } },
    { marca: "Motorola", modelo: "Moto G86",          anio: 2025, gama: "media", conf: "media", precios: { "256GB": 195 } },
    { marca: "Motorola", modelo: "Moto G85 / G84",    anio: 2024, gama: "media", conf: "media", precios: { "256GB": 150 } },
    { marca: "Motorola", modelo: "Moto G75 / G56",    anio: 2025, gama: "media", conf: "baja",  precios: { "256GB": 160 } },
    { marca: "Motorola", modelo: "Moto G35 / G34",    anio: 2024, gama: "media", conf: "baja",  precios: { "128GB": 100, "256GB": 115 } },
    { marca: "Motorola", modelo: "Moto G24 / G15",    anio: 2024, gama: "media", conf: "alta",  precios: { "128GB": 90, "256GB": 110 } },
    { marca: "Motorola", modelo: "Moto G06 / G05 / G04", anio: 2025, gama: "media", conf: "alta", precios: { "64GB": 65, "128GB": 80, "256GB": 95 } },
    { marca: "Motorola", modelo: "Moto E15 / E13",    anio: 2024, gama: "media", conf: "media", precios: { "64GB": 60 } },

    // ───────────── Honor ─────────────
    { marca: "Honor", modelo: "Magic7 Pro",       anio: 2025, gama: "premium", conf: "baja",  precios: { "512GB": 620 } },
    { marca: "Honor", modelo: "Honor 400",        anio: 2025, gama: "premium", conf: "media", precios: { "256GB": 380, "512GB": 410 } },
    { marca: "Honor", modelo: "Honor 200 / 200 Pro", anio: 2024, gama: "media", conf: "baja", precios: { "256GB": 250, "512GB": 280 } },
    { marca: "Honor", modelo: "Magic8 Lite",      anio: 2026, gama: "media", conf: "alta",  precios: { "256GB": 270, "512GB": 295 } },
    { marca: "Honor", modelo: "Magic7 Lite",      anio: 2025, gama: "media", conf: "media", precios: { "256GB": 200, "512GB": 215 } },
    { marca: "Honor", modelo: "Honor 400 Lite",   anio: 2025, gama: "media", conf: "baja",  precios: { "256GB": 180 } },
    { marca: "Honor", modelo: "X9c / X9b",        anio: 2025, gama: "media", conf: "baja",  precios: { "256GB": 180, "512GB": 200 } },
    { marca: "Honor", modelo: "X8d / X8c",        anio: 2025, gama: "media", conf: "media", precios: { "128GB": 130, "256GB": 145 } },
    { marca: "Honor", modelo: "X8b / X8a",        anio: 2023, gama: "media", conf: "media", precios: { "128GB": 70, "256GB": 85 } },
    { marca: "Honor", modelo: "X7b / X7a / X6b",  anio: 2023, gama: "media", conf: "alta",  precios: { "128GB": 70, "256GB": 85 } },

    // ───────────── Huawei ─────────────
    { marca: "Huawei", modelo: "Pura 80 / 80 Pro", anio: 2025, gama: "premium", conf: "media", precios: { "256GB": 680, "512GB": 740 } },
    { marca: "Huawei", modelo: "Pura 70 / 70 Pro", anio: 2024, gama: "premium", conf: "baja",  precios: { "256GB": 420, "512GB": 460 } },
    { marca: "Huawei", modelo: "Nova 13 / 13 Pro", anio: 2025, gama: "media", conf: "baja",  precios: { "256GB": 270, "512GB": 300 } },
    { marca: "Huawei", modelo: "Nova 12 / 12 SE",  anio: 2024, gama: "media", conf: "baja",  precios: { "256GB": 160 } },
    { marca: "Huawei", modelo: "Nova 11 / Y73",    anio: 2023, gama: "media", conf: "media", precios: { "128GB": 100, "256GB": 135 } },
    { marca: "Huawei", modelo: "Nova 9 / 9 SE",    anio: 2022, gama: "media", conf: "alta",  precios: { "128GB": 80 } },
    { marca: "Huawei", modelo: "Nova 8i / Y70",    anio: 2021, gama: "media", conf: "alta",  precios: { "128GB": 55 } },

    // ───────────── Otras marcas (estimados) ─────────────
    { marca: "Oppo",    modelo: "Reno 14 / 14 Pro",   anio: 2025, gama: "media", conf: "baja", precios: { "256GB": 300, "512GB": 330 } },
    { marca: "Oppo",    modelo: "A6 Pro / A5 Pro",    anio: 2025, gama: "media", conf: "baja", precios: { "256GB": 210 } },
    { marca: "Oppo",    modelo: "A6x / A5",           anio: 2025, gama: "media", conf: "baja", precios: { "128GB": 120 } },
    { marca: "Realme",  modelo: "Realme 15 Pro / 14 Pro+", anio: 2025, gama: "media", conf: "baja", precios: { "256GB": 260, "512GB": 285 } },
    { marca: "Realme",  modelo: "Realme C85 / C75",   anio: 2025, gama: "media", conf: "baja", precios: { "128GB": 110, "256GB": 130 } },
    { marca: "Vivo",    modelo: "V50 / V60",          anio: 2025, gama: "media", conf: "baja", precios: { "256GB": 270, "512GB": 295 } },
    { marca: "Vivo",    modelo: "Y29 / Y39",          anio: 2025, gama: "media", conf: "baja", precios: { "128GB": 110, "256GB": 125 } },
    { marca: "Tecno",   modelo: "Camon 40 Pro / 40",  anio: 2025, gama: "media", conf: "baja", precios: { "256GB": 180, "512GB": 200 } },
    { marca: "Tecno",   modelo: "Pova 7 / 7 Pro",     anio: 2025, gama: "media", conf: "baja", precios: { "256GB": 150 } },
    { marca: "Tecno",   modelo: "Spark 40 / 30",      anio: 2025, gama: "media", conf: "baja", precios: { "128GB": 85, "256GB": 100 } },
    { marca: "Infinix", modelo: "Note 50 Pro / 50",   anio: 2025, gama: "media", conf: "baja", precios: { "256GB": 160 } },
    { marca: "Infinix", modelo: "Hot 60 / Hot 50",    anio: 2025, gama: "media", conf: "baja", precios: { "128GB": 85, "256GB": 100 } },
    { marca: "ZTE",     modelo: "Blade V70 / A75",    anio: 2025, gama: "media", conf: "baja", precios: { "128GB": 70, "256GB": 85 } }
  ],

  /* Retención de valor por marca (fracción del precio NUEVO en Ecuador) según
     años desde el lanzamiento. Se usa para "Otro modelo" cuando no está en la lista. */
  curvas: {
    apple:   [0.80, 0.66, 0.53, 0.42, 0.32, 0.24, 0.18],
    premium: [0.68, 0.52, 0.40, 0.30, 0.22, 0.16, 0.12],
    media:   [0.60, 0.43, 0.31, 0.22, 0.15, 0.11, 0.08]
  }
};
