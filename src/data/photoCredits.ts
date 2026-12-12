/**
 * Sources and licences of every real photo on the site. All come from
 * Wikimedia Commons under CC0 or Creative Commons Attribution licences.
 * Photos were cropped and resized for the site. CC BY / CC BY-SA photos must
 * keep their credit: it is shown under the gallery and on /credits.
 *
 * When you replace a photo with your own, remove its entry here.
 */
export type PhotoCredit = {
  author: string;
  license: string;
  licenseUrl: string;
  source: string;
  note?: string;
};

export const photoCredits: Record<string, PhotoCredit> = {
  "/images/story-ae86-interior.webp": {
    "author": "先従隗始",
    "license": "CC0",
    "source": "https://commons.wikimedia.org/wiki/File:Toyota_E-AE86_Corolla_Levin_2door_1600GT_APEX_Sports_Package_(24041410593).jpg",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "/images/about-ae86-detail.webp": {
    "author": "先従隗始",
    "license": "CC0",
    "source": "https://commons.wikimedia.org/wiki/File:Toyota_E-AE86_Corolla_Levin_3door_1600GTV_(No.39)_(22101611254).jpg",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "/images/ae86-trueno-gt-apex.webp": {
    "author": "先従隗始",
    "license": "CC0",
    "source": "https://commons.wikimedia.org/wiki/File:Toyota_E-AE86_Sprinter_Trueno_3door_GT_APEX_(No.67)_(23101509432).jpg",
    "note": "background removed, windows darkened, number plate blurred",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "/images/ae86-trueno.webp": {
    "author": "先従隗始",
    "license": "CC0",
    "source": "https://commons.wikimedia.org/wiki/File:Toyota_E-AE86_Sprinter_Trueno_GT_APEX_(22010314081).jpg",
    "note": "background removed, number plate blurred",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "/images/vehicles/toyota-calya-1-2-g-2021-1.webp": {
    "author": "MoCars",
    "license": "CC0",
    "source": "https://commons.wikimedia.org/wiki/File:2023_Toyota_Calya_1.2_G_in_Red_01.jpg",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "/images/vehicles/toyota-calya-1-2-g-2021-2.webp": {
    "author": "RichardSummersault",
    "license": "CC0",
    "source": "https://commons.wikimedia.org/wiki/File:Daihatsu_Sigra_(Front),_Jakarta,_Indonesia.jpg",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "/images/vehicles/toyota-calya-1-2-g-2021-3.webp": {
    "author": "MoCars",
    "license": "CC0",
    "source": "https://commons.wikimedia.org/wiki/File:2023_Toyota_Calya_1.2_G_in_Red_02.jpg",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "/images/vehicles/suzuki-ertiga-gx-2020-1.webp": {
    "author": "Alex Neman",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:2019_Suzuki_Ertiga_%22Suzuki_Sport%22_(front),_West_Surabaya.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/suzuki-ertiga-gx-2020-2.webp": {
    "author": "Alex Neman",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:2019_Suzuki_Ertiga_%22Suzuki_Sport%22_(rear),_West_Surabaya.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/honda-brio-rs-2022-1.webp": {
    "author": "オーバードライブ83",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:2019_Honda_Brio_RS_1.2_DD1_(20200225).jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/toyota-yaris-s-gr-sport-2021-1.webp": {
    "author": "Alex Neman",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:2022_Toyota_Yaris_GR_Sport,_Driyorejo,_Gresik.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/toyota-yaris-s-gr-sport-2021-2.webp": {
    "author": "Andra Febrian",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:2021_Toyota_Yaris_GR_Sport_(Indonesia)_front_view.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/toyota-yaris-s-gr-sport-2021-3.webp": {
    "author": "Andra Febrian",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:2021_Toyota_Yaris_GR_Sport_(Indonesia)_rear_view.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/toyota-fortuner-vrz-2020-1.webp": {
    "author": "Alex Neman",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:2016_Toyota_Fortuner_VRZ_(front),_West_Surabaya.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/toyota-fortuner-vrz-2020-2.webp": {
    "author": "Alex Neman",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:2016_Toyota_Fortuner_VRZ_(rear),_West_Surabaya.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/toyota-fortuner-vrz-2020-3.webp": {
    "author": "オーバードライブ83",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:2019_Toyota_Fortuner_2.4_VRZ_TRD_Sportivo_4x2_GUN165R_interior_(20190722).jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/toyota-innova-zenix-hybrid-2023-1.webp": {
    "author": "Ethan Llamas",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Toyota_Zenix_2.0_V_Silver_Metallic.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/toyota-innova-zenix-hybrid-2023-2.webp": {
    "author": "Ethan Llamas",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Toyota_Zenix_MAGA10_2.0_V_Gray_Metallic_02.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/toyota-camry-2-5-v-2022-1.webp": {
    "author": "Dinkun Chen",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:TOYOTA_CAMRY_(XV70)_China_(27).jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/toyota-camry-2-5-v-2022-2.webp": {
    "author": "Dinkun Chen",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:TOYOTA_CAMRY_(XV70)_China_(25).jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/honda-civic-rs-2022-1.webp": {
    "author": "オーバードライブ83",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:2022_Honda_Civic_RS_1.5_FE1_(20220317)_01.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/honda-civic-rs-2022-2.webp": {
    "author": "オーバードライブ83",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:2022_Honda_Civic_RS_1.5_FE1_(20220317)_02.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/honda-civic-rs-2022-3.webp": {
    "author": "オーバードライブ83",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:2021_Honda_Civic_RS_1.5_FE1_interior_(20211117).jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/mazda-mx-5-rf-2019-1.webp": {
    "author": "Alexander-93",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Mazda_MX-5_RF_IMG_7340.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/mazda-mx-5-rf-2019-2.webp": {
    "author": "Alexander-93",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Mazda_MX-5_RF_IMG_7344.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/mazda-mx-5-rf-2019-3.webp": {
    "author": "Ethan Llamas",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Mazda_MX-5_ND_RF_Soul_Red_Crystal.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/toyota-gr86-2023-1.webp": {
    "author": "Elise240SX",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:2022_Toyota_GR86_Premium_in_Halo,_Front_Right,_04-10-2022.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/toyota-gr86-2023-2.webp": {
    "author": "TaurusEmerald",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Toyota_GR86_Sonoma_2024.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/toyota-gr86-2023-3.webp": {
    "author": "Ssu",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:2024_Toyota_GR86_-_white.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/mercedes-benz-230e-w123-1983-1.webp": {
    "author": "Charles01",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_230E_(W123)_registered_August_1985_2299cc.JPG",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/mercedes-benz-230e-w123-1983-2.webp": {
    "author": "Vauxford",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:1982_Mercedes-Benz_230E_Automatic.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/mercedes-benz-230e-w123-1983-3.webp": {
    "author": "Riley from Christchurch, New Zealand",
    "license": "CC BY 2.0",
    "source": "https://commons.wikimedia.org/wiki/File:1980_Mercedes-Benz_230E_(W123)_(34767916956).jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "/images/vehicles/toyota-sprinter-trueno-ae86-1985-1.webp": {
    "author": "Tokumeigakarinoaoshima",
    "license": "CC0",
    "source": "https://commons.wikimedia.org/wiki/File:Toyota_SPRINTER_TRUENO_3door_(AE86)_front.JPG",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "/images/vehicles/toyota-sprinter-trueno-ae86-1985-2.webp": {
    "author": "Tokumeigakarinoaoshima",
    "license": "CC0",
    "source": "https://commons.wikimedia.org/wiki/File:Toyota_SPRINTER_TRUENO_3door_(AE86)_rear.JPG",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "/images/vehicles/honda-s2000-ap1-2001-1.webp": {
    "author": "Calreyn88",
    "license": "CC0",
    "source": "https://commons.wikimedia.org/wiki/File:Honda_S2000_2000.jpg",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "/images/vehicles/honda-s2000-ap1-2001-2.webp": {
    "author": "Calreyn88",
    "license": "CC0",
    "source": "https://commons.wikimedia.org/wiki/File:Honda_S2000_2000_1.jpg",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "/images/vehicles/honda-s2000-ap1-2001-3.webp": {
    "author": "OWS Photography",
    "license": "CC BY 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Honda_S2000_(AP1)_Washington_DC_Metro_Area,_USA.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
  },
  "/images/vehicles/mercedes-benz-s450-l-2021-1.webp": {
    "author": "Charles from Port Chester, New York",
    "license": "CC0",
    "source": "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_S_450_4MATIC_(W223,_2024)_(54732541773).jpg",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "/images/vehicles/mercedes-benz-s450-l-2021-2.webp": {
    "author": "Charles from Port Chester, New York",
    "license": "CC0",
    "source": "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_S_450_4MATIC_(W223,_2024)_(54732553809).jpg",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "/images/vehicles/mercedes-benz-s450-l-2021-3.webp": {
    "author": "Charles from Port Chester, New York",
    "license": "CC0",
    "source": "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_S_450_4MATIC_(W223,_2022)_(54717080319).jpg",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "/images/vehicles/bmw-530i-m-sport-2021-1.webp": {
    "author": "Dinkun Chen",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:BMW_530i_(G30)_China_(3).jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/bmw-530i-m-sport-2021-2.webp": {
    "author": "Dinkun Chen",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:BMW_530i_(G30)_China.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "/images/vehicles/bmw-530i-m-sport-2021-3.webp": {
    "author": "Dinkun Chen",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:BMW_530i_(G30)_China_(2).jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  }
};

export function getPhotoCredit(src: string): PhotoCredit | undefined {
  return photoCredits[src];
}
