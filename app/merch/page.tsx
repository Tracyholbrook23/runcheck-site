"use client";

import { useState, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { Reveal } from "../components/Reveal";
import SaleScroll from "./SaleScroll";
import ShopGrid, { type ShopItem } from "./ShopGrid";
import ClothingRailHero from "@/components/ui/product-rail-gallery";
import type { RailGarment } from "@/components/ui/product-rail-gallery";

type ProductImage = { src: string; alt: string };

type Colorway = {
  id: string;
  label: string;
  swatch: string;
  buyUrl: string;
  spinFrames: ProductImage[];
  modelShot?: ProductImage;
};

type Product = {
  id: string;
  name: string;
  badge: string;
  description: string;
  price: string;
  /** Original price, shown crossed out when the item is on sale. */
  compareAt?: string;
  priceNote: string;
  details: string[];
  colorways: Colorway[];
};

const SHOP_URL = "https://runcheck-shop.fourthwall.com/products";

const PRODUCTS: Product[] = [
  {
    id: "snapback",
    name: "RunCheck Snapback",
    badge: "In stock now",
    description:
      "The same snapback from the original run, now open to everyone. Structured mid-profile fit with a curved brim and the RunCheck logo stitched across the front.",
    price: "$27.99",
    compareAt: "$35.00",
    priceNote: "one size, adjustable strap",
    details: [
      "Structured mid-profile fit with a curved brim",
      "RunCheck logo, embroidered, not printed",
      "Adjustable snapback strap, one size fits most",
    ],
    colorways: [
      {
        id: "black",
        label: "Black",
        swatch: "#0a0a0a",
        buyUrl: `${SHOP_URL}/runcheck-snapback-hat-black`,
        spinFrames: [
          { src: "/merch/snapback-black.webp", alt: "RunCheck Snapback in black, front view" },
          { src: "/merch/snapback-black-left.webp", alt: "RunCheck Snapback in black, angled view showing the left panel" },
          { src: "/merch/snapback-black-back.webp", alt: "RunCheck Snapback in black, back view with strap" },
          { src: "/merch/snapback-black-right.webp", alt: "RunCheck Snapback in black, angled view showing the right panel" },
        ],
        modelShot: { src: "/merch/snapback-black-model.webp", alt: "RunCheck Snapback in black, worn on model" },
      },
      {
        id: "tan",
        label: "Tan",
        swatch: "#dcc9a3",
        buyUrl: `${SHOP_URL}/runcheck-snapback-hat-tan`,
        spinFrames: [
          { src: "/merch/snapback-tan.webp", alt: "RunCheck Snapback in tan with a navy brim, front view" },
          { src: "/merch/snapback-tan-left.webp", alt: "RunCheck Snapback in tan with a navy brim, angled view showing the left panel" },
          { src: "/merch/snapback-tan-back.webp", alt: "RunCheck Snapback in tan with a navy brim, back view with strap" },
          { src: "/merch/snapback-tan-right.webp", alt: "RunCheck Snapback in tan with a navy brim, angled view showing the right panel" },
        ],
        modelShot: { src: "/merch/snapback-tan-model.webp", alt: "RunCheck Snapback in tan with a navy brim, worn on model" },
      },
      {
        id: "white",
        label: "White",
        swatch: "#f5f5f5",
        buyUrl: `${SHOP_URL}/runcheck-snapback-hat-white`,
        spinFrames: [
          { src: "/merch/snapback-white.webp", alt: "RunCheck Snapback in white, front view" },
          { src: "/merch/snapback-white-angle.webp", alt: "RunCheck Snapback in white, angled view" },
          { src: "/merch/snapback-white-back.webp", alt: "RunCheck Snapback in white, back view with strap" },
        ],
      },
    ],
  },
  {
    id: "shorts",
    name: "RunCheck Logo Shorts",
    badge: "New drop",
    description:
      "Lightweight mesh basketball shorts with the RunCheck logo. Built for pickup runs, practice, and everyday wear.",
    price: "$30.00",
    compareAt: "$45.00",
    priceNote: "adult sizes 2XS to 6XL",
    details: [
      "Adult sizes 2XS to 6XL",
      "Lightweight, moisture-wicking recycled polyester with two-way stretch",
      "Elastic waistband with drawcord, regular fit",
    ],
    colorways: [
      {
        id: "black",
        label: "Black",
        swatch: "#0a0a0a",
        buyUrl: `${SHOP_URL}/runcheck-adult-logo-shorts-black`,
        spinFrames: [{ src: "https://imgproxy.fourthwall.dev/pGVMq3xkSOcEogoIeckXUzLR7LfDPw3IF1gFaEW-HAg/w:1920/sm:1/enc/F9XXqNYJDXAlga4r/Qp_qlIow9CAD_wW9/4FhtS6_1x4NoUvkJ/jyGl5y7QdLB4Dqzj/L_n60l0kbqJHoTSr/aJaXhnHLJOAai4pv/0mLAWXtVuX68EKCL/OGbVV8dUKQyzn-HM/k2Uz0SIJBuyMhvHY/Ru8cAgNAVL4kqbKE/3bs9Xr3w8pSBZeey/qlezk0ZP6i0ce9c7/C0giQzqfyrM9sf4q/O7bvD--OuMgQvXA5/Oj7g6fd9xNY.webp", alt: "RunCheck Logo Shorts in black, front view" }],
        modelShot: { src: "https://imgproxy.fourthwall.dev/oJ_FRjFaFXee200DALMx4ZEcrRN3ff8qJ5V5HsODNd8/w:1920/sm:1/enc/2AlcK0_oToh_T1Ko/1dxnrwAPZcvBXhjP/i29irx4eO6ZV2IBZ/pzDmzzhf8S_HeGZz/Y219gR0M2t6pz0sy/Pb_WpzYcy77j-Z6x/fFMRlJL8Uk4sOghx/6tKk3vUDjgNdSf9G/u5_JOVDMiV4IJsUx/9fgABHPsviGUoz96/qkWQx2cjv7HmZzUm/A-tgSYOzj7UHPSUp/18AShig_PZ7mWDMK/KddKT2Tj2jvL6ioX/nPqcbSLH0OE.webp", alt: "RunCheck Logo Shorts in black, worn on model" },
      },
      {
        id: "orange",
        label: "Orange",
        swatch: "#f26b2a",
        buyUrl: `${SHOP_URL}/runcheck-adult-logo-shorts-orange`,
        spinFrames: [{ src: "https://imgproxy.fourthwall.dev/r0A5Ajm88wTO7cdMp0ZB9sd4Q7Dchdkpiy8TJQMGvaY/w:1920/sm:1/enc/axoT37qRsj7_U2zV/7fGxP_eRaI4fYzJ_/M7sr165rbT_HOnHu/3EPOXjjq_9uEBNPw/abnt3kT0OiG5x7fI/BxorACzc49zvNRsM/e6NMBMtGPveipXoU/LbluxX9e7zuJb8p5/-0LCESobGlb3uLcI/ZYB6jN-r7REBT1Sq/O72lCQ08rYpGnc_7/ICpFAx5HRH672wLP/29vCKRABciBg29U4/gPZaIlS04BrIp9yr/W1rt3MMGtDw.webp", alt: "RunCheck Logo Shorts in orange, front view" }],
        modelShot: { src: "https://imgproxy.fourthwall.dev/kKfmjj5-5DmB_HafCwgsEU9ZrXwJHrrUqX8sBtbQrnE/w:1920/sm:1/enc/_Y7sAgb_q-6GI3ze/bPGJPz7A3BylWBe8/ij0UQ5xWQN58SQuF/yl_F6c4ETemMtE24/dofo09uHB__R1CUF/Q3Fxi32ljB-rUCGH/js02hCE-is99bk5m/ccsKBiLpg4inVPkZ/edH8HCAO0lf__328/B7k0U1n2lo8kAiWw/yrckZoEqxvx9Rg1j/YRFAtTPVmmQxEQ5L/XAytuU3Rz7eOhlk1/02qt_WW-uthlYIHd/t1y3d4gSTy0.webp", alt: "RunCheck Logo Shorts in orange, worn on model" },
      },
      {
        id: "blue",
        label: "Blue",
        swatch: "#2b5fee",
        buyUrl: `${SHOP_URL}/runcheck-adult-logo-shorts-blue`,
        spinFrames: [{ src: "https://imgproxy.fourthwall.dev/0AVc7GgjyPCp7aN6FqeB9wRB75NbIAoTdVNEnclPEj4/w:1920/sm:1/enc/f45ribaLGY0x3jEm/Pb8AKvg42U8GQUve/ztHgLJQe4OTvGexV/qtqZy0fpupMAgVdr/bJOurPueQmfOf009/_0U6COe6w56t-n7V/y3YauC3n_Q2OxsN4/EgF2zoVCFI6URMlV/FSrhFlB1VgUUPU7z/pTHBFGElEM4jXYwz/7iHRCVNCeMHoCHLx/7hhxEimlM3Vy2rQi/hc_iJKefTliuwqaB/Tlq178Um1dIo9LAi/DXtd2zXVNh0.webp", alt: "RunCheck Logo Shorts in blue, front view" }],
        modelShot: { src: "https://imgproxy.fourthwall.dev/Szwo5BeIzGhjAZmhh_-6fM3YSMjTPlYg494YLnsxOr0/w:1920/sm:1/enc/o1eEW6LbTgHsXJ8F/t1AI_sVgRReVZPEn/T52YcJf_EY32iQWf/PVjywHfhAru_EY_3/3e11WCRmrzh2mMZ-/EHomd3Y3YUYObMOY/5MoCpop0bBJURxZ5/_SV7Mff4E9jIbb_4/_IxJPgRIc3qSqrU2/jXSeut2-H-FZZVKf/2kaC8_EkqTWis_GX/LDCm9M9lZTZAWWhf/j6ABkxlSw65Uy0ij/wgqLXVpfh9v0bOBQ/qb9qgrD_g70.webp", alt: "RunCheck Logo Shorts in blue, worn on model" },
      },
    ],
  },
  {
    id: "youth-shorts",
    name: "RunCheck Youth Logo Shorts",
    badge: "New drop, youth sizes",
    description:
      "Lightweight mesh basketball shorts with the RunCheck logo, sized for young hoopers. Built for pickup runs, practice, and everyday wear.",
    price: "$30.00",
    compareAt: "$45.00",
    priceNote: "youth sizes 8 to 20",
    details: [
      "Youth sizes 8 to 20 (about 19 to 24 inch waist)",
      "Lightweight, moisture-wicking recycled polyester with two-way stretch",
      "Adjustable drawcord waistband, regular fit",
    ],
    colorways: [
      {
        id: "orange",
        label: "Orange",
        swatch: "#f26b2a",
        buyUrl: `${SHOP_URL}/runcheck-youth-logo-shorts-orange`,
        spinFrames: [
          { src: "https://imgproxy.fourthwall.dev/bP74Zk4tJkbb5JuawNOhef1ww5-8jOfNCMPj21s2AuU/w:1920/sm:1/enc/4HtyyEfLi1U5gk2d/YNDgHEs8LHkw7nLZ/tl_lMSKvoVuZRwqS/ZD8gBsKPtQGUdGdd/W1MWBWnmif2ge7Pw/-U9Im4BSJ3IGS9Mw/GzAe0ukbC1Z6Ahwy/rTc42xcc5hMsFBsb/CDDLAaUL5n0mQGK2/5U00VSP_bdcOHgGu/btFOYgV80sOdoXIC/jp-OVwcCfOSVJKTb/YxnoEOebX2liZMuu/bw7tqQPfK-u-a9PL/utK1gbfR39k.webp", alt: "RunCheck Youth Logo Shorts in orange, front view" },
          { src: "https://imgproxy.fourthwall.dev/KXco_OiopuC0LsIXvxGw3aFfuZcSf3onpr7uJcXdLUs/w:1920/sm:1/enc/D6pRmLDbumuRgEbz/_Ef-8k8sgRF4pbMu/sayYGvPwgPJ1ABFE/WTdgdNgYVgrJjjZP/J5ruLORreZ_uQ1o1/mv4wV8M4VUEJSGOo/msbqmdwO9Kjy4qdj/QPcJog1-Cp8VkMBK/6B46IbSKUvCim7dz/gk_KZeaHztTqhvHu/tT2haWORM4hHK2TK/3QO3JbqOJg4GbInF/Hof25MkJpaRoFlAH/EAXN_PbsuIQIX3Vu/EG2xd4xnWMU.webp", alt: "RunCheck Youth Logo Shorts in orange, back view" },
        ],
      },
      {
        id: "blue",
        label: "Blue",
        swatch: "#2b5fee",
        buyUrl: `${SHOP_URL}/runcheck-youth-logo-shorts-blue`,
        spinFrames: [
          { src: "https://imgproxy.fourthwall.dev/O4_CfBOP9mumNgGQk2n9iq7kBIZacFs0DYZKjvoTUPs/w:1920/sm:1/enc/lBTjMajvhlzn7dzK/fho2XdSifMiBVeKk/kjCeoFMHVn9Jir6i/RRZoIHHJgTUbMYuD/2dzGmhfvDC2ylhN7/HlbT6Ms2NacCvuKp/pwblg93krHG0JXti/qqwm9RoGip5oDZt5/DCuXtgeX2yj4q_h5/CIfaQ8dkgJdiRrKE/mqKpgEUujKjlPTzb/4JqIY2QUHlSk4zA5/A6oM1ElXzLO_zygE/PeVpdBfGPvqeHKHK/ZvacIU31vA8.webp", alt: "RunCheck Youth Logo Shorts in blue, front view" },
          { src: "https://imgproxy.fourthwall.dev/L7fgLx9nOYuN6tbHU_S5QqCDKwaaqo8ppgL7gUvyJ6w/w:1920/sm:1/enc/PEarw93h-PZt0w8D/VvzIbTq1jS5h8MT2/F9A5UCHE2lgxCP-d/eAicvIpJ0l2uLV7L/wpHa3kDCroGWpp4g/ZA0EhXzIZVBW8VYf/igGi-REJm5hnAZJB/x0HWA7XgGjfakWJ7/3KMcTesCOZiTrvXb/4h5Pw5Ew_2c5uDft/CScgYkBzzp_vw1-6/mo9gBvwq207s-nOL/68zlhJP2CZamxufx/JDne-iRfc7pE3igO/ElZWZdYWB2Y.webp", alt: "RunCheck Youth Logo Shorts in blue, back view" },
        ],
      },
      {
        id: "black",
        label: "Black",
        swatch: "#0a0a0a",
        buyUrl: `${SHOP_URL}/runcheck-youth-logo-shorts-black`,
        spinFrames: [
          { src: "https://imgproxy.fourthwall.dev/cMobEcLGf1-OFsZZeCi80TNGR2FYGDGIO0zcWa4SI-I/w:1920/sm:1/enc/elWCQYc98Re_nhJY/lc63iAd-uybB4v7M/YyNmRIYXrHm2jNHk/3cyDz2yFBaZ7Sxxn/Jh69IxgLIm2Phx8l/jASfCA2dRKkWPns2/nqi63sKhSVFSbsBQ/68ZpOZ_1wQwGKjks/a2myjoRGE0tmmuLy/WnuDYpqdK9JF69Rj/7phvD0uopMc97sHL/_fmLui_5jcAMF9-u/-RvdJkbioibMyb1x/p63typGws5jDc1dC/p9TAw_UAZFI.webp", alt: "RunCheck Youth Logo Shorts in black, front view" },
          { src: "https://imgproxy.fourthwall.dev/b7NQC-2Tg1TDUx4iCHqE3l-TrdXvq8GAMVI2nXPI8pE/w:1920/sm:1/enc/jGr1VmIuuniv2f2o/EudUe8-iZKBgnsM2/BDQM2z8wg43urj06/KuSeIbjD0t0zq4YP/mf-nfgRFR8VhyTma/MTA7SD4nwkAbglwZ/S4PMVhJCdlezr3WB/7-J37S5ePb8R03aj/6Z21oalu6kstQUOe/IvriR8U5q3F8zGcH/Hvtl_ppIyMOlHixI/KnPRvcmiVdMqW8rm/Jx6k-88Y2_2Tw1zm/Rb3lMkrc62S8UIcO/xnBznoHj6oE.webp", alt: "RunCheck Youth Logo Shorts in black, back view" },
        ],
      },
    ],
  },
  {
    id: "logo-tee",
    name: "RunCheck Logo Tee",
    badge: "New drop",
    description:
      "Super soft Bella+Canvas tee with the RunCheck logo on the chest. Lightweight, classic fit, and made for game day or any day.",
    price: "$24.99",
    priceNote: "pick your size at checkout",
    details: [
      "Super soft Bella+Canvas cotton",
      "Full-color RunCheck logo on the chest",
      "Lightweight, classic fit",
    ],
    colorways: [
      {
        id: "black",
        label: "Black",
        swatch: "#0a0a0a",
        buyUrl: `${SHOP_URL}/runcheck-logo-tee`,
        spinFrames: [
          { src: "/merch/tee-black.webp", alt: "RunCheck Logo Tee in black, front view" },
          { src: "/merch/tee-black-angle.webp", alt: "RunCheck Logo Tee in black, angled view" },
          { src: "/merch/tee-black-back.webp", alt: "RunCheck Logo Tee in black, back view" },
        ],
      },
      {
        id: "orange",
        label: "Orange",
        swatch: "#f26b2a",
        buyUrl: `${SHOP_URL}/runcheck-logo-tee-orange`,
        spinFrames: [
          { src: "/merch/tee-orange.webp", alt: "RunCheck Logo Tee in orange, front view" },
          { src: "/merch/tee-orange-angle.webp", alt: "RunCheck Logo Tee in orange, angled view" },
          { src: "/merch/tee-orange-back.webp", alt: "RunCheck Logo Tee in orange, back view" },
        ],
      },
      {
        id: "white",
        label: "White",
        swatch: "#f5f5f5",
        buyUrl: `${SHOP_URL}/runcheck-logo-tee-white`,
        spinFrames: [
          { src: "/merch/tee-white.webp", alt: "RunCheck Logo Tee in white, front view" },
          { src: "/merch/tee-white-angle.webp", alt: "RunCheck Logo Tee in white, angled view" },
          { src: "/merch/tee-white-back.webp", alt: "RunCheck Logo Tee in white, back view" },
        ],
      },
    ],
  },
  {
    id: "hoodie",
    name: "RunCheck Logo Hoodie",
    badge: "New drop",
    description:
      "Black AS Colour premium hoodie with the full RunCheck logo printed big on the front. Relaxed unisex fit, made for cold mornings at the court.",
    price: "$44.99",
    compareAt: "$59.99",
    priceNote: "unisex sizes S to 3XL",
    details: [
      "AS Colour premium heavyweight hoodie",
      "Full RunCheck logo printed big on the front",
      "Relaxed unisex fit, S to 3XL",
    ],
    colorways: [
      {
        id: "black",
        label: "Black",
        swatch: "#0a0a0a",
        buyUrl: `${SHOP_URL}/runcheck-logo-hoodie`,
        spinFrames: [
          { src: "/merch/grid/hoodie-black.webp", alt: "RunCheck Logo Hoodie in black, front view" },
          { src: "/merch/grid/hoodie-black-back.webp", alt: "RunCheck Logo Hoodie in black, back view" },
        ],
      },
    ],
  },
  {
    id: "beanie",
    name: "RunCheck Cuffed Beanie",
    badge: "New drop",
    description:
      "Black ribbed knit beanie with the RunCheck logo embroidered on the cuff. Warm, comfy, and built for early morning runs at the park.",
    price: "$21.99",
    compareAt: "$29.99",
    priceNote: "one size fits most",
    details: [
      "Ribbed knit with a folded cuff",
      "RunCheck logo embroidered on the cuff",
      "One size fits most",
    ],
    colorways: [
      {
        id: "black",
        label: "Black",
        swatch: "#0a0a0a",
        buyUrl: `${SHOP_URL}/runcheck-cuffed-beanie`,
        spinFrames: [
          { src: "/merch/grid/beanie-black.webp", alt: "RunCheck Cuffed Beanie in black, front view" },
          { src: "/merch/grid/beanie-black-2.webp", alt: "RunCheck Cuffed Beanie in black, side view" },
        ],
      },
    ],
  },
];

/* Clothing rail: cut-out photos on a 400 x 570 canvas in public/merch/rail. */
/* Every colorway as its own card for the Shop all grid, same order as Fourthwall. */
const SHOP_META: Record<string, { category: ShopItem["category"]; youth?: boolean; note: string; short: string; isNew?: boolean }> = {
  hoodie: { category: "Hoodies", note: "Unisex S to 3XL", short: "Logo Hoodie", isNew: true },
  beanie: { category: "Hats", note: "One size", short: "Cuffed Beanie", isNew: true },
  shorts: { category: "Shorts", note: "Adult 2XS to 6XL", short: "Adult Logo Shorts" },
  "youth-shorts": { category: "Shorts", youth: true, note: "Youth 8 to 20", short: "Youth Logo Shorts" },
  "logo-tee": { category: "Tees", note: "Unisex", short: "Logo Tee" },
  snapback: { category: "Hats", note: "One size", short: "Snapback" },
};
const SHOP_ORDER = ["hoodie", "beanie", "shorts", "youth-shorts", "logo-tee", "snapback"];
const SHOP_ITEMS: ShopItem[] = SHOP_ORDER.flatMap((pid) => {
  const p = PRODUCTS.find((x) => x.id === pid);
  const meta = SHOP_META[pid];
  if (!p || !meta) return [];
  return p.colorways.map((c) => ({
    id: `${p.id}-${c.id}`,
    name: `RunCheck ${meta.short}`,
    color: c.label,
    swatch: c.swatch,
    category: meta.category,
    youth: meta.youth,
    price: p.price,
    compareAt: p.compareAt,
    url: c.buyUrl,
    image: c.spinFrames[0].src,
    hoverImage: c.spinFrames[1]?.src,
    note: meta.note,
    isNew: meta.isNew,
  }));
});

const RAIL_ITEMS: RailGarment[] = [
  { id: "hoodie-black", name: "Logo Hoodie · Black", tag: "$44.99", description: "AS Colour premium hoodie with the full RunCheck logo printed big on the front. New drop, Black Friday 25% off.", details: ["Relaxed unisex fit", "S to 3XL"], image: "/merch/rail/hoodie-black.webp", backImage: "/merch/rail/hoodie-black-back.webp" },
  { id: "beanie-black", name: "Cuffed Beanie · Black", tag: "$21.99", description: "Ribbed knit beanie with the RunCheck logo embroidered on the cuff. New drop, Black Friday 27% off.", details: ["Embroidered logo", "One size fits most"], image: "/merch/rail/beanie-black.webp", backImage: "/merch/rail/beanie-black-2.webp" },
  { id: "tee-black", name: "Logo Tee · Black", tag: "$24.99", description: "Super soft Bella+Canvas tee with the RunCheck logo on the chest.", details: ["Bella+Canvas cotton", "Classic fit"], image: "/merch/rail/tee-black.webp", backImage: "/merch/rail/tee-black-back.webp" },
  { id: "snapback-black", name: "Snapback · Black", tag: "$27.99", description: "Structured snapback with the RunCheck logo embroidered on the front. Black Friday, 20% off.", details: ["Embroidered logo", "One size, adjustable"], image: "/merch/rail/snapback-black.webp", backImage: "/merch/rail/snapback-black-back.webp" },
  { id: "tee-orange", name: "Logo Tee · Orange", tag: "$24.99", description: "Super soft Bella+Canvas tee with the RunCheck logo on the chest.", details: ["Bella+Canvas cotton", "Classic fit"], image: "/merch/rail/tee-orange.webp", backImage: "/merch/rail/tee-orange-back.webp" },
  { id: "snapback-tan", name: "Snapback · Tan", tag: "$27.99", description: "Tan snapback with a navy brim and the RunCheck logo embroidered on the front. Black Friday, 20% off.", details: ["Embroidered logo", "One size, adjustable"], image: "/merch/rail/snapback-tan.webp", backImage: "/merch/rail/snapback-tan-back.webp" },
  { id: "tee-white", name: "Logo Tee · White", tag: "$24.99", description: "Super soft Bella+Canvas tee with the RunCheck logo on the chest.", details: ["Bella+Canvas cotton", "Classic fit"], image: "/merch/rail/tee-white.webp", backImage: "/merch/rail/tee-white-back.webp" },
  { id: "shorts-black", name: "Logo Shorts · Black", tag: "$30.00", description: "Lightweight mesh basketball shorts with the RunCheck logo. Adult sizes 2XS to 6XL. Black Friday, 33% off.", details: ["Adult 2XS to 6XL", "Moisture-wicking mesh"], image: "/merch/rail/shorts-black.webp" },
  { id: "shorts-orange", name: "Logo Shorts · Orange", tag: "$30.00", description: "Lightweight mesh basketball shorts with the RunCheck logo. Adult sizes 2XS to 6XL. Black Friday, 33% off.", details: ["Adult 2XS to 6XL", "Moisture-wicking mesh"], image: "/merch/rail/shorts-orange.webp" },
  { id: "shorts-blue", name: "Logo Shorts · Blue", tag: "$30.00", description: "Lightweight mesh basketball shorts with the RunCheck logo. Adult sizes 2XS to 6XL. Black Friday, 33% off.", details: ["Adult 2XS to 6XL", "Moisture-wicking mesh"], image: "/merch/rail/shorts-blue.webp" },
  { id: "snapback-white", name: "Snapback · White", tag: "$27.99", description: "White snapback with the RunCheck logo embroidered on the front. Black Friday, 20% off.", details: ["Embroidered logo", "One size, adjustable"], image: "/merch/rail/snapback-white.webp", backImage: "/merch/rail/snapback-white-back.webp" },
];

const RAIL_LINKS: Record<string, string> = {
  "hoodie-black": `${SHOP_URL}/runcheck-logo-hoodie`,
  "beanie-black": `${SHOP_URL}/runcheck-cuffed-beanie`,
  "tee-black": `${SHOP_URL}/runcheck-logo-tee`,
  "tee-orange": `${SHOP_URL}/runcheck-logo-tee-orange`,
  "tee-white": `${SHOP_URL}/runcheck-logo-tee-white`,
  "snapback-black": `${SHOP_URL}/runcheck-snapback-hat-black`,
  "snapback-tan": `${SHOP_URL}/runcheck-snapback-hat-tan`,
  "snapback-white": `${SHOP_URL}/runcheck-snapback-hat-white`,
  "shorts-black": `${SHOP_URL}/runcheck-adult-logo-shorts-black`,
  "shorts-orange": `${SHOP_URL}/runcheck-adult-logo-shorts-orange`,
  "shorts-blue": `${SHOP_URL}/runcheck-adult-logo-shorts-blue`,
};

const DRAG_STEP_PX = 70;

/* Black Friday banner shows through the end of Cyber Monday (Dec 1, 2026, Central time). */
const SALE_ENDS = new Date("2026-12-02T06:00:00Z");

const noSubscribe = () => () => {};

/* True until the sale ends. Hidden during server render so the page never shows a stale banner. */
function useSaleOn() {
  return useSyncExternalStore(noSubscribe, () => Date.now() < SALE_ENDS.getTime(), () => false);
}

function percentOff(price: string, compareAt: string) {
  const now = parseFloat(price.replace(/[^0-9.]/g, ""));
  const was = parseFloat(compareAt.replace(/[^0-9.]/g, ""));
  return Math.round((1 - now / was) * 100);
}

function ProductGallery({ colorway, priority }: { colorway: Colorway; priority: boolean }) {
  const [frame, setFrame] = useState(0);
  const [showModel, setShowModel] = useState(false);
  const dragState = useRef({ startX: 0, lastStepX: 0, dragging: false });

  const frames = colorway.spinFrames;

  function stepTo(dx: number) {
    const steps = Math.trunc(dx / DRAG_STEP_PX);
    if (steps === 0) return;
    setFrame((f) => {
      const next = (f - steps) % frames.length;
      return next < 0 ? next + frames.length : next;
    });
  }

  function onPointerDown(e: React.PointerEvent) {
    if (showModel) return;
    (e.target as Element).setPointerCapture(e.pointerId);
    dragState.current = { startX: e.clientX, lastStepX: e.clientX, dragging: true };
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!dragState.current.dragging) return;
    const dx = e.clientX - dragState.current.lastStepX;
    if (Math.abs(dx) >= DRAG_STEP_PX) {
      stepTo(dx);
      dragState.current.lastStepX = e.clientX;
    }
  }

  function onPointerUp() {
    dragState.current.dragging = false;
  }

  const model = colorway.modelShot;
  const current = showModel && model ? model : frames[Math.min(frame, frames.length - 1)];

  return (
    <div className="flex flex-col gap-4">
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className={`group relative aspect-square w-full rounded-3xl overflow-hidden merch-stage bg-white border border-black/10 select-none touch-pan-y ${
          showModel ? "" : "cursor-grab active:cursor-grabbing"
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current.src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12, ease: "linear" }}
            className="absolute inset-0"
          >
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              priority={priority}
              draggable={false}
              className={`object-cover pointer-events-none ${showModel ? "object-top" : ""}`}
            />
          </motion.div>
        </AnimatePresence>

        {!showModel && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-zinc-500 pointer-events-none">
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 9l-4 3 4 3M16 9l4 3-4 3" />
            </svg>
            Drag to spin
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        {frames.map((img, i) => (
          <button
            key={img.src}
            onClick={() => {
              setShowModel(false);
              setFrame(i);
            }}
            aria-label={`Show ${img.alt}`}
            className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
              !showModel && frame === i ? "border-orange-500" : "border-zinc-800 opacity-60 hover:opacity-100"
            }`}
          >
            <Image src={img.src} alt={img.alt} fill sizes="64px" className="object-cover" />
          </button>
        ))}
        {model && (
          <button
            onClick={() => setShowModel(true)}
            className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
              showModel ? "border-orange-500" : "border-zinc-800 opacity-60 hover:opacity-100"
            }`}
            aria-label="Show worn on model"
          >
            <Image src={model.src} alt={model.alt} fill sizes="64px" className="object-cover object-top" />
          </button>
        )}
      </div>
    </div>
  );
}

function ProductSpotlight({ product, index }: { product: Product; index: number }) {
  const [colorwayId, setColorwayId] = useState(product.colorways[0].id);
  const colorway = product.colorways.find((c) => c.id === colorwayId) ?? product.colorways[0];
  const Heading = index === 0 ? "h1" : "h2";
  const flip = index % 2 === 1;

  return (
    <section id={product.id} className={`max-w-6xl mx-auto px-6 ${index === 0 ? "pt-8" : "pt-24"} pb-24 w-full scroll-mt-28`}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <Reveal variant="scale" className={flip ? "lg:order-2" : ""}>
          <ProductGallery key={colorway.id} colorway={colorway} priority={index === 0} />
        </Reveal>

        <Reveal delay={100} className={flip ? "lg:order-1" : ""}>
          <div className="flex flex-col gap-6 lg:pt-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest mb-4" style={{ color: "#c2410c" }}>
                {product.badge}
              </p>
              <Heading className="merch-product-title text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-3">
                {product.name}
              </Heading>
              <p className="text-zinc-400 text-lg leading-8">
                {product.description}
              </p>
            </div>

            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-4xl font-extrabold text-white">{product.price}</span>
              {product.compareAt && (
                <>
                  <span className="text-xl text-zinc-500 line-through">{product.compareAt}</span>
                  <span className="text-sm font-bold uppercase tracking-wider" style={{ color: "#c2410c" }}>
                    {percentOff(product.price, product.compareAt)}% off
                  </span>
                </>
              )}
              <span className="text-sm text-zinc-500">{product.priceNote}</span>
            </div>

            <div className="flex flex-col gap-2.5">
              <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
                Color: <span className="text-zinc-300 normal-case tracking-normal">{colorway.label}</span>
              </p>
              <div className="flex items-center gap-3">
                {product.colorways.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setColorwayId(c.id)}
                    aria-label={`Select ${c.label} ${product.name}`}
                    className={`w-9 h-9 rounded-full border-2 transition-all ${
                      colorwayId === c.id ? "border-orange-500 scale-110" : "border-zinc-700 hover:border-zinc-500"
                    }`}
                    style={{ backgroundColor: c.swatch }}
                  />
                ))}
              </div>
            </div>

            <a
              href={colorway.buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-black rounded-full px-8 py-4 text-base font-bold transition-all hover:bg-zinc-100 hover:scale-[1.02] active:scale-[0.98] group w-full sm:w-auto"
            >
              Buy now
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            <div className="border-t border-zinc-800 pt-6 flex flex-col gap-3">
              <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">Details</p>
              <ul className="flex flex-col gap-2.5">
                {product.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-3 text-sm text-zinc-300">
                    <svg viewBox="0 0 20 20" className="w-4 h-4 mt-0.5 shrink-0 text-orange-500" fill="currentColor">
                      <path d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z" />
                    </svg>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Posts to the existing /api/subscribe route (already wired to Klaviyo,
// see app/api/subscribe/route.ts), so signups land in the same list
// infrastructure used elsewhere on the site.
function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data?.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setErrorMsg("Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  return (
    <div id="waitlist" className="scroll-mt-28">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-sm font-semibold max-w-md mx-auto"
          >
            You&rsquo;re on the list, we&rsquo;ll email you the second new gear drops.
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-stretch gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="flex-1 bg-[#0d0d0d] border border-zinc-800 rounded-full px-5 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-orange-500/50 transition-colors"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center justify-center gap-2 bg-white text-black rounded-full px-6 py-3.5 text-sm font-bold transition-all hover:bg-zinc-100 disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
            >
              {status === "loading" ? "Joining…" : "Notify me"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
      {status === "error" && (
        <p className="text-center text-sm text-red-400 mt-3">{errorMsg}</p>
      )}
    </div>
  );
}

export default function Merch() {
  const saleOn = useSaleOn();
  return (
    <>
      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
        .mc-title{animation:fadeUp .85s cubic-bezier(.16,1,.3,1) .1s both}
        .mc-sub  {animation:fadeUp .85s cubic-bezier(.16,1,.3,1) .25s both}
      `}</style>
      <div className="era-subpage merch-flat bg-black text-white min-h-screen relative">
        <div className="relative z-10 flex flex-col min-h-screen">
          <Nav activePath="/merch" />

          {/* Hero: full-bleed merch photo only (separate crops for phone and desktop) */}
          <section className="merch-hero relative h-[100svh] w-full overflow-hidden" style={{ background: "#0A0A0A" }}>
            <h1 className="sr-only">RunCheck Gear</h1>
            <picture>
              <source media="(min-width: 768px)" srcSet="/merch/hero-desktop.webp" />
              <img
                src="/merch/hero-mobile.webp"
                alt="RunCheck tees and snapbacks on a basketball court"
                className="absolute inset-0 h-full w-full object-cover object-center md:object-right"
                fetchPriority="high"
              />
            </picture>
            {/* Light shade at the top so the nav stays readable */}
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40" style={{ background: "linear-gradient(to bottom, rgba(10,10,10,.6), rgba(10,10,10,0))" }} />
            <a href="#gear" aria-label="Scroll down" className="absolute bottom-8 left-1/2 -translate-x-1/2 flex h-12 w-12 items-center justify-center rounded-full" style={{ background: "rgba(10,10,10,.45)", color: "#F2EFE7", border: "1px solid rgba(255,255,255,.15)" }}>
              <ChevronDown className="w-5 h-5 animate-bounce" />
            </a>
          </section>

          {/* Intro, revealed on scroll */}
          <section id="gear" className="merch-intro relative w-full px-6 py-24 sm:py-32" style={{ background: "#0A0A0A", color: "#F2EFE7" }}>
            <motion.div
              className="w-full max-w-6xl mx-auto"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[11px] font-bold uppercase tracking-widest mb-4" style={{ color: "#FF5A1F" }}>Merch</p>
              <h2 className="text-5xl sm:text-7xl font-extrabold tracking-tighter leading-none mb-8" style={{ color: "#F2EFE7" }}>
                RunCheck Gear
              </h2>
              <div className="flex flex-wrap gap-3">
                <a href="#shop" className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold" style={{ background: "#FF5A1F", color: "#0A0A0A" }}>
                  Shop all {SHOP_ITEMS.length} <ArrowRight className="w-4 h-4" />
                </a>
                <a href="#rail" className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold" style={{ background: "transparent", color: "#F2EFE7", border: "1px solid rgba(242,239,231,.3)" }}>
                  Browse the rail
                </a>
              </div>
            </motion.div>
          </section>

          {/* Shop all: every product, searchable */}
          <ShopGrid items={SHOP_ITEMS} saleOn={saleOn} allUrl="https://runcheck-shop.fourthwall.com/collections/all" />

          {/* Black Friday and Cyber Monday, full screen */}
          {saleOn && <SaleScroll />}

          {/* Clothing rail */}
          <section id="rail" className="w-full scroll-mt-24">
            <ClothingRailHero
              items={RAIL_ITEMS}
              hanger="clip"
              autoplay
              eyebrow={saleOn ? "Black Friday and Cyber Monday · Up to 33% off" : "On the rail"}
              heading="Pick something off the rail."
              caption="Hover or tap a piece to turn it. Tap again to see the back."
              detailAction={(item) => {
                const url = RAIL_LINKS[item.id];
                return url ? (
                  <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold" style={{ background: "#0A0A0A", color: "#F2EFE7" }}>
                    Buy now <ArrowRight className="w-4 h-4" />
                  </a>
                ) : null;
              }}
              action={
                <a href="https://runcheck-shop.fourthwall.com/collections/all" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold" style={{ background: "#0A0A0A", color: "#F2EFE7" }}>
                  Shop the store <ArrowRight className="w-4 h-4" />
                </a>
              }
            />
          </section>

          {/* Full-bleed photo band */}
          <section className="relative h-[70vh] min-h-[420px] w-full overflow-hidden flex items-end">
            <Image
              src="/photos/rr/rr-smile-full.webp"
              alt="A player smiling with the ball after a run"
              fill
              sizes="100vw"
              quality={85}
              className="object-cover"
              style={{ objectPosition: "50% 25%" }}
            />
            <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,10,10,.7) 0%, rgba(10,10,10,0) 55%)" }} />
            <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-14">
              <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tighter leading-none" style={{ color: "#F2EFE7" }}>
                Made for the run.
              </h2>
            </div>
          </section>

          <div className="w-full border-t border-zinc-800/60" />

          {PRODUCTS.map((product, i) => (
            <div key={product.id}>
              {i > 0 && <div className="w-full border-t border-zinc-800/60" />}
              <ProductSpotlight product={product} index={i} />
            </div>
          ))}

          <div className="w-full border-t border-zinc-800/60" />

          {/* Waitlist */}
          <section className="max-w-4xl mx-auto px-6 py-24 w-full flex flex-col items-center text-center gap-8">
            <Reveal className="flex flex-col items-center gap-4">
              <p className="text-[11px] font-bold uppercase tracking-widest text-orange-500">Be first</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight max-w-lg">
                Get notified when new gear drops
              </h2>
              <p className="text-zinc-400 text-base leading-8 max-w-md">
                No spam, just one email when new gear drops.
              </p>
            </Reveal>
            <Reveal delay={100} className="w-full">
              <WaitlistForm />
            </Reveal>
          </section>

          <Footer />
        </div>
      </div>
    </>
  );
}
