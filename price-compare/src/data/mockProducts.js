const mockProducts = [
  {
    name: "iPhone 13",
    image: "https://m.media-amazon.com/images/I/71xb2xkN5qL._SX679_.jpg",
    amazon: {
      price: "₹43,900",
      link: "https://www.amazon.in/Apple-iPhone-13-128GB-Blue/dp/B09G9BL5CP/ref=sr_1_1_sspa?dib=eyJ2IjoiMSJ9.8h9A_YSPiLCsRbGj7EQ9tmVsZOVlN-HaebVLawlJYTarx0VblfnBUaOuPfSHrzOneCxtTrNl49lHJqoPcd8csnDne6TSplAzlN70KuwXtvLuBt_DQakeql_mukJR71KbTpQJp3-68efr-gfUj2pFj-McL0OreQUdH-CvtRQXimhuNCuHCw-A6LBTPvcvDwk_9TkpUNVDB3WkMQrAgBNn9AAdM7zJvPoExPBaDjJqsT4.IbWqjbvIPzB6Ty7sH_G_m1En8dRlU-cTbb0OwldtCZs&dib_tag=se&keywords=iPhone%2B13&nsdOptOutParam=true&qid=1756303874&sr=8-1-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&th=1"
    },
    flipkart: {
      price: "₹44,999",
      link: "https://www.flipkart.com/apple-iphone-13-starlight-128-gb/p/itmc9604f122ae7f?pid=MOBG6VF5ADKHKXFX&lid=LSTMOBG6VF5ADKHKXFX4LCPEV&marketplace=FLIPKART&q=iPhone+13&store=tyy%2F4io&srno=s_1_1&otracker=search&otracker1=search&fm=organic&iid=4841e496-f596-4bb1-b328-8a47d747f087.MOBG6VF5ADKHKXFX.SEARCH&ppt=None&ppn=None&ssid=96wknobuj40000001756304428673&qH=c3d519be0191fbf8"
    }
  },
  {
    name: "Samsung Galaxy M16",
    image: "https://m.media-amazon.com/images/I/71aykFXM6FL._SX679_.jpg",
    amazon: {
      price: "₹12,999",
      link: "https://www.amazon.in/Samsung-MediaTek-Dimensity-Charging-Upgrades/dp/B0DX798LW2/ref=sr_1_1?crid=JUCMG35BO8TU&dib=eyJ2IjoiMSJ9.Hw0h-Ble3lU6Qz9vosNGdNOwicLWffzi9OJ343BA0sD_hD0p1P1bg-qo_VW6XjfoykRa6phLNhbY9QhqWDXI5w-OYxTpXMgOi-tZtNlJZjxCeXVRmPNIHQKi_nJo_OzzKexgcUYmGwxH9N_R9GDHRFTvaxLhIZUrJQZt1T6jmgm73pzqe6xkBsPaleCbwhHvCBvhqWE1tp7VYrWVxwsH1Gk9SX2SUWkHmBz6CjkH2Zc.NVaWZ1FbQOaZWytkMx8ItLX9BYsRlW0XExDATG56yXk&dib_tag=se&keywords=Samsung%2BGalaxy%2BM14&nsdOptOutParam=true&qid=1756303973&sprefix=samsung%2Bgalaxy%2Bm14%2Caps%2C604&sr=8-1&th=1"
    },
    flipkart: {
      price: "₹11,999",
      link: "https://www.flipkart.com/samsung-galaxy-m16-5g-blush-pink-128-gb/p/itmf46b23a1eccd9?pid=MOBH9UYUZYKBPGQC&lid=LSTMOBH9UYUZYKBPGQCEQNIWA&marketplace=FLIPKART&q=Samsung+Galaxy+M16&store=tyy%2F4io&srno=s_1_1&otracker=search&otracker1=search&fm=organic&iid=917dd7f3-de5c-4693-80f8-ee8bc2f70292.MOBH9UYUZYKBPGQC.SEARCH&ppt=pp&ppn=pp&ssid=kaivogdak00000001756304687330&qH=f3946f819236d5fa"
    }
  },
  {
    name: "HP Laptop 15s",
    image: "https://m.media-amazon.com/images/I/71bagLp2sXL._SX679_.jpg",
    amazon: {
      price: "₹53,990",
      link: "https://www.amazon.in/HP-i5-1335U-Anti-Glare-Micro-edge-fd0577TU/dp/B0F4R6H3NB/ref=sr_1_1_sspa?crid=1609C3FFKPPV0&dib=eyJ2IjoiMSJ9.Ie-8Okd4GfpRVijSrJQz1MnII-Au__QXtaW_KHFMhGCcjI-vqg22DlL0LdRR7dGvCHEUtCBgZtKcW-1nrhI_NWgubpVeXzR7xoCNjzdM2KzFmd9yamnE9yUjI_DE4KfMo--b8vmt6kCdKYQnRLjbJQwoTSQ2T5yrdK2AsDTy9g72Dn-8wtIBH8-qihaVmyDj5c3-u1ZsvABSsVUggohE3ReZZIeSr68N886LR4mxVyw.BAaMcICIQwp1gR2hLZLfCZupbdoQ8NcCnWwprSFzrek&dib_tag=se&keywords=HP%2BLaptop%2B15s&nsdOptOutParam=true&qid=1756304076&sprefix=hp%2Blaptop%2B15s%2Caps%2C610&sr=8-1-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&th=1"
    },
    flipkart: {
      price: "₹31,970",
      link: "https://www.flipkart.com/hp-15s-amd-ryzen-3-quad-core-5300u-8-gb-512-gb-ssd-windows-11-home-15s-eq2143au-thin-light-laptop/p/itm59e288d010cef?pid=COMGAX8EEYFKCESS&lid=LSTCOMGAX8EEYFKCESSIOLRG0&marketplace=FLIPKART&q=HP+Laptop+15s&store=6bo%2Fb5g&srno=s_1_1&otracker=search&otracker1=search&fm=organic&iid=77e179ea-44af-4aeb-b9c1-f8af7170f1a5.COMGAX8EEYFKCESS.SEARCH&ppt=pp&ppn=pp&ssid=bnds401ykw0000001756304758812&qH=f0b0d558d75aafe3"
    }
  },
  {
    name: "Noise Airwave Max 5 Headphones",
    image: "https://m.media-amazon.com/images/I/71o8Q5XJS5L._SL1500_.jpg",
    amazon: {
      price: "₹4,999",
      link: "https://www.amazon.in/Noise-Launched-Wireless-Over-Ear-Headphones/dp/B0DGV465ZW/ref=sr_1_1_sspa?dib=eyJ2IjoiMSJ9.umiGg6Bx0k_wh3aop73xhH1AaUMZiC7kbNo1v24ZXz5LbiFRcaIsg1aDLgMeHSTqmwjblZNLmGRfhTPM90RAL5FOnCWmPz7cDprI7BVs-4DQTly0F42FWgqWx-wH1qEI_sMEd7VS3JqiErwxkc72_gs-eGknApx14BpSSjgwYV260qwEJCDpQEqw95JSLb0KoGjN6H3hfSO8D_vLWI8J3ztYhyM5sWB1jkzuXWylYCc.cvJ7j9o9uulSyUaE0BFza1wbtsHfbv9IgRnQtaEMMtI&dib_tag=se&keywords=Noise+Airwave+Max+5&nsdOptOutParam=true&qid=1756304985&sr=8-1-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&psc=1"
    },
    flipkart: {
      price: "₹4,499",
      link: "https://www.flipkart.com/noise-airwave-max-5-80-hours-playtime-hfa-tech-adaptive-anc-50db-dual-pairing-bluetooth/p/itm2d9d6ef9e0d07?pid=ACCH4RM5SE9HVGWB&lid=LSTACCH4RM5SE9HVGWBEX3DL5&marketplace=FLIPKART&q=Noise+Airwave+Max+5&store=0pm%2Ffcn%2Fgc3%2Fka8&srno=s_1_1&otracker=search&otracker1=search&fm=Search&iid=e3faf573-1edf-48d9-87d0-2f7f27a55997.ACCH4RM5SE9HVGWB.SEARCH&ppt=sp&ppn=sp&ssid=n9t0y5100g0000001756304833718&qH=67c0474289a7e30a"
    }
  }
];

export default mockProducts;
