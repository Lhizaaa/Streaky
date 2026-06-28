export const LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'id', label: 'Indonesia', flag: '🇮🇩' },
]

export const DEFAULT_LANGUAGE = 'en'

const dict = {
  en: {
    'tagline': 'one streak at a time',

    'nav.home': 'Home',
    'nav.stats': 'Stats',
    'nav.settings': 'Settings',

    'greeting.morning': 'Good morning',
    'greeting.afternoon': 'Good afternoon',
    'greeting.evening': 'Good evening',
    'greeting.night': 'Good evening',

    'unit.day': 'days',
    'unit.week': 'weeks',

    'dashboard.allDone': "All done for today!",
    'dashboard.buildStreak': 'Build your streak',
    'dashboard.summary': '{done} of {total} habits done',
    'dashboard.bestStreak': ' • longest streak {n} 🔥',
    'dashboard.newHabit': 'New habit',
    'dashboard.editHabit': 'Edit habit',
    'dashboard.progressToday': "Today's progress",
    'dashboard.nice': 'Nice!',
    'dashboard.emptyTitle': 'No habits yet',
    'dashboard.emptySubtitle': 'Start with one small habit. Your first streak is waiting!',
    'dashboard.createFirst': 'Create your first habit',
    'dashboard.addHabitAria': 'Add habit',

    'habit.weekProgress': '{done}/{target} this week',
    'habit.editAria': 'Edit {name}',

    'form.nameLabel': 'Habit name',
    'form.namePlaceholder': 'Drink 8 glasses of water',
    'form.nameError': 'Give your habit a name first ✏️',
    'form.icon': 'Icon',
    'form.accentColor': 'Accent color',
    'form.colorAria': 'Choose color {c}',
    'form.frequency': 'Target frequency',
    'form.daily': 'Every day',
    'form.perWeekTab': 'X / week',
    'form.perWeekValue': '{n}x / week',
    'form.save': 'Save changes',
    'form.add': 'Add habit',

    'check.markDone': 'Mark as done today',
    'check.markUndone': 'Mark as not done',
    'common.close': 'Close',

    'install.title': 'Install Streaky',
    'install.body': 'Add to your home screen for quick, offline access.',
    'install.action': 'Install',

    'stats.title': 'Stats',
    'stats.emptyTitle': 'No data yet',
    'stats.emptySubtitle': 'Add a habit and check it off to see your stats & heatmap here.',
    'stats.totalDone': 'Total done',
    'stats.recordStreak': 'Record streak',
    'stats.bestActive': 'Best active streak',
    'stats.habitMeta': 'Record {n} {unit} • 30d {pct}%',
    'stats.last8weeks': 'Last 8 weeks',
    'stats.historyTitle': 'Completion history',
    'stats.chartThis': 'Now',
    'stats.chartSuffix': ' days',

    'settings.title': 'Settings',
    'settings.darkMode': 'Dark mode',
    'settings.darkModeDesc': 'Easier on the eyes at night',
    'settings.language': 'Language',
    'settings.languageDesc': 'Choose your app language',
    'settings.reminder': 'Daily reminder',
    'settings.reminderDesc': 'Gentle notification (best-effort)',
    'settings.allow': 'Allow',
    'settings.export': 'Export data',
    'settings.exportDesc': 'Save a backup (JSON)',
    'settings.exportBtn': 'Export',
    'settings.import': 'Import data',
    'settings.importDesc': 'Restore from a backup',
    'settings.importBtn': 'Choose file',
    'settings.reset': 'Reset all data',
    'settings.resetDesc': 'Delete all habits & streaks',
    'settings.resetBtn': 'Reset',
    'settings.footerPre': 'Made with',
    'settings.footerPost': '• Streaky • 100% offline',
    'settings.resetConfirmTitle': 'Reset all data?',
    'settings.resetConfirmBody':
      'All habits, streaks, and history will be permanently deleted. This cannot be undone. Consider exporting your data first.',
    'settings.cancel': 'Cancel',
    'settings.confirmDelete': 'Yes, delete everything',

    'toast.exported': 'Data exported ✅',
    'toast.imported': 'Data imported 🎉',
    'toast.importFail': 'Failed to import file ❌',
    'toast.reminderOn': 'Reminder enabled',
    'toast.permissionDenied': 'Notification permission not granted',
    'toast.resetDone': 'All data has been reset',
    'toast.notifNoSupport': 'This browser does not support notifications',

    'notif.reminderReady': 'Daily reminder is on! 🔥',
    'notif.reminderActive': "Got it! We'll remind you 🔥",
    'notif.reminderDailyTitle': 'Streaky 🔥',
    'notif.reminderDailyBody': "Checked off your habits today? Keep your streak alive!",
  },

  id: {
    'tagline': 'one streak at a time',

    'nav.home': 'Beranda',
    'nav.stats': 'Statistik',
    'nav.settings': 'Pengaturan',

    'greeting.morning': 'Selamat pagi',
    'greeting.afternoon': 'Selamat siang',
    'greeting.evening': 'Selamat sore',
    'greeting.night': 'Selamat malam',

    'unit.day': 'hari',
    'unit.week': 'minggu',

    'dashboard.allDone': 'Semua beres hari ini!',
    'dashboard.buildStreak': 'Ayo bangun streak-mu',
    'dashboard.summary': '{done} dari {total} habit selesai',
    'dashboard.bestStreak': ' • streak terpanjang {n} 🔥',
    'dashboard.newHabit': 'Habit baru',
    'dashboard.editHabit': 'Edit habit',
    'dashboard.progressToday': 'Progres hari ini',
    'dashboard.nice': 'Mantap!',
    'dashboard.emptyTitle': 'Belum ada habit',
    'dashboard.emptySubtitle': 'Mulai dengan satu kebiasaan kecil. Streak pertamamu menunggu!',
    'dashboard.createFirst': 'Buat habit pertama',
    'dashboard.addHabitAria': 'Tambah habit',

    'habit.weekProgress': '{done}/{target} minggu ini',
    'habit.editAria': 'Edit {name}',

    'form.nameLabel': 'Nama habit',
    'form.namePlaceholder': 'Minum air 8 gelas',
    'form.nameError': 'Beri nama dulu untuk habit-mu ✏️',
    'form.icon': 'Ikon',
    'form.accentColor': 'Warna aksen',
    'form.colorAria': 'Pilih warna {c}',
    'form.frequency': 'Frekuensi target',
    'form.daily': 'Setiap hari',
    'form.perWeekTab': 'X / minggu',
    'form.perWeekValue': '{n}x / minggu',
    'form.save': 'Simpan perubahan',
    'form.add': 'Tambah habit',

    'check.markDone': 'Tandai selesai hari ini',
    'check.markUndone': 'Tandai belum selesai',
    'common.close': 'Tutup',

    'install.title': 'Pasang Streaky',
    'install.body': 'Tambahkan ke layar utama untuk akses cepat & offline.',
    'install.action': 'Pasang',

    'stats.title': 'Statistik',
    'stats.emptyTitle': 'Belum ada data',
    'stats.emptySubtitle':
      'Tambahkan habit dan tandai selesai untuk melihat statistik & heatmap-mu di sini.',
    'stats.totalDone': 'Total selesai',
    'stats.recordStreak': 'Rekor streak',
    'stats.bestActive': 'Streak aktif terbaik',
    'stats.habitMeta': 'Rekor {n} {unit} • 30 hari {pct}%',
    'stats.last8weeks': '8 minggu terakhir',
    'stats.historyTitle': 'Riwayat penyelesaian',
    'stats.chartThis': 'Ini',
    'stats.chartSuffix': ' hari',

    'settings.title': 'Pengaturan',
    'settings.darkMode': 'Mode gelap',
    'settings.darkModeDesc': 'Lebih nyaman di malam hari',
    'settings.language': 'Bahasa',
    'settings.languageDesc': 'Pilih bahasa aplikasi',
    'settings.reminder': 'Pengingat harian',
    'settings.reminderDesc': 'Notifikasi lembut (best-effort)',
    'settings.allow': 'Izinkan',
    'settings.export': 'Ekspor data',
    'settings.exportDesc': 'Simpan cadangan (JSON)',
    'settings.exportBtn': 'Ekspor',
    'settings.import': 'Impor data',
    'settings.importDesc': 'Pulihkan dari cadangan',
    'settings.importBtn': 'Pilih file',
    'settings.reset': 'Reset semua data',
    'settings.resetDesc': 'Hapus semua habit & streak',
    'settings.resetBtn': 'Reset',
    'settings.footerPre': 'Habit',
    'settings.footerPost': '• Streaky • 100% offline',
    'settings.resetConfirmTitle': 'Reset semua data?',
    'settings.resetConfirmBody':
      'Semua habit, streak, dan riwayat akan dihapus permanen. Tindakan ini tidak bisa dibatalkan. Pertimbangkan untuk mengekspor data terlebih dahulu.',
    'settings.cancel': 'Batal',
    'settings.confirmDelete': 'Ya, hapus semua',

    'toast.exported': 'Data berhasil diekspor ✅',
    'toast.imported': 'Data berhasil diimpor 🎉',
    'toast.importFail': 'Gagal mengimpor file ❌',
    'toast.reminderOn': 'Pengingat diaktifkan',
    'toast.permissionDenied': 'Izin notifikasi tidak diberikan',
    'toast.resetDone': 'Semua data telah direset',
    'toast.notifNoSupport': 'Browser ini tidak mendukung notifikasi',

    'notif.reminderReady': 'Pengingat harian aktif! 🔥',
    'notif.reminderActive': 'Siap! Kami akan mengingatkanmu 🔥',
    'notif.reminderDailyTitle': 'Streaky 🔥',
    'notif.reminderDailyBody': 'Sudah centang habit-mu hari ini? Jaga streak-mu tetap menyala!',
  },
}

/** Translate a key with optional {var} interpolation. */
export function translate(lang, key, vars) {
  const table = dict[lang] || dict[DEFAULT_LANGUAGE]
  let str = table[key] ?? dict[DEFAULT_LANGUAGE][key] ?? key
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      str = str.replaceAll(`{${k}}`, String(v))
    }
  }
  return str
}

/** Key for the time-of-day greeting. */
export function greetingKey(date = new Date()) {
  const h = date.getHours()
  if (h < 11) return 'greeting.morning'
  if (h < 15) return 'greeting.afternoon'
  if (h < 19) return 'greeting.evening'
  return 'greeting.night'
}
