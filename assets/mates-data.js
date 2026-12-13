// ============================================================================
// KUET MTE 2k24 — MATES OF MTE DATA
// Edit student photos, names, rolls, Facebook links, or emails here.
// ============================================================================

const STUDENTS = [
  {
    "roll": "2431001",
    "name": "AREFIN MASUK",
    "photo": "https://i.imgur.com/e5eoIku.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/arefinmasuk",
    "email": "masuk2431001@stud.kuet.ac.bd"
  },
  {
    "roll": "2431002",
    "name": "SAIFUL ISLAM SHAFAT",
    "photo": "https://i.imgur.com/XZrnsJI.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/saifulislam.shafat",
    "email": "shafat2431002@stud.kuet.ac.bd"
  },
  {
    "roll": "2431003",
    "name": "MAHIR HASIN ISLAM",
    "photo": "https://i.imgur.com/w1FbFC3.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/mahir.areek",
    "email": "islam2431003@stud.kuet.ac.bd"
  },
  {
    "roll": "2431004",
    "name": "SAYED MOHAMMAD NIHAL",
    "photo": "https://i.imgur.com/EZFYzYe.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/sayed.nihal.5682",
    "email": "nihal2431004@stud.kuet.ac.bd"
  },
  {
    "roll": "2431005",
    "name": "JOYDIP CHOWDHURY",
    "photo": "https://i.imgur.com/AOZ2f85.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/cjoydip.3348",
    "email": "chowdhury2431005@stud.kuet.ac.bd"
  },
  {
    "roll": "2431006",
    "name": "MUHAMMAD NAKIB NAWAZ",
    "photo": null,
    "photoPresent": false,
    "fb": "https://www.facebook.com/nakib.nawaz.2025",
    "email": "nawaz2431006@stud.kuet.ac.bd"
  },
  {
    "roll": "2431007",
    "name": "MD. SAIFULLAH MAHFUZ",
    "photo": "https://i.imgur.com/DPiiXKV.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/s.mahfuz.9949",
    "email": "mahfuz2431007@stud.kuet.ac.bd"
  },
  {
    "roll": "2431008",
    "name": "MD. MUBASHSHIR MURSHED",
    "photo": "https://i.imgur.com/KENvIgu.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/md.ifty.587321",
    "email": "murshed2431008@stud.kuet.ac.bd"
  },
  {
    "roll": "2431009",
    "name": "IFTY RAHMAN",
    "photo": null,
    "photoPresent": false,
    "fb": "https://www.facebook.com/shahinmishuifty",
    "email": "rahman2431009@stud.kuet.ac.bd"
  },
  {
    "roll": "2431010",
    "name": "RAWNOK ALAM DIPTO",
    "photo": "https://i.imgur.com/ILjvXvH.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/12Dipto",
    "email": "dipto2431010@stud.kuet.ac.bd"
  },
  {
    "roll": "2431011",
    "name": "MD. TANIMUL ISLAM TIMON",
    "photo": "https://i.imgur.com/NGPXQhx.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/tuhitbin.islam",
    "email": "timon2431011@stud.kuet.ac.bd"
  },
  {
    "roll": "2431012",
    "name": "MD. ABIR HASAN",
    "photo": null,
    "photoPresent": false,
    "fb": "https://www.facebook.com/profile.php?id=61576391708459",
    "email": "hasan2431012@stud.kuet.ac.bd"
  },
  {
    "roll": "2431013",
    "name": "MUHAMMAD KHALEED BIN HUDA",
    "photo": "https://i.imgur.com/Tai9m3z.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/excellent.boy.56211",
    "email": "huda2431013@stud.kuet.ac.bd"
  },
  {
    "roll": "2431014",
    "name": "MD. FAHADUZZAMAN FAHIM",
    "photo": "https://i.imgur.com/BsAR8oK.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/fahaduzzaman.fahim.602",
    "email": "fahim2431014@stud.kuet.ac.bd"
  },
  {
    "roll": "2431015",
    "name": "MD. LIMON HOWLADER",
    "photo": "https://i.imgur.com/8immtXF.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/mdlimonislam.joy.1",
    "email": "howlader2431015@stud.kuet.ac.bd"
  },
  {
    "roll": "2431016",
    "name": "MD.TANJIM AHSAN LIMON",
    "photo": "https://i.imgur.com/diZofXL.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/tanjimahsanlimon",
    "email": "limon2431016@stud.kuet.ac.bd"
  },
  {
    "roll": "2431017",
    "name": "I. N. M. HASIB",
    "photo": "https://i.imgur.com/kMI6DUi.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/hasib.daruchini",
    "email": "hasib2431017@stud.kuet.ac.bd"
  },
  {
    "roll": "2431018",
    "name": "ASHEK MOHAMMAD ABIR HASAN",
    "photo": "https://i.imgur.com/Dhw7REj.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/ashek.mahmud.938575",
    "email": "hasan2431018@stud.kuet.ac.bd"
  },
  {
    "roll": "2431019",
    "name": "OYSHI BARIA PRITE",
    "photo": "https://i.imgur.com/tskH6kj.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/oyshibaria.prite",
    "email": "prite2431019@stud.kuet.ac.bd"
  },
  {
    "roll": "2431020",
    "name": "TAUFIQUR RAHMAN",
    "photo": "https://i.imgur.com/pdBkRPs.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/the.unsolved.paradox/",
    "email": "rahman2431020@stud.kuet.ac.bd"
  },
  {
    "roll": "2431021",
    "name": "SUPARBA PAUL JIKU",
    "photo": "https://i.imgur.com/TyxoqlL.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/suparba.paul.2024",
    "email": "jiku2431021@stud.kuet.ac.bd"
  },
  {
    "roll": "2431022",
    "name": "ANIKA BEGUM",
    "photo": "https://i.imgur.com/7JGo5Ky.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/anika.begum.52493",
    "email": "begum2431022@stud.kuet.ac.bd"
  },
  {
    "roll": "2431023",
    "name": "HEMEL MONDAL",
    "photo": "https://i.imgur.com/nMKBydZ.png",
    "photoPresent": true,
    "fb": "https://www.facebook.com/the.paradox.23",
    "email": "mondal2431023@stud.kuet.ac.bd"
  },
  {
    "roll": "2431024",
    "name": "TAMZID HOSSAIN RAJ",
    "photo": "https://i.imgur.com/8imYcXR.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/tamzidhossain.raj",
    "email": "raj2431024@stud.kuet.ac.bd"
  },
  {
    "roll": "2431025",
    "name": "DEEN MOHAMMAD",
    "photo": "https://i.imgur.com/Gs2rZKB.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/deenmohammad.deen.108",
    "email": "mohammad2431025@stud.kuet.ac.bd"
  },
  {
    "roll": "2431026",
    "name": "DIBONHITA BONHI",
    "photo": "https://i.imgur.com/SzAkP6L.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/dibonhita.bonhi",
    "email": "bonhi2431026@stud.kuet.ac.bd"
  },
  {
    "roll": "2431027",
    "name": "KAZI TAHSIN SUHRID",
    "photo": "https://i.imgur.com/seXweEV.jpeg",
    "photoPresent": true,
    "fb": "https://www.facebook.com/tahsin.suhrid",
    "email": "suhrid2431027@stud.kuet.ac.bd"
  },
  {
    "roll": "2431028",
    "name": "MD. GOLAM ROFIUL ROKE",
    "photo": "https://i.imgur.com/b9i75L6.png",
    "photoPresent": true,
    "fb": "https://www.facebook.com/mdgolamrofiulrocky",
    "email": "roke2431028@stud.kuet.ac.bd"
  },
  {
    "roll": "2431029",
    "name": "MD. MUNTASIR MUKIM",
    "photo": "https://i.imgur.com/x7WK7Uc.png",
    "photoPresent": true,
    "fb": "https://www.facebook.com/muntasir.mukim.5",
    "email": "mukim2431029@stud.kuet.ac.bd"
  },
  {
    "roll": "2431030",
    "name": "MOHAMMAD EHSANUL HOQUE CHOWDHURY",
    "photo": null,
    "photoPresent": false,
    "fb": "https://www.facebook.com/md.ehsanul.hoquechowdhury",
    "email": "chowdhury2431030@stud.kuet.ac.bd"
  }
];
