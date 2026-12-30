import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import RupiahInput, {
  formatRupiah,
  MAX_RUPIAH_AMOUNT,
} from './components/RupiahInput';
import CategoryPicker from './components/CategoryPicker';

const colors = {
  primary: '#046645',
  primaryActive: '#0f4d38',
  onPrimary: '#cdface',
  canvas: '#ffffff',
  surface: '#faf9f7',
  surfaceMuted: '#f7f6f2',
  text: '#001f1f',
  textMuted: '#455252',
  textSubtle: '#6a7878',
  border: '#c4cccc',
  borderSubtle: '#ebe7e1',
  lime: '#d0ff64',
  mint: '#cdface',
  blue: '#67e2eb',
  pink: '#fab8ff',
  yellow: '#ffdd99',
  violet: '#7070ff',
  positive: '#046645',
};

const monthLabel = new Intl.DateTimeFormat('id-ID', {
  month: 'long',
  year: 'numeric',
}).format(new Date());
const today = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Jakarta',
}).format(new Date());
const currentMonth = today.slice(0, 7);
const firstOfMonth = `${currentMonth}-01`;

type LocalTransaction = {
  id: string;
  type: 'expense' | 'income';
  amount: number;
  category: string;
  note: string;
  date: string;
  time: string;
};

const initialTransactions: LocalTransaction[] = [
  { id: 'lunch', type: 'expense', amount: 35000, category: 'Makan', note: 'Makan siang', date: today, time: '12.30' },
  { id: 'ride', type: 'expense', amount: 18000, category: 'Transport', note: 'Ojek ke kantor', date: today, time: '09.15' },
  { id: 'freelance', type: 'income', amount: 750000, category: 'Freelance', note: 'Proyek desain', date: today, time: '08.40' },
  { id: 'coffee', type: 'expense', amount: 22000, category: 'Makan', note: 'Kopi susu', date: today, time: '07.20' },
  { id: 'rent', type: 'expense', amount: 2200000, category: 'Tagihan', note: 'Sewa kos', date: firstOfMonth, time: '07.00' },
  { id: 'utilities', type: 'expense', amount: 312000, category: 'Tagihan', note: 'Listrik dan air', date: firstOfMonth, time: '06.30' },
  { id: 'groceries', type: 'expense', amount: 638000, category: 'Belanja', note: 'Belanja bulanan', date: firstOfMonth, time: '08.00' },
  { id: 'salary', type: 'income', amount: 7750000, category: 'Gaji', note: 'Gaji bulanan', date: firstOfMonth, time: '06.00' },
];
const categoryPresentation: Record<string, { icon: string; color: string }> = {
  Makan: { icon: '🍜', color: colors.yellow },
  Transport: { icon: '🚲', color: colors.blue },
  Belanja: { icon: '🛍️', color: colors.pink },
  Tagihan: { icon: '🧾', color: '#d8d5ff' },
  Hiburan: { icon: '🎬', color: colors.pink },
  Gaji: { icon: '💼', color: colors.mint },
  Freelance: { icon: '🧑‍💻', color: colors.mint },
  Bonus: { icon: '🎁', color: colors.lime },
  Lainnya: { icon: '•••', color: colors.surfaceMuted },
};

function money(amount: number, hidden: boolean) {
  return hidden ? '••••••' : `Rp${formatRupiah(amount)}`;
}

