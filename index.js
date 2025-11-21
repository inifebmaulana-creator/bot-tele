import TelegramBot from "node-telegram-bot-api";

const TOKEN = "8319456936:AAG5TEUCAgnbskFg6eCtvFV0cH1q_hrggeI";
const bot = new TelegramBot(TOKEN, { polling: true });

console.log("Bot berjalan...");

let nomorTiket = 1;

bot.on("message", (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text || "";

  console.log("Pesan masuk:", text);

  const parts = text.split(".");

  if (!parts || parts.length < 2 || parts[0].toUpperCase() !== "INPUT") {
    bot.sendMessage(chatId, 
      "Format tidak sesuai.\nGunakan:\nINPUT.INET.SN.NAMA.NOMOR.ALAMAT.GANGGUAN.TAMBAHAN.SEKTOR");
    return;
  }

  const INET     = parts[1] || "";
  const SN       = parts[2] || "";
  const NAMA     = parts[3] || "";
  const NOMOR    = parts[4] || "";
  const ALAMAT   = parts[5] || "";
  const GANGGUAN = parts[6] || "";
  const TAMBAHAN = parts[7] || "";
  const SEKTOR   = parts[8] || "";

  const now = new Date();
  const tgl = now.toLocaleDateString("id-ID");
  const jam = now.toLocaleTimeString("id-ID");

  const tiket = String(nomorTiket).padStart(3, "0");
  nomorTiket++;

  const gangguanFix = capitalize(GANGGUAN);
  const sektorFix = SEKTOR.toUpperCase();

  const output =
`⚪ *Tiket By WA No. ${tiket}*
📍 *SEKTOR:* ${sektorFix}
📅 *Tanggal:* ${tgl}
⏰ *Jam:* ${jam}

🌐 *No. Inet:* ${INET}
💻 *SN:* ${SN}
👤 *PIC:* ${NAMA} (${NOMOR})
📍 *Lokasi:* ${ALAMAT}
⚠️ *Gangguan:* ${gangguanFix}
📝 *Tambahan:* ${TAMBAHAN}`;

  bot.sendMessage(chatId, output, { parse_mode: "Markdown" });
});

function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}