function isValidDate(value: string) {
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function BrandMark() {
  return (
    <View style={styles.brandMark} accessibilityElementsHidden>
      <View style={styles.brandMarkBack} />
      <View style={styles.brandMarkFront} />
      <View style={styles.brandMarkCoin} />
    </View>
  );
}

function CategoryMark({
  color,
  glyph,
}: {
  color: string;
  glyph: string;
}) {
  return (
    <View style={[styles.categoryMark, { backgroundColor: color }]}>
      <Text style={styles.categoryGlyph}>{glyph}</Text>
    </View>
  );
}

function TransactionRow({
  category,
  glyph,
  color,
  note,
  time,
  amount,
  incoming,
  hidden,
}: {
  category: string;
  glyph: string;
  color: string;
  note: string;
  time: string;
  amount: number;
  incoming?: boolean;
  hidden: boolean;
}) {
  return (
    <View style={styles.transactionRow}>
      <CategoryMark color={color} glyph={glyph} />
      <View style={styles.transactionDescription}>
        <Text numberOfLines={1} style={styles.transactionTitle}>
          {note}
        </Text>
        <Text style={styles.transactionMeta}>
          {category} · {time}
        </Text>
      </View>
      <Text
        style={[
          styles.transactionAmount,
          incoming && styles.incomingAmount,
        ]}
      >
        {incoming ? '+' : '−'}
        {money(amount, hidden)}
      </Text>
    </View>
  );
}

export default function App() {
  const [hidden, setHidden] = useState(false);
  const [selectedDay, setSelectedDay] = useState(6);
  const [screen, setScreen] = useState<'home' | 'transaction'>('home');
  const [transactions, setTransactions] = useState(initialTransactions);
  const [transactionType, setTransactionType] = useState<'expense' | 'income'>(
    'expense',
  );
  const [amount, setAmount] = useState(0);
  const [amountTouched, setAmountTouched] = useState(false);
  const [category, setCategory] = useState('');
  const [note, setNote] = useState('');
  const [transactionDate, setTransactionDate] = useState(today);

  const week = [
    { day: 'Kam', amount: 135000 },
    { day: 'Jum', amount: 83000 },
    { day: 'Sab', amount: 97000 },
    { day: 'Min', amount: 158000 },
    { day: 'Sen', amount: 55000 },
    { day: 'Sel', amount: 110000 },
    { day: 'Rab', amount: 75000 },
  ];
  const maxAmount = Math.max(...week.map((item) => item.amount));
  const monthTransactions = transactions.filter((item) =>
    item.date.startsWith(currentMonth),
  );
  const monthIncome = monthTransactions
    .filter((item) => item.type === 'income')
    .reduce((sum, item) => sum + item.amount, 0);
  const monthExpense = monthTransactions
    .filter((item) => item.type === 'expense')
    .reduce((sum, item) => sum + item.amount, 0);
  const todayTransactions = transactions
    .filter((item) => item.date === today)
    .sort((a, b) => b.time.localeCompare(a.time));
  const todayExpense = todayTransactions
    .filter((item) => item.type === 'expense')
    .reduce((sum, item) => sum + item.amount, 0);
  const todayIncome = todayTransactions
    .filter((item) => item.type === 'income')
    .reduce((sum, item) => sum + item.amount, 0);
  const dateIsValid =
    /^\d{4}-\d{2}-\d{2}$/.test(transactionDate) &&
    transactionDate <= today &&
    isValidDate(transactionDate);
  const amountError =
    amountTouched && amount <= 0
      ? 'Masukkan nominal lebih dari Rp0.'
      : amountTouched && amount > MAX_RUPIAH_AMOUNT
        ? 'Nominal maksimal Rp999.999.999.999.'
        : '';

  function saveTransaction() {
    if (
      amount <= 0 ||
      amount > MAX_RUPIAH_AMOUNT ||
      !category ||
      !dateIsValid
    ) {
      setAmountTouched(true);
      return;
    }

    const time = new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .format(new Date())
      .replace('.', ':');

    setTransactions((items) => [
      {
        id: `${Date.now()}`,
        type: transactionType,
        amount,
        category,
        note: note.trim(),
        date: transactionDate,
        time,
      },
      ...items,
    ]);
    setScreen('home');
    setAmount(0);
    setAmountTouched(false);
    setCategory('');
    setNote('');
    setTransactionDate(today);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.app}>
        <ScrollView
          style={[styles.scroll, screen !== 'home' && styles.hidden]}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.brand}>
              <BrandMark />
              <Text style={styles.brandName}>Catat Duit</Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Pilih bulan"
              style={styles.monthButton}
            >
              <Text style={styles.monthText}>{monthLabel}</Text>
              <Text style={styles.chevron}>⌄</Text>
            </Pressable>
          </View>

          <View style={styles.balanceCard}>
            <View style={styles.balanceDecoration} />
            <Pressable
              accessibilityRole="switch"
              accessibilityLabel={
                hidden ? 'Tampilkan nominal' : 'Sembunyikan nominal'
              }
              accessibilityState={{ checked: !hidden }}
              onPress={() => setHidden((value) => !value)}
              style={styles.visibilityButton}
            >
              <Text style={styles.visibilityText}>Sisa uang</Text>
              <Text style={styles.visibilityIcon}>{hidden ? '◉' : '◎'}</Text>
            </Pressable>
            <Text style={styles.balanceAmount}>
              {money(monthIncome - monthExpense, hidden)}
            </Text>
            <View style={styles.balanceDivider} />
            <View style={styles.metrics}>
              <View style={styles.metric}>
                <View style={[styles.directionIcon, styles.incomingIcon]}>
                  <Text style={styles.incomingArrow}>↙</Text>
                </View>
                <View>
                  <Text style={styles.metricLabel}>Pemasukan</Text>
                  <Text style={styles.metricValue}>
                    {money(monthIncome, hidden)}
                  </Text>
                </View>
              </View>
              <View style={styles.metric}>
                <View style={[styles.directionIcon, styles.outgoingIcon]}>
                  <Text style={styles.outgoingArrow}>↗</Text>
                </View>
                <View>
                  <Text style={styles.metricLabel}>Pengeluaran</Text>
                  <Text style={styles.metricValue}>
                    {money(monthExpense, hidden)}
                  </Text>
                </View>
              </View>
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={() => setScreen('transaction')}
              style={({ pressed }) => [
                styles.addButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.addButtonIcon}>＋</Text>
              <Text style={styles.addButtonText}>Catat Pengeluaran</Text>
            </Pressable>
          </View>

          <View style={styles.trendSection}>
            <View style={styles.trendHeading}>
              <Text style={styles.trendLabel}>Pengeluaran hari ini</Text>
              <Text style={styles.dailyAmount}>{money(todayExpense, hidden)}</Text>
            </View>
            <View style={styles.chart}>
              {week.map((item, index) => {
                const active = selectedDay === index;
                return (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`${item.day}, ${money(item.amount, hidden)}`}
                    accessibilityState={{ selected: active }}
                    key={item.day}
                    onPress={() => setSelectedDay(index)}
                    style={styles.chartDay}
                  >
                    <View style={styles.chartBarTrack}>
                      <View
                        style={[
                          styles.chartBar,
                          {
                            height: Math.max(5, (item.amount / maxAmount) * 46),
                          },
                          active && styles.chartBarActive,
                        ]}
                      />
                    </View>
                    <Text
                      style={[
                        styles.chartDayLabel,
                        active && styles.chartDayLabelActive,
                      ]}
                    >
                      {item.day}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <View style={styles.dailyTotals}>
              <View style={styles.dailyTotal}>
                <Text style={styles.dailyTotalLabel}>Masuk hari ini</Text>
                <Text style={[styles.dailyTotalAmount, styles.incomingAmount]}>
                  {money(todayIncome, hidden)}
                </Text>
              </View>
              <View style={styles.dailyTotal}>
                <Text style={styles.dailyTotalLabel}>Keluar hari ini</Text>
                <Text style={styles.dailyTotalAmount}>
                  {money(todayExpense, hidden)}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.transactionsSection}>
            <View style={styles.sectionHeading}>
              <Text style={styles.sectionTitle}>Transaksi hari ini</Text>
              <Pressable
                accessibilityRole="button"
                style={styles.seeAllButton}
              >
                <Text style={styles.seeAllText}>Lihat semua</Text>
                <Text style={styles.seeAllChevron}>›</Text>
              </Pressable>
            </View>
            {todayTransactions.length ? (
              todayTransactions.map((item) => {
                const presentation =
                  categoryPresentation[item.category] ??
                  categoryPresentation.Lainnya;
                return (
                  <TransactionRow
                    key={item.id}
                    category={item.category}
                    glyph={presentation.icon}
                    color={presentation.color}
                    note={item.note || item.category}
                    time={item.time}
                    amount={item.amount}
                    incoming={item.type === 'income'}
                    hidden={hidden}
                  />
                );
              })
            ) : (
              <Text style={styles.emptyTransactions}>
                Belum ada transaksi hari ini.
              </Text>
            )}
          </View>
        </ScrollView>

        {screen === 'transaction' && (
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.formHeader}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Kembali ke beranda"
                onPress={() => setScreen('home')}
                style={styles.backButton}
              >
                <Text style={styles.backGlyph}>‹</Text>
              </Pressable>
              <Text style={styles.formTitle}>Catat Transaksi</Text>
            </View>

            <Text style={styles.formLabel}>Jenis transaksi</Text>
            <View style={styles.typeSelector}>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: transactionType === 'expense' }}
                onPress={() => {
                  setTransactionType('expense');
                  setCategory('');
                }}
                style={[
                  styles.typeOption,
                  transactionType === 'expense' && styles.typeOptionSelected,
                ]}
              >
                <Text
                  style={[
                    styles.typeOptionGlyph,
                    transactionType === 'expense' && styles.typeOptionSelectedText,
                  ]}
                >
                  ↗
                </Text>
                <Text
                  style={[
                    styles.typeOptionText,
                    transactionType === 'expense' && styles.typeOptionSelectedText,
                  ]}
                >
                  Pengeluaran
                </Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: transactionType === 'income' }}
                onPress={() => {
                  setTransactionType('income');
                  setCategory('');
                }}
                style={[
                  styles.typeOption,
                  transactionType === 'income' && styles.typeOptionSelected,
                ]}
              >
                <Text
                  style={[
                    styles.typeOptionGlyph,
                    transactionType === 'income' && styles.typeOptionSelectedText,
                  ]}
                >
                  ↙
                </Text>
                <Text
                  style={[
                    styles.typeOptionText,
                    transactionType === 'income' && styles.typeOptionSelectedText,
                  ]}
                >
                  Pemasukan
                </Text>
              </Pressable>
            </View>

            <Text style={styles.formLabel}>Nominal</Text>
            <RupiahInput
              value={amount}
              onChange={setAmount}
              onBlur={() => setAmountTouched(true)}
            />
            {amountError ? (
              <Text accessibilityLiveRegion="polite" style={styles.inputError}>
                {amountError}
              </Text>
            ) : null}
            <View style={styles.quickAmounts}>
              {(transactionType === 'expense'
                ? [10000, 25000, 50000, 100000]
                : [50000, 100000, 500000, 1000000]
              ).map((value) => (
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected: amount === value }}
                  key={value}
                  onPress={() => setAmount(value)}
                  style={[
                    styles.quickAmount,
                    amount === value && styles.quickAmountSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.quickAmountText,
                      amount === value && styles.quickAmountSelectedText,
                    ]}
                  >
                    {money(value, false)}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.formLabel}>Kategori</Text>
            <CategoryPicker
              type={transactionType}
              value={category}
              onChange={setCategory}
            />

            <Text style={styles.formLabel}>Catatan (opsional)</Text>
            <TextInput
              accessibilityLabel="Catatan transaksi, opsional"
              maxLength={100}
              onChangeText={setNote}
              placeholder={
                transactionType === 'expense'
                  ? 'Misalnya, makan siang'
                  : 'Misalnya, gaji bulanan'
              }
              placeholderTextColor={colors.textSubtle}
              returnKeyType="done"
              style={styles.formInput}
              value={note}
            />

            <Text style={styles.formLabel}>Tanggal</Text>
            <TextInput
              accessibilityLabel="Tanggal transaksi"
              maxLength={10}
              onChangeText={setTransactionDate}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={colors.textSubtle}
              style={styles.formInput}
              value={transactionDate}
            />

            <View
              style={[
                styles.typeHint,
                transactionType === 'income' && styles.incomeHint,
              ]}
            >
              <Text style={styles.typeHintTitle}>
                {transactionType === 'expense'
                  ? 'Uang keluar'
                  : 'Uang masuk'}
              </Text>
              <Text style={styles.typeHintDescription}>
                {transactionType === 'expense'
                  ? 'Pilih pengeluaran untuk mencatat uang yang dibelanjakan.'
                  : 'Pilih pemasukan untuk mencatat uang yang kamu terima.'}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              disabled={
                amount <= 0 ||
                amount > MAX_RUPIAH_AMOUNT ||
                !category ||
                !dateIsValid
              }
              onPress={saveTransaction}
              style={({ pressed }) => [
                styles.saveButton,
                (amount <= 0 ||
                  amount > MAX_RUPIAH_AMOUNT ||
                  !category ||
                  !dateIsValid) &&
                  styles.saveButtonDisabled,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.saveButtonText}>Simpan transaksi</Text>
            </Pressable>
          </ScrollView>
        )}

        {screen === 'home' && (
          <View style={styles.tabBar}>
            <View style={styles.tab}>
              <View style={[styles.tabIcon, styles.activeTabIcon]}>
                <Text style={styles.activeTabGlyph}>⌂</Text>
              </View>
              <Text style={styles.activeTabLabel}>Catat</Text>
            </View>
            <View style={styles.tab}>
              <Text style={styles.tabGlyph}>◷</Text>
              <Text style={styles.tabLabel}>Riwayat</Text>
            </View>
            <View style={styles.tab}>
              <Text style={styles.tabGlyph}>◔</Text>
              <Text style={styles.tabLabel}>Analisis</Text>
            </View>
            <View style={styles.tab}>
              <Text style={styles.tabGlyph}>⚙</Text>
              <Text style={styles.tabLabel}>Pengaturan</Text>
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  app: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  scroll: {
    flex: 1,
  },
  hidden: {
    display: 'none',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  header: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandMark: {
    width: 32,
    height: 30,
    justifyContent: 'flex-end',
  },
  brandMarkBack: {
    position: 'absolute',
    top: 3,
    left: 3,
    width: 21,
    height: 15,
    borderRadius: 5,
    backgroundColor: colors.primaryActive,
    transform: [{ rotate: '-13deg' }],
  },
  brandMarkFront: {
    width: 29,
    height: 20,
    borderRadius: 6,
    backgroundColor: colors.primary,
    borderTopWidth: 5,
    borderTopColor: colors.lime,
  },
  brandMarkCoin: {
    position: 'absolute',
    right: -1,
    bottom: 5,
    width: 9,
    height: 7,
    borderTopLeftRadius: 7,
    borderBottomLeftRadius: 7,
    backgroundColor: colors.lime,
  },
  brandName: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  monthButton: {
    minHeight: 40,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: colors.surfaceMuted,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  monthText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '600',
  },
  chevron: {
    color: colors.textMuted,
    fontSize: 16,
  },
  balanceCard: {
    position: 'relative',
    overflow: 'hidden',
    padding: 20,
    borderRadius: 24,
    backgroundColor: colors.primary,
  },
  balanceDecoration: {
    position: 'absolute',
    top: -50,
    right: -25,
    width: 145,
    height: 145,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: 'rgba(205, 250, 206, 0.18)',
  },
  visibilityButton: {
    alignSelf: 'flex-start',
    minHeight: 36,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  visibilityText: {
    color: colors.onPrimary,
    fontSize: 14,
    fontWeight: '500',
  },
  visibilityIcon: {
    color: colors.onPrimary,
    fontSize: 17,
  },
  balanceAmount: {
    marginTop: 1,
    color: colors.canvas,
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: -1.2,
  },
  balanceDivider: {
    height: 1,
    marginTop: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
  },
  metrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    paddingTop: 16,
  },
  metric: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  directionIcon: {
    width: 30,
    height: 30,
    flexShrink: 0,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.13)',
  },
  incomingIcon: {
    borderColor: 'rgba(208, 255, 100, 0.4)',
  },
  outgoingIcon: {
    borderColor: 'rgba(255, 221, 153, 0.4)',
  },
  incomingArrow: {
    color: colors.lime,
    fontSize: 16,
  },
  outgoingArrow: {
    color: colors.yellow,
    fontSize: 16,
  },
  metricLabel: {
    color: colors.onPrimary,
    fontSize: 11,
    marginBottom: 3,
  },
  metricValue: {
    color: colors.canvas,
    fontSize: 14,
    fontWeight: '600',
  },
  addButton: {
    minHeight: 48,
    marginTop: 16,
    borderRadius: 12,
    backgroundColor: colors.lime,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  pressed: {
    opacity: 0.82,
  },
  addButtonIcon: {
    color: colors.text,
    fontSize: 22,
    lineHeight: 24,
  },
  addButtonText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  trendSection: {
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSubtle,
  },
  trendHeading: {
    marginBottom: 8,
  },
  trendLabel: {
    marginBottom: 4,
    color: colors.textMuted,
    fontSize: 14,
  },
  dailyAmount: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  chart: {
    height: 84,
    flexDirection: 'row',
    alignItems: 'stretch',
    justifyContent: 'space-around',
  },
  chartDay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 6,
  },
  chartBarTrack: {
    height: 54,
    justifyContent: 'flex-end',
  },
  chartBar: {
    width: 18,
    borderRadius: 6,
    backgroundColor: colors.mint,
  },
  chartBarActive: {
    backgroundColor: colors.primary,
  },
  chartDayLabel: {
    color: colors.textSubtle,
    fontSize: 11,
  },
  chartDayLabelActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  dailyTotals: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.borderSubtle,
  },
  dailyTotal: {
    flex: 1,
    gap: 3,
  },
  dailyTotalLabel: {
    color: colors.textMuted,
    fontSize: 11,
  },
  dailyTotalAmount: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
  },
  transactionsSection: {
    paddingTop: 8,
  },
  sectionHeading: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  seeAllButton: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  seeAllText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  seeAllChevron: {
    color: colors.primary,
    fontSize: 20,
  },
  transactionRow: {
    minHeight: 66,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  categoryMark: {
    width: 42,
    height: 42,
    flexShrink: 0,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryGlyph: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '600',
  },
  transactionDescription: {
    flex: 1,
    minWidth: 0,
  },
  transactionTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  transactionMeta: {
    marginTop: 4,
    color: colors.textMuted,
    fontSize: 11,
  },
  transactionAmount: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'right',
  },
  incomingAmount: {
    color: colors.positive,
  },
  emptyTransactions: {
    paddingVertical: 28,
    color: colors.textMuted,
    fontSize: 14,
    textAlign: 'center',
  },
  tabBar: {
    minHeight: 68,
    paddingHorizontal: 8,
    paddingTop: 4,
    borderTopWidth: 1,
    borderTopColor: colors.borderSubtle,
    backgroundColor: colors.canvas,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  tabIcon: {
    width: 50,
    height: 30,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTabIcon: {
    backgroundColor: colors.mint,
  },
  activeTabGlyph: {
    color: colors.primary,
    fontSize: 20,
    fontWeight: '700',
  },
  tabGlyph: {
    height: 30,
    color: colors.textSubtle,
    fontSize: 20,
    lineHeight: 28,
  },
  activeTabLabel: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '600',
  },
  tabLabel: {
    color: colors.textSubtle,
    fontSize: 11,
  },
  formHeader: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 24,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backGlyph: {
    marginTop: -4,
    color: colors.text,
    fontSize: 32,
    lineHeight: 38,
  },
  formTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  formLabel: {
    marginTop: 16,
    marginBottom: 8,
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  typeSelector: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 12,
    backgroundColor: colors.surfaceMuted,
  },
  typeOption: {
    minHeight: 46,
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 10,
  },
  typeOptionSelected: {
    backgroundColor: colors.canvas,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  typeOptionGlyph: {
    color: colors.textMuted,
    fontSize: 16,
  },
  typeOptionText: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '500',
  },
  typeOptionSelectedText: {
    color: colors.primary,
    fontWeight: '700',
  },
  typeHint: {
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    backgroundColor: colors.surfaceMuted,
  },
  incomeHint: {
    backgroundColor: colors.mint,
  },
  typeHintTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  typeHintDescription: {
    marginTop: 4,
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 19,
  },
  saveButton: {
    minHeight: 50,
    marginTop: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonDisabled: {
    opacity: 0.45,
  },
  saveButtonText: {
    color: colors.canvas,
    fontSize: 15,
    fontWeight: '700',
  },
  formInput: {
    minHeight: 50,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: colors.surfaceMuted,
    color: colors.text,
    fontSize: 14,
  },
  inputError: {
    marginTop: 6,
    color: '#b8252f',
    fontSize: 12,
    fontWeight: '500',
  },
  quickAmounts: {
    marginTop: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  quickAmount: {
    minHeight: 40,
    minWidth: '22%',
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: colors.surfaceMuted,
  },
  quickAmountSelected: {
    backgroundColor: colors.mint,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  quickAmountText: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '500',
  },
  quickAmountSelectedText: {
    color: colors.primary,
    fontWeight: '700',
  },
});
